import { Calendar, Heart, Star, type LucideIcon } from "lucide-react"
import { motion } from "motion/react"
import type {
  StatisticDefinition,
  UserData,
} from "@/data/data-account"

const statisticIcons = {
  calendar: Calendar,
  heart: Heart,
  star: Star,
} satisfies Record<"calendar" | "heart" | "star", LucideIcon>

interface AccountStatisticsCardsProps {
  user: UserData
  statistics: StatisticDefinition[]
}

export function AccountStatisticsCards({user,statistics}: AccountStatisticsCardsProps) {
  return (
    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
      {statistics.map((stat, index) => {
        const value = stat.source === "user" ? user[stat.userValue] : stat.value
        const Icon = statisticIcons[stat.icon]

        return (
          <motion.section
            key={stat.label}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.15 + index * 0.05,
              duration: 0.45,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`rounded-3xl border border-neutral-200/80 bg-white p-4 shadow-[0_12px_40px_rgba(15,23,42,0.04)] sm:p-5 dark:border-neutral-800 dark:bg-neutral-900 ${
              index === 2 ? "col-span-2 sm:col-span-1" : ""
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-500 dark:text-neutral-400">
                  {stat.label}
                </p>
                <p className="mt-1 text-2xl font-bold text-neutral-950 dark:text-white">
                  {value}
                </p>
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300">
                <Icon className="h-5 w-5" />
              </div>
            </div>
          </motion.section>
        )
      })}
    </div>
  )
}
