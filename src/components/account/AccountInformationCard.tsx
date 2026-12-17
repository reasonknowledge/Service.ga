import { Mail, MoreHorizontal, Phone, User } from "lucide-react"
import { motion } from "motion/react"
import type { UserData } from "@/data/data-account"

export function AccountInformationCard({ user }: { user: UserData }) {
  const contactInfo = [
    { icon: User, label: "Nom complet", value: user.name },
    { icon: Mail, label: "Email", value: user.email },
    {icon: Phone,label: "Téléphone",value: user.phone || "Non renseigné",},
  ]

  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-3xl border border-neutral-200/80 bg-white p-5 shadow-[0_12px_40px_rgba(15,23,42,0.04)] sm:p-6 dark:border-neutral-800 dark:bg-neutral-900"
    >
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-bold text-neutral-950 dark:text-white">
          Informations
        </h3>
        <button
          type="button"
          aria-label="Plus d’options"
          className="rounded-lg p-1 text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800"
        >
          <MoreHorizontal className="h-5 w-5" />
        </button>
      </div>
      <div className="space-y-3">
        {contactInfo.map((field) => (
          <div
            key={field.label}
            className="flex items-center gap-3 rounded-2xl border border-neutral-200 bg-neutral-50 p-3 dark:border-neutral-700 dark:bg-neutral-800/60"
          >
            <field.icon className="h-4 w-4 shrink-0 text-neutral-500 dark:text-neutral-400" />
            <div className="min-w-0 flex-1">
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                {field.label}
              </p>
              <p className="truncate text-sm font-medium text-neutral-700 dark:text-neutral-300">
                {field.value}
              </p>
            </div>
          </div>
        ))}
      </div>
    </motion.section>
  )
}
