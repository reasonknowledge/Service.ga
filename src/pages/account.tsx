import { useState } from "react"
import { motion } from "motion/react"
import {
  User,
  Heart,
  Calendar,
  MapPin,
  Phone,
  Mail,
  Camera,
  LogOut,
  Star,
  Clock,
  Edit3,
  TrendingUp,
  Sparkles,
  ChevronRight,
  Award,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export interface UserData {
  name: string
  email: string
  phone?: string
  location?: string
  photo?: string
  role: "client" | "professional"
  joinedDate: string
  favorites: number
  bookings: number
}

// ─── Bento Card wrapper ─────────────────────────────────────────────
function BentoCard({
  children,
  className = "",
  delay = 0,
  hover = true,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
  hover?: boolean
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        delay,
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={hover ? { y: -2, transition: { duration: 0.25 } } : undefined}
      className={`relative overflow-hidden rounded-2xl border border-neutral-200/60 bg-white/80 shadow-sm backdrop-blur-xl transition-shadow duration-300 hover:shadow-lg dark:border-neutral-800 dark:bg-neutral-900/80 ${className}`}
    >
      {children}
    </motion.div>
  )
}

export function Account() {
  const [user] = useState<UserData>(() => {
    const defaultUser = {
      name: "Marie Dupont",
      email: "marie.dupont@email.com",
      phone: "+213 555 123 456",
      location: "Alger",
      role: "client",
      joinedDate: "Janvier 2024",
      favorites: 12,
      bookings: 5,
    }

    if (typeof window === "undefined") {
      return defaultUser
    }

    const storedUser = localStorage.getItem("user")
    if (!storedUser) {
      return defaultUser
    }

    try {
      const parsed = JSON.parse(storedUser)
      return {
        ...parsed,
        joinedDate: "Janvier 2024",
        favorites: 12,
        bookings: 5,
      }
    } catch {
      return defaultUser
    }
  })

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-neutral-50 dark:bg-neutral-950">
        <div className="relative">
          <div className="h-12 w-12 animate-spin rounded-full border-[3px] border-neutral-200 border-t-blue-600 dark:border-neutral-700 dark:border-t-blue-500" />
        </div>
      </div>
    )
  }

  const initials = user.name
    .split(" ")
    .map((n) => n[0])
    .join("")

  const activities = [
    {
      action: "Réservation confirmée",
      service: "Électricien — Réparation",
      date: "Il y a 2 jours",
      icon: Calendar,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
    },
    {
      action: "Avis laissé",
      service: "Plombier Sanitech",
      date: "Il y a 1 semaine",
      icon: Star,
      color: "text-amber-500",
      bg: "bg-amber-500/10",
    },
    {
      action: "Ajouté aux favoris",
      service: "Jardinier Pro",
      date: "Il y a 2 semaines",
      icon: Heart,
      color: "text-rose-500",
      bg: "bg-rose-500/10",
    },
  ]

  return (
    <div className="min-h-screen bg-linear-to-br from-neutral-50 via-neutral-100/50 to-neutral-50 dark:from-neutral-950 dark:via-neutral-900/50 dark:to-neutral-950">
      <div className="mx-auto w-full max-w-3xl px-3 py-4 sm:px-4">
        {/* Page title */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4"
        >
          <h1 className="text-xl font-bold text-neutral-900 dark:text-white">
            Mon Compte
          </h1>
          <p className="mt-0.5 text-sm text-neutral-500 dark:text-neutral-400">
            Gérez votre profil et vos activités
          </p>
        </motion.div>

        {/* ═══════════════════════════════════════════════════════
            BENTO GRID LAYOUT
            Row 1:  [  Avatar/Hero  (2col)  ] [ Stats (1col) ]
            Row 2:  [ Info  (1col)          ] [ Activity (2col) ]
        ═══════════════════════════════════════════════════════ */}
        <div className="grid auto-rows-auto grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {/* ───────────── 1. HERO PROFILE CARD (spans 2 cols) ─────────── */}
          <BentoCard className="md:col-span-2 lg:col-span-2" delay={0.05}>
            <div className="absolute inset-0 bg-neutral-50/70 dark:bg-neutral-900/60" />

            <div className="relative flex flex-col items-center gap-3 px-4 py-4 sm:flex-row sm:items-start sm:gap-4">
              {/* Avatar */}
              <div className="group relative shrink-0">
                <div className="absolute -inset-1 rounded-full bg-slate-200/70 opacity-60 blur-sm transition-opacity duration-300 group-hover:opacity-80 dark:bg-slate-700/70" />
                <Avatar className="relative h-16 w-16 shadow-sm ring-[2px] ring-white/60 transition-transform duration-300 group-hover:scale-105 dark:ring-white/20">
                  <AvatarImage src={user.photo} />
                  <AvatarFallback className="bg-linear-to-br from-slate-700 to-slate-500 text-lg font-bold text-white">
                    {initials}
                  </AvatarFallback>
                </Avatar>
                <motion.button
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.9 }}
                  className="absolute -right-1 -bottom-1 rounded-full bg-white p-1.5 shadow-md transition-colors hover:bg-neutral-50 dark:bg-neutral-800 dark:hover:bg-neutral-700"
                >
                  <Camera className="h-3.5 w-3.5 text-neutral-700 dark:text-neutral-300" />
                </motion.button>
              </div>

              {/* Info */}
              <div className="flex-1 text-center sm:text-left">
                <h2 className="text-lg font-bold text-neutral-900 dark:text-white">
                  {user.name}
                </h2>
                <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                  {user.email}
                </p>
                <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700 ring-1 ring-slate-200 dark:bg-slate-800/70 dark:text-slate-200 dark:ring-slate-700">
                    <Sparkles className="h-3 w-3" />
                    {user.role === "professional"
                      ? "Professionnel"
                      : "Client Premium"}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-500/20 dark:text-emerald-300 dark:ring-emerald-500/30">
                    <Award className="h-3 w-3" />
                    Vérifié
                  </span>
                </div>

                {/* Quick info row */}
                <div className="mt-2.5 flex flex-wrap items-center justify-center gap-3 text-[11px] text-neutral-500 sm:justify-start dark:text-neutral-400">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-3 w-3" />
                    {user.location || "—"}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Phone className="h-3 w-3" />
                    {user.phone || "—"}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-3 w-3" />
                    Membre depuis {user.joinedDate}
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-center gap-2 sm:justify-start">
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1.5 rounded-lg px-3 py-1.5"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                    Modifier le profil
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1.5 rounded-lg border-red-200 px-3 py-1.5 text-red-600 hover:bg-red-50 dark:border-red-900/40 dark:text-red-400 dark:hover:bg-red-900/20"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Déconnexion
                  </Button>
                </div>
              </div>
            </div>
          </BentoCard>

          {/* ───────────── 2. STATS CARD (1 col, tall) ─────────── */}
          <BentoCard className="lg:col-span-1" delay={0.15}>
            <div className="flex h-full flex-col justify-between p-3">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-neutral-400 uppercase dark:text-neutral-500">
                  <TrendingUp className="h-3.5 w-3.5" />
                  Statistiques
                </div>
              </div>

              <div className="mt-2 space-y-2">
                {[
                  {
                    label: "Réservations",
                    value: user.bookings,
                    icon: Calendar,
                  },
                  {
                    label: "Favoris",
                    value: user.favorites,
                    icon: Heart,
                  },
                  {
                    label: "Note moyenne",
                    value: "4.8 ★",
                    icon: Star,
                  },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="group flex items-center gap-2.5 rounded-lg bg-neutral-50 p-2.5 transition-colors hover:bg-neutral-100/80 dark:bg-neutral-800/40 dark:hover:bg-neutral-800/70"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-neutral-100 text-neutral-600 transition-transform duration-200 group-hover:scale-110 dark:bg-neutral-800 dark:text-neutral-300">
                      <stat.icon className="h-3.5 w-3.5" />
                    </div>
                    <div>
                      <p className="text-sm text-neutral-400 dark:text-neutral-500">
                        {stat.label}
                      </p>
                      <p className="font text-[11px] text-neutral-900 dark:text-white">
                        {stat.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </BentoCard>

          {/* ───────────── 3. INFO FIELDS CARD (1 col) ─────────── */}
          <BentoCard className="lg:col-span-1" delay={0.2}>
            <div className="p-3">
              <div className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-wider text-neutral-400 uppercase dark:text-neutral-500">
                <User className="h-3.5 w-3.5" />
                Informations
              </div>

              <div className="space-y-2">
                {[
                  { label: "Nom complet", value: user.name, icon: User },
                  { label: "Email", value: user.email, icon: Mail },
                  {
                    label: "Téléphone",
                    value: user.phone || "Non renseigné",
                    icon: Phone,
                  },
                  {
                    label: "Localisation",
                    value: user.location || "Non renseigné",
                    icon: MapPin,
                  },
                ].map((field) => (
                  <div
                    key={field.label}
                    className="flex items-center gap-2.5 rounded-lg border border-neutral-100 bg-neutral-50/50 px-2.5 py-1.5 dark:border-neutral-800 dark:bg-neutral-800/30"
                  >
                    <field.icon className="h-3.5 w-3.5 shrink-0 text-neutral-400 dark:text-neutral-500" />
                    <div className="min-w-0">
                      <p className="text-[9px] font-medium tracking-wider text-neutral-400 uppercase dark:text-neutral-500">
                        {field.label}
                      </p>
                      <p className="truncate text-xs font-medium text-neutral-900 dark:text-white">
                        {field.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </BentoCard>

          {/* ───────────── 4. ACTIVITY TIMELINE (2 cols) ─────────── */}
          <BentoCard className="md:col-span-2 lg:col-span-2" delay={0.25}>
            <div className="p-3">
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2 text-[11px] font-semibold tracking-wider text-neutral-400 uppercase dark:text-neutral-500">
                  <Clock className="h-3.5 w-3.5" />
                  Activité récente
                </div>
                <button className="flex items-center gap-1 text-[11px] font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">
                  Voir tout <ChevronRight className="h-2.5 w-2.5" />
                </button>
              </div>

              <div className="space-y-2">
                {activities.map((activity, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.35 + index * 0.08 }}
                    className="group flex items-center gap-2.5 rounded-lg bg-neutral-50/80 p-2.5 transition-all hover:bg-neutral-100 dark:bg-neutral-800/30 dark:hover:bg-neutral-800/60"
                  >
                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md ${activity.bg} transition-transform duration-200 group-hover:scale-110`}
                    >
                      <activity.icon
                        className={`h-3.5 w-3.5 ${activity.color}`}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-neutral-900 dark:text-white">
                        {activity.action}
                      </p>
                      <p className="text-[11px] text-neutral-500 dark:text-neutral-400">
                        {activity.service}
                      </p>
                    </div>
                    <span className="hidden shrink-0 items-center gap-1.5 rounded-full bg-neutral-100 px-3 py-1 text-[11px] text-neutral-400 sm:flex dark:bg-neutral-800 dark:text-neutral-500">
                      <Clock className="h-2.5 w-2.5" />
                      {activity.date}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </BentoCard>
        </div>
      </div>
    </div>
  )
}
