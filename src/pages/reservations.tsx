import { useState } from "react"
import { ChevronRight, MapPin } from "lucide-react"
import { motion } from "motion/react"
import { AddGuest } from "@/components/client/add-guest"
import { Button } from "@/components/ui/button"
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
  id?: string
  location: string
  professional: string
  date: string
  time: string
  status: string
  clientName?: string
  service?: string
}

export function Reservations({
  reservations,
  onAppointmentAdded,
}: {
  reservations: Reservation[]
  onAppointmentAdded: (appointment: GuestAppointment) => void
}) {
  const [isAddAppointmentOpen, setIsAddAppointmentOpen] = useState(false)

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
          <DialogTrigger
            render={
              <Button className="rounded-xl bg-neutral-950 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200" />
            }
          >
            Ajouter un rendez-vous
          </DialogTrigger>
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
                  onAppointmentAdded(appointment)
                  setIsAddAppointmentOpen(false)
                }}
              />
            </DialogPanel>
          </DialogPopup>
        </Dialog>
      </div>

      <div className="grid gap-3 p-5 sm:grid-cols-2 sm:p-7">
        {reservations
          .filter((reservation) => reservation.status === "À venir")
          .map((reservation) => (
            <button
              key={
                reservation.id ??
                `${reservation.location}-${reservation.date}`
              }
              type="button"
              className="flex items-center gap-3 rounded-2xl border border-neutral-100 p-4 text-left transition-colors hover:bg-neutral-50 dark:border-neutral-800 dark:hover:bg-neutral-800/40"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-3">
                  <p className="flex min-w-0 items-center gap-1.5 truncate text-sm font-semibold text-neutral-950 dark:text-white">
                    <MapPin className="h-4 w-4 shrink-0 text-neutral-400" />
                    <span className="truncate">{reservation.location}</span>
                  </p>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                      reservation.status === "À venir" ? "bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300" : "bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300"
                    }`}
                  >
                    {reservation.status}
                  </span>
                </div>
                <p className="mt-1 truncate text-xs text-neutral-500">
                  {reservation.clientName
                    ? `${reservation.clientName} · ${reservation.service} · ${reservation.date}, ${reservation.time}`
                    : `${reservation.professional} · ${reservation.date}, ${reservation.time}`}
                </p>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-neutral-300" />
            </button>
          ))}
      </div>

      <div className="border-t border-neutral-100 p-5 sm:px-7 dark:border-neutral-800">
        <button
          type="button"
          className="rounded-xl border border-neutral-200 px-4 py-2.5 text-sm font-semibold text-neutral-700 transition-colors hover:bg-neutral-50 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800"
        >
          Retour à la vue d’ensemble
        </button>
      </div>
    </motion.section>
  )
}

