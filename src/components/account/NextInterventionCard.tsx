import { motion } from "motion/react"
import { ArrowRight } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { EmptyAccountState } from "@/components/account/EmptyAccountState"
import type { NextIntervention } from "@/data/data-account"

export function NextInterventionCard({
  intervention,
}: {
  intervention: NextIntervention | null
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.25, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-3xl border border-neutral-200/80 bg-white p-5 shadow-[0_12px_40px_rgba(15,23,42,0.04)] sm:p-6 dark:border-neutral-800 dark:bg-neutral-900"
    >
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
            Prochaine intervention
          </p>
          {intervention && (
            <h3 className="mt-1 text-lg font-bold text-neutral-700 dark:text-neutral-300">
              {intervention.service}
            </h3>
          )}
        </div>
        {intervention && (
          <span className="rounded-full bg-neutral-100 px-3 py-1.5 text-xs font-semibold text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300">
            {intervention.status}
          </span>
        )}
      </div>

      {intervention ? (
        <>
          <div className="grid gap-3 rounded-2xl bg-neutral-50 p-4 sm:grid-cols-3 dark:bg-neutral-800/50">
            <div>
              <p className="text-xs text-neutral-400">Date</p>
              <p className="mt-1 text-sm font-semibold text-neutral-700 dark:text-neutral-300">
                {intervention.date}
              </p>
            </div>
            <div>
              <p className="text-xs text-neutral-400">Heure</p>
              <p className="mt-1 text-sm font-semibold text-neutral-700 dark:text-neutral-300">
                {intervention.time}
              </p>
            </div>
            <div>
              <p className="text-xs text-neutral-400">Adresse</p>
              <p className="mt-1 text-sm font-semibold text-neutral-700 dark:text-neutral-300">
                {intervention.address}
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-3 border-t border-neutral-100 pt-4 sm:flex-row sm:items-center sm:justify-between dark:border-neutral-800">
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10">
                <AvatarFallback className="bg-neutral-200 text-xs text-neutral-700 dark:bg-neutral-700 dark:text-neutral-300">
                  {intervention.professional.initials}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-semibold text-neutral-700 dark:text-neutral-300">
                  {intervention.professional.name}
                </p>
                <p className="text-xs text-neutral-500">
                  {intervention.professional.category}
                </p>
              </div>
            </div>
            <Button variant="outline" className="gap-2 rounded-xl">
              Voir les détails
              <ArrowRight className="h-4 w-4 text-neutral-500 dark:text-neutral-400" />
            </Button>
          </div>
        </>
      ) : (
        <EmptyAccountState message="Aucune prochaine intervention pour le moment." />
      )}
    </motion.section>
  )
}
