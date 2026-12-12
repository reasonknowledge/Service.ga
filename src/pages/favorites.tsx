import { ChevronRight, Heart } from "lucide-react"
import { motion } from "motion/react"
import type { FavoriteClient, FavoriteProfessional } from "@/data/data-account"

interface FavoritesProps {
  favorites: (FavoriteClient | FavoriteProfessional)[]
  favoriteType: "clients" | "professionals"
  onBack: () => void
}

export function Favorites({
  favorites,
  favoriteType,
  onBack,
}: FavoritesProps) {
  const showingClients = favoriteType === "clients"

  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="overflow-hidden rounded-3xl border border-neutral-200/80 bg-white shadow-[0_12px_40px_rgba(15,23,42,0.04)] dark:border-neutral-800 dark:bg-neutral-900"
    >
      <div className="border-b border-neutral-100 px-5 py-5 sm:px-7 dark:border-neutral-800">
        <h2 className="text-xl font-bold text-neutral-950 dark:text-white">
          {showingClients ? "Clients qui ont aimé votre profil" : "Mes favoris"}
        </h2>
        <p className="mt-1 text-sm text-neutral-500">
          {showingClients
            ? "Nom et e-mail des clients qui ont ajouté votre profil à leurs favoris"
            : "Retrouvez les professionnels enregistrés"}
        </p>
      </div>

      <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
        {favorites.map((favorite) => (
          <button
            key={favorite.name}
            type="button"
            className="flex w-full items-center gap-4 px-5 py-5 text-left transition-colors hover:bg-neutral-50 sm:px-7 dark:hover:bg-neutral-800/40"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 dark:bg-rose-950/40 dark:text-rose-300">
              <Heart className="h-5 w-5 fill-current" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-neutral-950 dark:text-white">
                {favorite.name}
              </p>
              <p className="mt-1 text-xs text-neutral-500">
                {"email" in favorite
                  ? favorite.email
                  : `${favorite.category} · ${favorite.location}`}
              </p>
            </div>
            <ChevronRight className="h-4 w-4 shrink-0 text-neutral-300" />
          </button>
        ))}
      </div>

      <div className="border-t border-neutral-100 p-5 sm:px-7 dark:border-neutral-800">
        <button
          type="button"
          onClick={onBack}
          className="rounded-xl border border-neutral-200 px-4 py-2.5 text-sm font-semibold text-neutral-700 transition-colors hover:bg-neutral-50 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800"
        >
          Retour à la vue d’ensemble
        </button>
      </div>
    </motion.section>
  )
}

export default Favorites
