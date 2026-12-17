import { useEffect, useState } from "react"
import { ChevronRight, MapPin } from "lucide-react"
import { motion } from "motion/react"
import { AddGuest } from "@/components/client/add-guest"
import { EmptyAccountState } from "@/components/account/EmptyAccountState"
import { Button } from "@/components/ui/button"
import { apiEndpoints } from "@/config/api"
import { useAuth } from "@/components/auth/AuthContext"
import {
  Dialog,
  DialogDescription,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import type { GuestAppointment } from "@/lib/guest-appointments"

export interface Reservation {
  id?: string | number
  location: string
  professional?: string
  date: string
  time: string
  status: string
  clientName?: string
  service?: string
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function parseReservations(payload: unknown): Reservation[] {
  if (!Array.isArray(payload)) {
    throw new Error("La liste des réservations reçue est invalide.")
  }

  return payload.map((value) => {
    if (!isRecord(value)) {
      throw new Error("Une réservation reçue du serveur est invalide.")
    }

    const clientName =
      typeof value.clientName === "string" ? value.clientName : null
    const professional =
      typeof value.professional === "string" ? value.professional : null
    if (
      (typeof value.id !== "number" && typeof value.id !== "string") ||
      typeof value.location !== "string" ||
      (!clientName && !professional) ||
      typeof value.service !== "string" ||
      typeof value.date !== "string" ||
      !/^\d{4}-\d{2}-\d{2}$/.test(value.date) ||
      typeof value.time !== "string" ||
      (value.status !== "En attente" && value.status !== "Confirmée")
    ) {
      throw new Error("Une réservation reçue du serveur est invalide.")
    }

    return {
      id: value.id,
      location: value.location,
      ...(clientName ? { clientName } : { professional }),
      service: value.service,
      date: value.date,
      time: value.time,
      status: value.status,
    }
  })
}

function formatReservationDate(value: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return value

  const [year, month, day] = value.split("-").map(Number)
  return new Date(year, month - 1, day).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  })
}

function ReservationCard({ reservation }: { reservation: Reservation }) {
  return (
    <button
      type="button"
      className="flex items-center gap-3 rounded-2xl border border-neutral-200 bg-neutral-50 p-4 text-left transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-800/60 dark:hover:bg-neutral-800"
    >
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-3">
          <p className="flex min-w-0 items-center gap-1.5 truncate text-sm font-semibold text-neutral-700 dark:text-neutral-300">
            <MapPin className="h-4 w-4 shrink-0 text-neutral-500 dark:text-neutral-400" />
            <span className="truncate">{reservation.location}</span>
          </p>
          <span
            className="shrink-0 rounded-full bg-neutral-200 px-2.5 py-1 text-[11px] font-semibold text-neutral-600 dark:bg-neutral-700 dark:text-neutral-300"
          >
            {reservation.status}
          </span>
        </div>
        <p className="mt-1 truncate text-xs text-neutral-500 dark:text-neutral-400">
          {reservation.clientName
            ? `${reservation.clientName} · ${reservation.service} · ${formatReservationDate(reservation.date)}, ${reservation.time}`
            : `${reservation.professional ?? ""} · ${formatReservationDate(reservation.date)}, ${reservation.time}`}
        </p>
      </div>
      <ChevronRight className="h-4 w-4 shrink-0 text-neutral-500 dark:text-neutral-400" />
    </button>
  )
}

export function Reservations({
  onAppointmentAdded,
  onBack,
}: {
  onAppointmentAdded?: (appointment: GuestAppointment) => void
  onBack?: () => void
}) {
  const [isAddAppointmentOpen, setIsAddAppointmentOpen] = useState(false)
  const [reservations, setReservations] = useState<Reservation[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [retryCount, setRetryCount] = useState(0)
  const { refresh, user } = useAuth()

  useEffect(() => {
    const controller = new AbortController()

    async function loadReservations() {
      setIsLoading(true)
      setError(null)

      try {
        const bookingsEndpoint =
          user?.role === "client"
            ? apiEndpoints.auth.clientBookings
            : apiEndpoints.auth.bookings
        const response = await fetch(bookingsEndpoint, {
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

        if (response.status === 401) {
          await refresh().catch(() => null)
          throw new Error("Votre session a expiré. Reconnectez-vous.")
        }
        if (!response.ok) {
          const message =
            isRecord(payload) && typeof payload.message === "string"
              ? payload.message
              : `Impossible de charger les réservations (HTTP ${response.status}).`
          throw new Error(message)
        }

        setReservations(parseReservations(payload))
      } catch (requestError) {
        if (controller.signal.aborted) return
        setError(
          requestError instanceof Error
            ? requestError.message
            : "Impossible de charger les réservations."
        )
      } finally {
        if (!controller.signal.aborted) setIsLoading(false)
      }
    }

    void loadReservations()
    return () => controller.abort()
  }, [refresh, retryCount, user?.role])

  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="overflow-hidden rounded-3xl border border-neutral-200/80 bg-white shadow-[0_12px_40px_rgba(15,23,42,0.04)] dark:border-neutral-800 dark:bg-neutral-900"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-100 px-5 py-5 sm:px-7 dark:border-neutral-800">
        <div>
          <h2 className="text-xl font-bold text-neutral-950 dark:text-white">
            Mes réservations
          </h2>
          <p className="mt-1 text-sm text-neutral-500">
            Consultez vos interventions à venir
          </p>
        </div>
        <Dialog
          open={isAddAppointmentOpen}
          onOpenChange={setIsAddAppointmentOpen}
        >
          {user?.role === "professional" && onAppointmentAdded && (
            <DialogTrigger
              render={
                <Button className="rounded-xl bg-neutral-950 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200" />
              }
            >
              Ajouter un rendez-vous
            </DialogTrigger>
          )}
          <DialogPopup className="sm:max-w-2xl">
            <DialogHeader>
              <DialogTitle>Ajouter un rendez-vous</DialogTitle>
              <DialogDescription>
                Renseignez les informations du client et du rendez-vous.
              </DialogDescription>
            </DialogHeader>
            <DialogPanel>
              <AddGuest
                onCancel={() => setIsAddAppointmentOpen(false)}
                onCreated={(appointment) => {
                  onAppointmentAdded?.(appointment)
                  setIsAddAppointmentOpen(false)
                }}
              />
            </DialogPanel>
          </DialogPopup>
        </Dialog>
      </div>

      <div className="grid gap-3 p-5 sm:grid-cols-2 sm:p-7">
        {isLoading && (
          <p role="status" className="text-sm text-neutral-500 sm:col-span-2">
            Chargement de vos réservations...
          </p>
        )}
        {error && (
          <div
            role="alert"
            className="flex flex-col items-start gap-3 text-sm text-red-700 sm:col-span-2 dark:text-red-300"
          >
            <p>{error}</p>
            <Button
              type="button"
              variant="outline"
              onClick={() => setRetryCount((count) => count + 1)}
            >
              Réessayer
            </Button>
          </div>
        )}
        {!isLoading && !error && reservations.length === 0 && (
          <div className="sm:col-span-2">
            <EmptyAccountState message="Aucune réservation à venir pour le moment." />
          </div>
        )}
        {!error &&
          reservations.map((reservation) => (
            <ReservationCard
              key={
                reservation.id ??
                `${reservation.location}-${reservation.date}`
              }
              reservation={reservation}
            />
          ))}
      </div>

      {onBack && (
        <div className="border-t border-neutral-100 p-5 sm:px-7 dark:border-neutral-800">
          <Button type="button" variant="outline" onClick={onBack}>
            Retour à la vue d’ensemble
          </Button>
        </div>
      )}
    </motion.section>
  )
}

