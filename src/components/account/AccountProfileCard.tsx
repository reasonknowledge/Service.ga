import { motion } from "motion/react"
import {
  Award,
  Camera,
  CheckCircle2,
  ChevronRight,
  MapPin,
  Phone,
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import type { UserData } from "@/data/data-account"

export function AccountProfileCard({ user }: { user: UserData }) {
  const initials = user.name
    .split(" ")
    .filter(Boolean)
    .map((name) => name[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()

  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="overflow-hidden rounded-3xl border border-neutral-200/80 bg-white shadow-[0_12px_40px_rgba(15,23,42,0.04)] dark:border-neutral-800 dark:bg-neutral-900"
    >
      <div className="h-20 bg-[linear-gradient(120deg,#171717_0%,#3f3f46_100%)] sm:h-28">
        <div className="h-full w-full bg-[radial-gradient(circle_at_75%_20%,rgba(16,185,129,.32),transparent_22%)]" />
      </div>
      <div className="px-4 pb-4 sm:px-7 sm:pb-5">
        <div className="relative -mt-9 flex flex-col gap-3 sm:-mt-10 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex min-w-0 items-end gap-3 sm:gap-4">
            <div className="relative shrink-0">
              <Avatar className="h-24 w-24 rounded-full border-3 border-white shadow-sm sm:h-24 sm:w-24 dark:border-neutral-900">
                <AvatarImage src={user.photo} />
                <AvatarFallback className="rounded-full bg-emerald-600 text-xl font-bold text-white">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <button
                type="button"
                aria-label="Changer la photo"
                className="absolute -right-2 -bottom-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-white text-neutral-700 shadow-md sm:h-8 sm:w-8 dark:border-neutral-900 dark:bg-neutral-800 dark:text-neutral-200"
              >
                <Camera className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="min-w-0 pb-1">
              <div className="flex min-w-0 items-center gap-1.5">
                <h2 className="truncate text-base font-bold text-neutral-950 sm:text-xl dark:text-white">
                  {user.name}
                </h2>
                <CheckCircle2 className="h-4 w-4 shrink-0 fill-neutral-500 text-white dark:fill-neutral-400 dark:text-neutral-900" />
              </div>
              <p className="mt-0.5 truncate text-xs text-neutral-500 sm:text-sm">
                {user.email}
              </p>
            </div>
          </div>
          <Button className="w-full gap-2 rounded-xl bg-neutral-950 text-white hover:bg-neutral-800 sm:w-auto dark:bg-white dark:text-neutral-950">
            <ChevronRight className="h-4 w-4" />
            Modifier le profil
          </Button>
        </div>

        <div className="mt-4 grid gap-2.5 border-t border-neutral-100 pt-4 sm:mt-5 sm:grid-cols-3 sm:gap-3 sm:pt-5 dark:border-neutral-800">
          <div className="flex items-center gap-2.5 rounded-xl bg-neutral-50 p-3 text-xs text-neutral-600 sm:text-sm dark:bg-neutral-800/60 dark:text-neutral-300">
            <MapPin className="h-4 w-4 shrink-0 text-neutral-500 dark:text-neutral-400" />
            {user.location || "Non renseigné"}
          </div>
          <div className="flex items-center gap-2.5 rounded-xl bg-neutral-50 p-3 text-xs text-neutral-600 sm:text-sm dark:bg-neutral-800/60 dark:text-neutral-300">
            <Phone className="h-4 w-4 shrink-0 text-neutral-500 dark:text-neutral-400" />
            {user.phone || "Non renseigné"}
          </div>
          <div className="flex items-center gap-2.5 rounded-xl bg-neutral-50 p-3 text-xs text-neutral-600 sm:text-sm dark:bg-neutral-800/60 dark:text-neutral-300">
            <Award className="h-4 w-4 shrink-0 text-neutral-500 dark:text-neutral-400" />
            Membre depuis {user.joinedDate}
          </div>
        </div>
      </div>
    </motion.section>
  )
}
