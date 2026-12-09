import { Heart } from "lucide-react"
import { motion } from "motion/react"
import type { FavoriteClient } from "@/data/data-account"

interface FavoriteClientsCardProps {
  clients: FavoriteClient[]
}

export function FavoriteClientsCard({ clients }: FavoriteClientsCardProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="overflow-hidden rounded-3xl border border-neutral-200/80 bg-white shadow-[0_12px_40px_rgba(15,23,42,0.04)] dark:border-neutral-800 dark:bg-neutral-900"
    >
      <div className="flex items-center justify-between border-b border-neutral-100 px-5 py-4 sm:px-6 dark:border-neutral-800">
        <h3 className="font-bold text-neutral-950 dark:text-white">
          Clients qui vous ont ajouté à leurs favoris
        </h3>
      </div>
      <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
        {clients.map((client) => (
          <button
            key={client.email}
            type="button"
            className="flex w-full items-center gap-4 px-5 py-4 text-left transition-colors hover:bg-neutral-50 sm:px-6 dark:hover:bg-neutral-800/40"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 dark:bg-rose-950/40 dark:text-rose-300">
              <Heart className="h-5 w-5 fill-red-800 stroke-red-800" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-neutral-950 dark:text-white">
                {client.name}
              </p>
              <p className="mt-0.5 text-xs text-neutral-500">
                {client.email}
              </p>
            </div>
          </button>
        ))}
      </div>
    </motion.section>
  )
}
