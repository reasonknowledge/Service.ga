import { ChevronRight, Heart } from "lucide-react"
import { motion } from "motion/react"
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { apiEndpoints } from "@/config/api"
import type { FavoriteClient, FavoriteProfessional } from "@/data/data-account"

interface FavoritesProps {
  favorites: FavoriteClient[]
  favoriteType: "clients" | "professionals"
  favoritesLoading?: boolean
  favoritesError?: string | null
  onBack: () => void
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function parseFavoriteProfessionals(
  payload: unknown
): FavoriteProfessional[] {
  if (!Array.isArray(payload)) {
    throw new Error("La liste des favoris reçue du serveur est invalide.")
  }

  return payload.map((favorite) => {
    if (
      !isRecord(favorite) ||
      typeof favorite.id !== "number" ||
      typeof favorite.name !== "string" ||
      typeof favorite.category !== "string" ||
      typeof favorite.location !== "string"
    ) {
      throw new Error("Un professionnel favori reçu du serveur est invalide.")
    }

    return {
      id: favorite.id,
      name: favorite.name,
      category: favorite.category,
      location: favorite.location,
      photo: typeof favorite.photo === "string" ? favorite.photo : undefined,
    }
  })
}

export function Favorites({
  favorites,
  favoriteType,
  favoritesLoading = false,
  favoritesError = null,
  onBack,
}: FavoritesProps) {
  const showingClients = favoriteType === "clients"
  const [savedProfessionals, setSavedProfessionals] = useState<
    FavoriteProfessional[]
  >([])
  const [isLoadingProfessionals, setIsLoadingProfessionals] =
    useState(!showingClients)
  const [professionalsLoadError, setProfessionalsLoadError] = useState<
    string | null
  >(null)

  useEffect(() => {
    if (showingClients) return

    const controller = new AbortController()
    const loadFavorites = async () => {
      setIsLoadingProfessionals(true)
      setProfessionalsLoadError(null)
      try {
        const response = await fetch(apiEndpoints.auth.clientFavorites, {
          credentials: "include",
          signal: controller.signal,
        })
        const responseText = await response.text()
        let payload: unknown
        try {
          payload = JSON.parse(responseText)
        } catch {
          throw new Error(
            `L’API a renvoyé une réponse invalide (HTTP ${response.status}).`
          )
        }

        if (!response.ok) {
          throw new Error(
            isRecord(payload) && typeof payload.message === "string"
              ? payload.message
              : `Impossible de charger les favoris (HTTP ${response.status}).`
          )
        }

        setSavedProfessionals(parseFavoriteProfessionals(payload))
      } catch (error) {
        if (controller.signal.aborted) return
        setProfessionalsLoadError(
          error instanceof Error
            ? error.message
            : "Impossible de charger les favoris."
        )
      } finally {
        if (!controller.signal.aborted) setIsLoadingProfessionals(false)
      }
    }

    void loadFavorites()
    return () => controller.abort()
  }, [showingClients])

  const displayedFavorites = showingClients ? favorites : savedProfessionals
  const isLoading = showingClients
    ? favoritesLoading
    : isLoadingProfessionals
  const loadError = showingClients
    ? favoritesError
    : professionalsLoadError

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
        {isLoading && (
          <p
            role="status"
            className="px-5 py-8 text-center text-sm text-neutral-500"
          >
            Chargement des favoris...
          </p>
        )}
        {loadError && (
          <p
            role="alert"
            className="px-5 py-8 text-center text-sm text-destructive"
          >
            {loadError}
          </p>
        )}
        {!isLoading &&
          !loadError &&
          displayedFavorites.length === 0 && (
            <p className="px-5 py-8 text-center text-sm text-neutral-500">
              {showingClients
                ? "Aucun client ne vous a encore ajouté à ses favoris."
                : "Vous n’avez pas encore ajouté de professionnel à vos favoris."}
            </p>
          )}
        {displayedFavorites.map((favorite) => {
          const isClient = "email" in favorite
          const description = isClient
            ? favorite.email
            : [favorite.category, favorite.location]
                .filter(Boolean)
                .join(" · ")
          const favoriteRow = (
            <>
              <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-neutral-100 text-neutral-600 dark:bg-neutral-700 dark:text-neutral-300">
                {!isClient && favorite.photo ? (
                  <img
                    src={favorite.photo}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Heart className="h-5 w-5 fill-current" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-neutral-700 dark:text-neutral-300">
                  {favorite.name}
                </p>
                <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                  {description}
                </p>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-neutral-500 dark:text-neutral-400" />
            </>
          )
          const key =
            "email" in favorite
              ? favorite.email
              : (favorite.id ?? favorite.name)

          return !isClient && favorite.id ? (
            <Link
              key={key}
              to={`/professional/${favorite.id}`}
              className="flex w-full items-center gap-4 bg-neutral-50 px-5 py-5 text-left transition-colors hover:bg-neutral-100 sm:px-7 dark:bg-neutral-800/50 dark:hover:bg-neutral-800"
            >
              {favoriteRow}
            </Link>
          ) : (
            <div
              key={key}
              className="flex w-full items-center gap-4 bg-neutral-50 px-5 py-5 text-left sm:px-7 dark:bg-neutral-800/50"
            >
              {favoriteRow}
            </div>
          )
        })}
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
