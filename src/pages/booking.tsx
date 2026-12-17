import { useEffect, useState, type FormEvent } from "react"
import { Link, Navigate, useNavigate, useParams } from "react-router-dom"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useAuth } from "@/components/auth/AuthContext"
import { AuthPromptDialog } from "@/components/auth/AuthPromptDialog"
import { apiEndpoints } from "@/config/api"
import { QUARTIERS, WILAYAS } from "@/data/data-signup"

interface BookingProfessional {
  id: number
  name: string
  price: number
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function parseProfessional(payload: unknown, expectedId: number): BookingProfessional {
  if (!isRecord(payload)) {
    throw new Error("Les informations du professionnel sont invalides.")
  }

  const price =
    typeof payload.price === "number"
      ? payload.price
      : typeof payload.price === "string"
        ? Number(payload.price)
        : Number.NaN

  if (
    payload.id !== expectedId ||
    typeof payload.name !== "string" ||
    !Number.isFinite(price) ||
    price < 0
  ) {
    throw new Error("Les informations du professionnel sont incomplètes.")
  }

  return { id: expectedId, name: payload.name, price }
}

function getLocalDate(): string {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, "0")
  const day = String(now.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}

function getAutoAddress(neighborhood: string, city: string): string {
  return [neighborhood, city].filter(Boolean).join(", ")
}

function getApiError(payload: unknown): string | null {
  return isRecord(payload) && typeof payload.message === "string"
    ? payload.message
    : null
}

export function Booking() {
  const { agentId } = useParams()
  const navigate = useNavigate()
  const { user, status, refresh } = useAuth()
  const [professional, setProfessional] =
    useState<BookingProfessional | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isCustomNeighborhood, setIsCustomNeighborhood] = useState(false)
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    address: "",
    city: "",
    wilaya: "",
    details: "",
  })

  useEffect(() => {
    const professionalId = Number(agentId)
    if (!Number.isSafeInteger(professionalId) || professionalId <= 0) {
      setError("Le professionnel demandé est invalide.")
      setIsLoading(false)
      return
    }

    const controller = new AbortController()
    setIsLoading(true)
    setError(null)

    async function loadProfessional() {
      try {
        const response = await fetch(
          apiEndpoints.professionals.byId(professionalId),
          { signal: controller.signal }
        )
        const responseText = await response.text()
        let payload: unknown = null
        try {
          payload = JSON.parse(responseText)
        } catch {
          if (response.ok) {
            throw new Error("L’API a renvoyé des informations invalides.")
          }
        }

        if (!response.ok) {
          throw new Error(
            getApiError(payload) ??
              `Impossible de charger le professionnel (HTTP ${response.status}).`
          )
        }

        setProfessional(parseProfessional(payload, professionalId))
      } catch (requestError) {
        if (controller.signal.aborted) return
        setError(
          requestError instanceof Error
            ? requestError.message
            : "Impossible de charger le professionnel."
        )
      } finally {
        if (!controller.signal.aborted) setIsLoading(false)
      }
    }

    void loadProfessional()
    return () => controller.abort()
  }, [agentId])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (
      !professional ||
      (user?.role !== "client" && user?.role !== "professional")
    )
      return

    setIsSubmitting(true)
    setError(null)

    try {
      const response = await fetch(apiEndpoints.auth.clientBookings, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          professionalId: professional.id,
          ...formData,
        }),
      })
      const responseText = await response.text()
      let payload: unknown = null
      try {
        payload = JSON.parse(responseText)
      } catch {
        if (response.ok) {
          throw new Error("L’API a renvoyé une réponse de réservation invalide.")
        }
      }

      if (response.status === 401) {
        await refresh().catch(() => null)
        throw new Error("Votre session a expiré. Reconnectez-vous.")
      }
      if (!response.ok) {
        throw new Error(
          getApiError(payload) ??
            `Impossible d’envoyer la réservation (HTTP ${response.status}).`
        )
      }
      if (!isRecord(payload) || typeof payload.id !== "number") {
        throw new Error("La confirmation de réservation est invalide.")
      }

      navigate("/account?tab=bookings", { replace: true })
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Impossible d’envoyer la réservation."
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  if (
    user?.role === "professional" &&
    Number(agentId) === user.id
  ) {
    return <Navigate to={`/professional/${agentId}`} replace />
  }

  if (status === "loading" && !user) {
    return (
      <p role="status" className="mx-auto max-w-xl p-8 text-center">
        Vérification de votre connexion...
      </p>
    )
  }

  return (
    <section className="mx-auto my-8 max-w-2xl rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-8 dark:border-neutral-800 dark:bg-neutral-900">
      <Link
        to={`/professional/${agentId}`}
        className="text-sm font-medium text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
      >
        Retour au profil
      </Link>
      <h1 className="mt-4 text-2xl font-bold text-neutral-950 dark:text-white">
        Réserver une prestation
      </h1>

      {status === "unauthenticated" && (
        <AuthPromptDialog
          open
          description="Connectez-vous ou créez un compte client pour envoyer cette demande de réservation."
          onOpenChange={(open) => {
            if (!open) navigate(`/professional/${agentId}`, { replace: true })
          }}
        />
      )}
      {status === "error" && (
        <div
          role="alert"
          className="mt-5 flex flex-col items-start gap-3 text-sm text-red-700 dark:text-red-300"
        >
          <p>Impossible de vérifier votre connexion.</p>
          <Button
            type="button"
            variant="outline"
            onClick={() => void refresh().catch(() => undefined)}
          >
            Réessayer
          </Button>
        </div>
      )}

      {isLoading && (
        <p role="status" className="mt-5 text-sm text-neutral-500">
          Chargement du professionnel...
        </p>
      )}
      {!isLoading && error && (
        <p role="alert" className="mt-5 text-sm text-red-700 dark:text-red-300">
          {error}
        </p>
      )}
      {!isLoading &&
        professional &&
        (user?.role === "client" || user?.role === "professional") && (
        <>
          <div className="mt-5 rounded-2xl bg-neutral-50 p-4 dark:bg-neutral-800/60">
            <p className="font-semibold text-neutral-800 dark:text-neutral-200">
              {professional.name}
            </p>
            <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
              Tarif indicatif :{" "}
              {new Intl.NumberFormat("fr-FR").format(professional.price)} FCFA
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {error && (
              <p
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300"
              >
                {error}
              </p>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-2 text-sm font-medium text-neutral-700 dark:text-neutral-300">
                Date souhaitée
                <input
                  type="date"
                  min={getLocalDate()}
                  required
                  value={formData.date}
                  onChange={(event) =>
                    setFormData({ ...formData, date: event.target.value })
                  }
                  className="h-11 w-full rounded-xl border border-neutral-200 bg-white px-3 text-sm dark:border-neutral-700 dark:bg-neutral-950"
                />
              </label>
              <label className="space-y-2 text-sm font-medium text-neutral-700 dark:text-neutral-300">
                Heure souhaitée
                <input
                  type="time"
                  required
                  value={formData.time}
                  onChange={(event) =>
                    setFormData({ ...formData, time: event.target.value })
                  }
                  className="h-11 w-full rounded-xl border border-neutral-200 bg-white px-3 text-sm dark:border-neutral-700 dark:bg-neutral-950"
                />
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-2 text-sm font-medium text-neutral-700 dark:text-neutral-300">
                Ville
                <Select
                  value={formData.wilaya}
                  required
                  onValueChange={(value) => {
                    if (typeof value !== "string") return
                    setFormData((current) => ({
                      ...current,
                      wilaya: value,
                      city: "",
                      address: "",
                    }))
                    setIsCustomNeighborhood(false)
                  }}
                >
                  <SelectTrigger className="h-11 rounded-xl">
                    <SelectValue placeholder="Sélectionnez une ville" />
                  </SelectTrigger>
                  <SelectPopup alignItemWithTrigger={false}>
                    {WILAYAS.map((city) => (
                      <SelectItem key={city} value={city}>
                        {city}
                      </SelectItem>
                    ))}
                  </SelectPopup>
                </Select>
              </label>
              <label className="space-y-2 text-sm font-medium text-neutral-700 dark:text-neutral-300">
                Quartier
                <Select
                  value={isCustomNeighborhood ? "__custom__" : formData.city}
                  required
                  disabled={!formData.wilaya}
                  onValueChange={(value) => {
                    if (typeof value !== "string") return
                    if (value === "__custom__") {
                      setIsCustomNeighborhood(true)
                      setFormData((current) => ({
                        ...current,
                        city: "",
                        address: getAutoAddress("", current.wilaya),
                      }))
                      return
                    }

                    setIsCustomNeighborhood(false)
                    setFormData((current) => ({
                      ...current,
                      city: value,
                      address: getAutoAddress(value, current.wilaya),
                    }))
                  }}
                >
                  <SelectTrigger className="h-11 rounded-xl">
                    <SelectValue placeholder="Sélectionnez un quartier" />
                  </SelectTrigger>
                  <SelectPopup alignItemWithTrigger={false}>
                    {(QUARTIERS[formData.wilaya] ?? []).map((neighborhood) => (
                      <SelectItem key={neighborhood} value={neighborhood}>
                        {neighborhood}
                      </SelectItem>
                    ))}
                    <SelectItem value="__custom__">Autre quartier</SelectItem>
                  </SelectPopup>
                </Select>
                {isCustomNeighborhood && (
                  <input
                    required
                    maxLength={100}
                    value={formData.city}
                    onChange={(event) => {
                      const neighborhood = event.target.value
                      setFormData((current) => ({
                        ...current,
                        city: neighborhood,
                        address: getAutoAddress(
                          neighborhood,
                          current.wilaya
                        ),
                      }))
                    }}
                    placeholder="Saisissez le quartier"
                    className="h-11 w-full rounded-xl border border-neutral-200 bg-white px-3 text-sm dark:border-neutral-700 dark:bg-neutral-950"
                  />
                )}
              </label>
            </div>

            <label className="block space-y-2 text-sm font-medium text-neutral-700 dark:text-neutral-300">
              Adresse de la prestation
              <input
                required
                maxLength={255}
                value={formData.address}
                onChange={(event) =>
                  setFormData((current) => ({
                    ...current,
                    address: event.target.value,
                  }))
                }
                placeholder="Adresse préremplie depuis la ville et le quartier"
                className="h-11 w-full rounded-xl border border-neutral-200 bg-white px-3 text-sm dark:border-neutral-700 dark:bg-neutral-950"
              />
            </label>

            <label className="block space-y-2 text-sm font-medium text-neutral-700 dark:text-neutral-300">
              Précisions (optionnel)
              <textarea
                maxLength={2000}
                value={formData.details}
                onChange={(event) =>
                  setFormData({ ...formData, details: event.target.value })
                }
                rows={4}
                className="w-full rounded-xl border border-neutral-200 bg-white p-3 text-sm dark:border-neutral-700 dark:bg-neutral-950"
              />
            </label>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl"
            >
              {isSubmitting ? "Envoi en cours..." : "Envoyer la demande"}
            </Button>
          </form>
        </>
      )}
    </section>
  )
}
