import { Heart } from "lucide-react"
import { motion } from "motion/react"
import { EmptyAccountState } from "@/components/account/EmptyAccountState"
import type { FavoriteClient } from "@/data/data-account"

interface FavoriteClientsCardProps {
  clients: FavoriteClient[]
  isLoading: boolean
  error: string | null
}

export function FavoriteClientsCard({
  clients,
  isLoading,
  error,
}: FavoriteClientsCardProps) {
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
        {isLoading ? (
          <p role="status" className="px-5 py-5 text-sm text-neutral-500">
            Chargement des favoris...
          </p>
        ) : error ? (
          <p role="alert" className="px-5 py-5 text-sm text-destructive">
            {error}
          </p>
        ) : clients.length > 0 ? (
          clients.map((client) => (
            <div
              key={client.email}
              className="flex w-full items-center gap-4 bg-neutral-50 px-5 py-4 text-left sm:px-6 dark:bg-neutral-800/50"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-neutral-100 text-neutral-600 dark:bg-neutral-700 dark:text-neutral-300">
                <Heart className="h-5 w-5 fill-current" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-neutral-700 dark:text-neutral-300">
                  {client.name}
                </p>
                <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
                  {client.email}
                </p>
              </div>
            </div>
          ))
        ) : (
          <EmptyAccountState message="Aucun client ne vous a encore ajouté à ses favoris." />
        )}
      </div>
    </motion.section>
  )
}
