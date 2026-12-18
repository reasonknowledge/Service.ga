import { motion } from "motion/react"
import {
  LayoutDashboard,
  User,
  CalendarDays,
  Heart,
  Settings,
} from "lucide-react"
import { useSearchParams } from "react-router-dom"
import { cn } from "@/lib/utils"

interface NavBottomProps {
  activeTab: string
  setActiveTab: (tab: string) => void
  role: "client" | "professional" | "admin"
}

const menuItems = [
  { id: "overview", label: "Vue d’ensemble", icon: LayoutDashboard },
  { id: "profile", label: "Mon profil", icon: User },
  { id: "bookings", label: "Mes réservations", icon: CalendarDays },
  { id: "favorites", label: "Mes favoris", icon: Heart },
  { id: "settings", label: "Paramètres", icon: Settings },
]

export function NavBottom({ activeTab, setActiveTab, role }: NavBottomProps) {
  const [, setSearchParams] = useSearchParams()
  const visibleMenuItems =
    role === "client"
      ? menuItems.filter((item) =>
          ["profile", "bookings", "favorites", "settings"].includes(item.id)
        )
      : menuItems

  function selectTab(id: string) {
    setActiveTab(id)

    if (id === "overview") {
      setSearchParams({})
    } else {
      setSearchParams({ tab: id })
    }
  }

  return (
    <aside className="fixed bottom-3 left-1/2 z-40 w-[calc(100%-1.5rem)] max-w-7xl -translate-x-1/2 sm:bottom-5 sm:w-[calc(100%-3rem)]">
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden rounded-3xl border border-neutral-200/80 bg-white p-1.5 shadow-[0_8px_30px_rgba(15,23,42,.16)] sm:p-2 dark:border-neutral-800 dark:bg-neutral-900"
      >
        <nav
          className={`grid gap-1 ${
            role === "client" ? "grid-cols-4" : "grid-cols-5"
          }`}
          aria-label="Navigation principale"
        >
          {visibleMenuItems.map((item) => {
            const Icon = item.icon
            const active = activeTab === item.id

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectTab(item.id)}
                aria-label={item.label}
                className={cn("flex min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-1 py-2 text-[9px] font-medium leading-tight transition-colors sm:flex-row sm:gap-2 sm:px-3 sm:py-2.5 sm:text-xs lg:text-sm",
                  active ? "bg-neutral-950 text-white dark:bg-white dark:text-neutral-950" : "text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="max-w-full truncate">
                  {item.label.replace("Mes ", "")}
                </span>
              </button>
            )
          })}
        </nav>
      </motion.section>
    </aside>
  )
}

export default NavBottom
