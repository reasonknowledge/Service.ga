import { ChevronRight, MapPin } from "lucide-react"
import { motion } from "motion/react"
import type { AccountBooking } from "@/data/data-account"

interface RecentBookingsCardProps {
  bookings: AccountBooking[]
  onSelectTab: (tab: string) => void
}

export function RecentBookingsCard({
  bookings,
  onSelectTab,
}: RecentBookingsCardProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="overflow-hidden rounded-3xl border border-neutral-200/80 bg-white shadow-[0_12px_40px_rgba(15,23,42,0.04)] dark:border-neutral-800 dark:bg-neutral-900"
    >
      <div className="flex items-center justify-between border-b border-neutral-100 px-5 py-4 sm:px-6 dark:border-neutral-800">
        <h3 className="font-bold text-neutral-950 dark:text-white">
          Réservations récentes
        </h3>
        <button
          type="button"
          onClick={() => onSelectTab("bookings")}
          className="flex items-center gap-1 text-sm font-semibold text-neutral-500 hover:text-neutral-950 dark:hover:text-white"
        >
          Voir tout <ChevronRight className="h-4 w-4" />
        </button>
      </div>
      <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
        {bookings.map((booking) => (
          <button
            key={booking.location}
            type="button"
            className="flex w-full items-center gap-4 px-5 py-4 text-left transition-colors hover:bg-neutral-50 sm:px-6 dark:hover:bg-neutral-800/40"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300">
              <MapPin className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-neutral-950 dark:text-white">
                {booking.location}
              </p>
              <p className="mt-0.5 text-xs text-neutral-500">
                {booking.professional} · {booking.date}, {booking.time}
              </p>
            </div>
            <span
              className={`hidden rounded-full px-3 py-1.5 text-xs font-semibold sm:block ${
                booking.status === "À venir" ? "bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300": "bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300"
              }`}
            >
              {booking.status}
            </span>
            <ChevronRight className="h-4 w-4 shrink-0 text-neutral-300" />
          </button>
        ))}
      </div>
    </motion.section>
  )
}
