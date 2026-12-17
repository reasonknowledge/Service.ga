import { useEffect, useState } from "react"
import { Link, useNavigate, useSearchParams } from "react-router-dom"
import { Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import { NavBottom } from "@/pages/nav-bottom"
import { Profile } from "@/pages/profile"
import { Reservations } from "@/pages/reservations"
import { Favorites } from "@/pages/favorites"
import SettingsPage, { type SettingsUser } from "@/pages/settings"
import { History } from "@/pages/history"
import {
  accountData,
  type FavoriteClient,
  type UserData,
} from "@/data/data-account"
import {
  getGuestAppointments,
  type GuestAppointment,
} from "@/lib/guest-appointments"
import { AccountOverview } from "@/pages/account-overview"
import { useAuth } from "@/components/auth/AuthContext"
import { apiEndpoints } from "@/config/api"
import { toast } from "sonner"
export type { UserData } from "@/data/data-account"

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function parseFavoriteClients(payload: unknown): FavoriteClient[] {
  if (!Array.isArray(payload)) {
    throw new Error("La liste des clients favoris reçue du serveur est invalide.")
  }

  return payload.map((client) => {
    if (
      !isRecord(client) ||
      typeof client.name !== "string" ||
      typeof client.email !== "string"
    ) {
      throw new Error("Un client favori reçu du serveur est invalide.")
    }

    return { name: client.name, email: client.email }
  })
}

export function Account() {
  const [activeTab, setActiveTab] = useState("overview")
  const [searchParams, setSearchParams] = useSearchParams()
  const {
    user: authenticatedUser,
    status,
    error,
    refresh,
    logout,
    clearSession,
  } = useAuth()
  const navigate = useNavigate()
  const [editedUser, setEditedUser] = useState<UserData | null>(null)
  const [logoutError, setLogoutError] = useState<string | null>(null)
  const [professionalFavorites, setProfessionalFavorites] = useState<{
    professionalId: number
    clients: FavoriteClient[]
    error: string | null
  } | null>(null)
  const user = editedUser ?? authenticatedUser
  const professionalId =
    authenticatedUser?.role === "professional"
      ? authenticatedUser.id
      : undefined
  const currentFavoriteData =
    professionalId &&
    professionalFavorites?.professionalId === professionalId
      ? professionalFavorites
      : null
  const favoriteClients = currentFavoriteData?.clients ?? []
  const favoriteClientsError = currentFavoriteData?.error ?? null
  const favoriteClientsLoading = Boolean(professionalId && !currentFavoriteData)
  const [guestAppointments, setGuestAppointments] = useState<GuestAppointment[]>(() => {
    try {
      return getGuestAppointments()
    } catch (error) {
      console.error("Impossible de charger les rendez-vous enregistrés.", error)
      return []
    }
  })

  useEffect(() => {
    const tab = searchParams.get("tab")
    if (!tab && authenticatedUser?.role === "client") {
      setSearchParams({ tab: "bookings" }, { replace: true })
      return
    }
    setActiveTab(tab || "overview")
  }, [authenticatedUser?.role, searchParams, setSearchParams])

  useEffect(() => {
    if (!professionalId) return

    const controller = new AbortController()
    const loadFavoriteClients = async () => {
      try {
        const response = await fetch(apiEndpoints.auth.professionalFavorites, {
          credentials: "include",
          signal: controller.signal,
        })
        const responseText = await response.text()
        let payload: unknown
        try {
          payload = JSON.parse(responseText)
        } catch {
          throw new Error(
            `L’API a renvoyé une réponse invalide (HTTP ${response.status}).`
          )
        }

        if (!response.ok) {
          throw new Error(
            isRecord(payload) && typeof payload.message === "string"
              ? payload.message
              : `Impossible de charger les clients favoris (HTTP ${response.status}).`
          )
        }

        setProfessionalFavorites({
          professionalId,
          clients: parseFavoriteClients(payload),
          error: null,
        })
      } catch (requestError) {
        if (controller.signal.aborted) return
        setProfessionalFavorites({
          professionalId,
          clients: [],
          error:
            requestError instanceof Error
              ? requestError.message
              : "Impossible de charger les clients favoris.",
        })
      }
    }

    void loadFavoriteClients()
    return () => controller.abort()
  }, [professionalId])

  const recentBookings = [
    ...guestAppointments.map((appointment) => ({
      id: appointment.id,
      location: appointment.location,
      professional: appointment.service,
      date: appointment.date,
      time: appointment.time,
      status: appointment.status,
      clientName: appointment.clientName,
      service: appointment.service,
    })),
    ...accountData.bookings,
  ]

  const upcomingBookings = recentBookings.filter(
    (booking) => booking.status === "À venir",
  )

  const interventionHistory = recentBookings
    .filter((booking) => booking.status === "Terminée")
    .map(({ location, professional, date, time }) => ({
      location,
      professional,
      date,
      time,
    }))

  function selectTab(tab: string) {
    setActiveTab(tab)
    if (tab === "overview") {
      setSearchParams({})
    } else {
      setSearchParams({ tab })
    }
  }

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-[#f7f8fa] p-8 text-center dark:bg-neutral-950">
        <p role="status" className="text-muted-foreground">
          Chargement de votre compte...
        </p>
      </div>
    )
  }

  if (status === "error") {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#f7f8fa] p-8 text-center dark:bg-neutral-950">
        <p role="alert" className="text-destructive">
          {error ?? "Impossible de charger votre compte."}
        </p>
        <Button
          type="button"
          variant="outline"
          onClick={() => void refresh().catch(() => undefined)}
        >
          Réessayer
        </Button>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#f7f8fa] p-8 text-center dark:bg-neutral-950">
        <p role="alert" className="text-destructive">
          Connectez-vous pour accéder à votre compte.
        </p>
        <Link to="/signin" className="font-medium underline">
          Se connecter
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#f7f8fa] pb-24 dark:bg-neutral-950 lg:pb-0">
      <div className="mx-auto max-w-7xl px-3 py-4 sm:px-6 lg:px-8 lg:py-10">
        <div className="mb-5 flex items-center justify-between gap-3 sm:mb-7">
          {logoutError && (
            <p role="alert" className="text-sm text-destructive">
              {logoutError}
            </p>
          )}
          <Button
            type="button"
            variant="outline"
            onClick={async () => {
              try {
                await logout()
                navigate("/signin", { replace: true })
              } catch (requestError) {
                setLogoutError(
                  requestError instanceof Error
                    ? requestError.message
                    : "Impossible de fermer la session."
                )
              }
            }}
          >
            Se déconnecter
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label="Notifications"
            className="shrink-0 rounded-xl sm:size-auto sm:px-4"
          >
            <Bell className="h-4 w-4" />
            <span className="hidden gap-2 sm:flex">Notifications</span>
          </Button>
        </div>

        <div className="grid gap-4 sm:gap-6">
          {/* Navigation du compte */}
          <main className="min-w-0 space-y-4 sm:space-y-6">
            {activeTab === "overview" && (
              <AccountOverview
                data={{
                  ...accountData,
                  favoriteClients,
                  favoriteClientsError,
                  favoriteClientsLoading,
                }}
                user={user}
                upcomingBookings={upcomingBookings}
                interventionHistory={interventionHistory}
                onSelectTab={selectTab}
              />
            )}

            {activeTab === "profile" && (
              <Profile user={user} />
            )}

            {activeTab === "bookings" && (
              <Reservations
                onAppointmentAdded={(appointment) =>
                  setGuestAppointments((current) => [appointment, ...current])
                }
                onBack={
                  user.role === "professional"
                    ? () => selectTab("overview")
                    : undefined
                }
              />
            )}

            {activeTab === "favorites" && (
              <Favorites
                favorites={favoriteClients}
                favoriteType={
                  user.role === "professional" ? "clients" : "professionals"
                }
                favoritesLoading={
                  user.role === "professional" && favoriteClientsLoading
                }
                favoritesError={
                  user.role === "professional" ? favoriteClientsError : null
                }
                onBack={() => selectTab("overview")}
              />
            )}

            {activeTab === "settings" && (
              <SettingsPage
                user={user}
                onDelete={async () => {
                  if (!user.id) {
                    throw new Error("Impossible d’identifier le compte à supprimer.")
                  }

                  const endpoint =
                    user.role === "client"
                      ? apiEndpoints.users.byId(user.id)
                      : apiEndpoints.professionals.byId(user.id)
                  const response = await fetch(
                    endpoint,
                    {
                      method: "DELETE",
                      credentials: "include",
                    }
                  )
                  if (!response.ok) {
                    const responseText = await response.text()
                    let payload: unknown
                    try {
                      payload = JSON.parse(responseText)
                    } catch {
                      throw new Error(
                        `Impossible de supprimer le compte (HTTP ${response.status}).`
                      )
                    }

                    throw new Error(
                      isRecord(payload) && typeof payload.message === "string"
                        ? payload.message
                        : `Impossible de supprimer le compte (HTTP ${response.status}).`
                    )
                  }

                  clearSession()
                  toast.success(
                    user.role === "professional"
                      ? "Votre compte professionnel a été supprimé."
                      : "Votre compte a été supprimé."
                  )
                  navigate("/signin", { replace: true })
                }}
                onSave={async (updatedUser: SettingsUser) => {
                  if (updatedUser.role === "client") {
                    if (!user.id) {
                      throw new Error(
                        "Impossible d’identifier le compte client à modifier."
                      )
                    }

                    const name = updatedUser.name.trim()
                    const email = updatedUser.email.trim()
                    const telephone = updatedUser.phone?.trim()
                    const city = updatedUser.city?.trim()
                    const neighborhood = updatedUser.neighborhood?.trim()
                    if (!name || !email || !telephone || !city || !neighborhood) {
                      throw new Error(
                        "Le nom, l’e-mail, le téléphone, la ville et le quartier sont obligatoires."
                      )
                    }

                    const response = await fetch(
                      apiEndpoints.users.byId(user.id),
                      {
                        method: "PUT",
                        credentials: "include",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                          name,
                          email,
                          telephone,
                          city: neighborhood,
                          wilaya: city,
                        }),
                      }
                    )
                    if (!response.ok) {
                      throw new Error(
                        `Impossible d’enregistrer les paramètres (HTTP ${response.status}).`
                      )
                    }

                    const refreshedUser = await refresh()
                    if (!refreshedUser) {
                      throw new Error(
                        "Les paramètres ont été envoyés, mais le compte n’a pas pu être rechargé."
                      )
                    }
                    setEditedUser(refreshedUser)
                    toast.success("Paramètres enregistrés.")
                    selectTab("overview")
                    return
                  }

                  const city = updatedUser.city?.trim()
                  const neighborhood = updatedUser.neighborhood?.trim()
                  const price = updatedUser.price?.trim()
                  if (!city || !neighborhood || !price) {
                    throw new Error(
                      "La ville, le quartier et le prix sont obligatoires."
                    )
                  }

                  const response = await fetch(apiEndpoints.auth.me, {
                    method: "PATCH",
                    credentials: "include",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      price,
                      disponibility:
                        updatedUser.disponibility || "Non précisée",
                      city,
                      neighborhood,
                    }),
                  })
                  if (!response.ok) {
                    throw new Error(
                      `Impossible d’enregistrer les paramètres (HTTP ${response.status}).`
                    )
                  }

                  const refreshedUser = await refresh()
                  if (!refreshedUser) {
                    throw new Error(
                      "Les paramètres ont été envoyés, mais le profil n’a pas pu être rechargé."
                    )
                  }
                  setEditedUser({
                    ...refreshedUser,
                    name: updatedUser.name,
                    email: updatedUser.email,
                    phone: updatedUser.phone,
                    photo: updatedUser.photo,
                  })
                  toast.success("Paramètres enregistrés.")
                  selectTab("overview")
                }}
                onBack={() => selectTab("overview")}
              />
            )}

            {activeTab === "history" && (
              <History history={interventionHistory} />
            )}
          </main>
        </div>
      </div>

      <NavBottom
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        role={user.role}
      />
    </div>
  )
}
