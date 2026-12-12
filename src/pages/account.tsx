import { useEffect, useState } from "react"
import { useSearchParams } from "react-router-dom"
import { Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import { NavBottom } from "@/pages/nav-bottom"
import { Profile } from "@/pages/profile"
import { Reservations } from "@/pages/reservations"
import { Favorites } from "@/pages/favorites"
import SettingsPage, { type SettingsUser } from "@/pages/settings"
import { History } from "@/pages/history"
import { accountData, type UserData } from "@/data/data-account"
import {
  getGuestAppointments,
  type GuestAppointment,
} from "@/lib/guest-appointments"
import { AccountOverview } from "@/pages/account-overview"
export type { UserData } from "@/data/data-account"

export function Account() {
  const [activeTab, setActiveTab] = useState("overview")
  const [searchParams, setSearchParams] = useSearchParams()
  const [guestAppointments, setGuestAppointments] = useState<GuestAppointment[]>(() => {
    try {
      return getGuestAppointments()
    } catch (error) {
      console.error("Impossible de charger les rendez-vous enregistrés.", error)
      return []
    }
  })
  const [user, setUser] = useState<UserData>(() => {
    const storedUser = localStorage.getItem("user")
    if (!storedUser) return accountData.user

    try {
      const parsed = JSON.parse(storedUser)
      return {...accountData.user,...parsed,joinedDate: parsed.joinedDate || accountData.user.joinedDate,
        favorites:typeof parsed.favorites === "number"? parsed.favorites : accountData.user.favorites,
        bookings:typeof parsed.bookings === "number" ? parsed.bookings : accountData.user.bookings,
      }
    } catch {
      return accountData.user
    }
  })

  useEffect(() => {
    const tab = searchParams.get("tab")
    setActiveTab(tab || "overview")
  }, [searchParams])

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

  return (
    <div className="min-h-screen bg-[#f7f8fa] pb-24 dark:bg-neutral-950 lg:pb-0">
      <div className="mx-auto max-w-7xl px-3 py-4 sm:px-6 lg:px-8 lg:py-10">
        <div className="mb-5 flex items-center justify-between gap-3 sm:mb-7">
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
                data={accountData}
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
                reservations={upcomingBookings}
                onAppointmentAdded={(appointment) =>
                  setGuestAppointments((current) => [appointment, ...current])
                }
              />
            )}

            {activeTab === "favorites" && (
              <Favorites
                favorites={
                  user.role === "professional"
                    ? accountData.favoriteClients
                    : accountData.favoriteProfessionals
                }
                favoriteType={
                  user.role === "professional" ? "clients" : "professionals"
                }
                onBack={() => selectTab("overview")}
              />
            )}

            {activeTab === "settings" && (
              <SettingsPage
                user={user}
                onSave={(updatedUser: SettingsUser) => {
                  setUser((currentUser) => {
                    const mergedUser: UserData = {
                      ...currentUser,
                      ...updatedUser,
                    }
                    localStorage.setItem("user", JSON.stringify(mergedUser))
                    return mergedUser
                  })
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

      <NavBottom activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  )
}
