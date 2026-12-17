import { ChevronRight, History as HistoryIcon, MapPin } from "lucide-react"
import { motion } from "motion/react"
import { EmptyAccountState } from "@/components/account/EmptyAccountState"

export interface HistoryReservation {
  location: string
  professional: string
  date: string
  time: string
}

export function History({ history }: { history: HistoryReservation[] }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.38, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="overflow-hidden rounded-3xl border border-neutral-200/80 bg-white shadow-[0_12px_40px_rgba(15,23,42,0.04)] dark:border-neutral-800 dark:bg-neutral-900"
    >
      <div className="flex items-center justify-between border-b border-neutral-100 px-5 py-4 sm:px-6 dark:border-neutral-800">
        <div>
          <h3 className="font-bold text-neutral-950 dark:text-white">
            Historique des interventions
          </h3>
          <p className="mt-1 text-xs text-neutral-500">
            Vos interventions terminées
          </p>
        </div>
        <HistoryIcon className="h-5 w-5 text-neutral-500 dark:text-neutral-400" />
      </div>

      <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
        {history.length > 0 ? (
          history.map((reservation) => (
            <button
              key={`${reservation.location}-${reservation.date}`}
              type="button"
              className="flex w-full items-center gap-4 bg-neutral-50 px-5 py-4 text-left transition-colors hover:bg-neutral-100 sm:px-6 dark:bg-neutral-800/50 dark:hover:bg-neutral-800"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-neutral-100 text-neutral-600 dark:bg-neutral-700 dark:text-neutral-300">
                <MapPin className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-neutral-700 dark:text-neutral-300">
                  {reservation.location}
                </p>
                <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
                  {reservation.professional} · {reservation.date}, {reservation.time}
                </p>
              </div>
              <span className="hidden rounded-full bg-neutral-100 px-3 py-1.5 text-xs font-semibold text-neutral-600 sm:block dark:bg-neutral-800 dark:text-neutral-300">
                Terminée
              </span>
              <ChevronRight className="h-4 w-4 shrink-0 text-neutral-500 dark:text-neutral-400" />
            </button>
          ))
        ) : (
          <EmptyAccountState message="Aucune intervention terminée pour le moment." />
        )}
      </div>
    </motion.section>
  )
}

