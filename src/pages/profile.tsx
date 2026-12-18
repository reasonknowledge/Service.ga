import { motion } from "motion/react"
import { Camera, Mail, MapPin, Phone, User } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export interface ProfileUser {
  name: string
  email: string
  phone?: string
  location?: string
  photo?: string
  role: "client" | "professional" | "admin"
}

export function Profile({ user }: { user: ProfileUser }) {
  function getInitials(name: string) {
    const [firstName = "", lastName = ""] = name.trim().split(/\s+/)
    const initials = firstName.charAt(0) + lastName.charAt(0)
    return initials.toUpperCase()
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-3xl border border-neutral-200/80 bg-white shadow-[0_12px_40px_rgba(15,23,42,0.04)] dark:border-neutral-800 dark:bg-neutral-900"
    >
      <div className="border-b border-neutral-100 px-5 py-5 sm:px-7 dark:border-neutral-800">
        <h2 className="text-xl font-bold text-neutral-950 dark:text-white">
          Mon profil
        </h2>
        <p className="mt-1 text-sm text-neutral-500">
          Gérez vos informations personnelles
        </p>
      </div>

      <div className="p-5 sm:p-7">
        <div className="mb-7 flex items-center gap-4">
          <div className="relative">
            <Avatar className="h-24 w-24 rounded-full border-3 border-neutral-100 shadow-sm dark:border-neutral-800">
              <AvatarImage src={user.photo} />
              <AvatarFallback className="rounded-full bg-emerald-600 text-xl font-bold text-white">
                {getInitials(user.name)}
              </AvatarFallback>
            </Avatar>
            <button
              type="button"
              aria-label="Changer la photo"
              className="absolute -right-0.5 -bottom-1 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-neutral-950 text-white shadow-md dark:border-neutral-900 dark:bg-white dark:text-neutral-950"
            >
              <Camera className="h-4 w-4" />
            </button>
          </div>
          <div className="min-w-0">
            <h3 className="truncate text-lg font-bold text-neutral-950 dark:text-white">
              {user.name}
            </h3>
            <p className="truncate text-sm text-neutral-500">{user.email}</p>
            <span className="mt-2 inline-flex rounded-full bg-neutral-100 px-2.5 py-1 text-xs font-semibold capitalize text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300">
              {user.role === "professional"
                ? "Professionnel"
                : user.role === "admin"
                  ? "Administrateur"
                  : "Client"}
            </span>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="flex items-center gap-3 rounded-2xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-700 dark:bg-neutral-800/60">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-neutral-100 text-neutral-600 dark:bg-neutral-700 dark:text-neutral-300">
              <User className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-neutral-500 dark:text-neutral-400">Nom complet</p>
              <p className="mt-0.5 truncate text-sm font-semibold text-neutral-700 dark:text-neutral-300">
                {user.name}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-700 dark:bg-neutral-800/60">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-neutral-100 text-neutral-600 dark:bg-neutral-700 dark:text-neutral-300">
              <Mail className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-neutral-500 dark:text-neutral-400">Adresse email</p>
              <p className="mt-0.5 truncate text-sm font-semibold text-neutral-700 dark:text-neutral-300">
                {user.email}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-700 dark:bg-neutral-800/60">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-neutral-100 text-neutral-600 dark:bg-neutral-700 dark:text-neutral-300">
              <Phone className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-neutral-500 dark:text-neutral-400">Téléphone</p>
              <p className="mt-0.5 truncate text-sm font-semibold text-neutral-700 dark:text-neutral-300">
                {user.phone || "Non renseigné"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-700 dark:bg-neutral-800/60">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-neutral-100 text-neutral-600 dark:bg-neutral-700 dark:text-neutral-300">
              <MapPin className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-neutral-500 dark:text-neutral-400">Localisation</p>
              <p className="mt-0.5 truncate text-sm font-semibold text-neutral-700 dark:text-neutral-300">
                {user.location || "Non renseigné"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  )
}
