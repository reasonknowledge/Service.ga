import {
  useId,
  useEffect,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from "react"
import { Link, useNavigate } from "react-router-dom"
import { apiEndpoints } from "@/config/api"
import { ImagesSlider } from "@/components/ui/images-slider"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Heart, Mail, MapPin, Phone } from "lucide-react"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionPanel,
} from "@/components/ui/accordion"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import type { PropsComons } from "@/components/comons/props-comons"

// Fonction pour abréger les jours
function abbreviateDays(disponibility: string | undefined): string {
  if (!disponibility) return ""

  // Cas spéciaux
  const lower = disponibility.toLowerCase()
  if (
    lower.includes("7j/7") ||
    lower.includes("7 jours") ||
    lower.includes("tous les jours")
  ) {
    return "Lun-Dim"
  }

  const dayMap: Record<string, string> = {
    Lundi: "Lun",
    Mardi: "Mar",
    Mercredi: "Mer",
    Jeudi: "Jeu",
    Vendredi: "Ven",
    Samedi: "Sam",
    Dimanche: "Dim",
  }

  let result = disponibility
  Object.entries(dayMap).forEach(([full, abbrev]) => {
    result = result.replace(new RegExp(full, "g"), abbrev)
  })

  return result
}

// Récupérer le token JWT depuis localStorage
const getToken = (): string | null => {
  return localStorage.getItem("token")
}

// Récupérer l'ID utilisateur (à remplacer par votre système d'auth)
const getCurrentUserId = (): number | null => {
  // Exemple: récupérer depuis localStorage ou context
  const user = localStorage.getItem("user")
  if (user) {
    const parsed = JSON.parse(user)
    return parsed.id || null
  }
  return null
}

export function ProfessionnalCard({
  data,
  variant = "default",
}: {
  data: PropsComons
  variant?: "default" | "cover"
}) {
  const cardId = useId()
  const navigate = useNavigate()
  const [isLiked, setIsLiked] = useState(false)
  const [likeCount, setLikeCount] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const profilePath = `/professional/${data.id ?? "default"}`

  const handleCardClick = (event: MouseEvent<HTMLDivElement>) => {
    const target = event.target
    if (
      target instanceof Element &&
      target.closest("a, button, [role='button']")
    ) {
      return
    }

    navigate(profilePath, { state: { professional: data } })
  }

  const handleCardKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" && event.target === event.currentTarget) {
      navigate(profilePath, { state: { professional: data } })
    }
  }

  // Fetch le statut de like au montage
  useEffect(() => {
    if (!data.id) return

    const fetchLikeStatus = async () => {
      try {
        const userId = getCurrentUserId()
        const url = apiEndpoints.professionals.likes(
          data.id as number,
          userId?.toString() || null
        )
        const response = await fetch(url)
        if (response.ok) {
          const data = await response.json()
          setIsLiked(data.isLikedByUser)
          setLikeCount(data.totalLikes)
        }
      } catch (err) {
        console.error("Erreur lors du chargement des likes:", err)
      }
    }

    fetchLikeStatus()
  }, [data.id])

  const toggleLike = async () => {
    if (!data.id || isLoading) return

    const token = getToken()
    if (!token) {
      alert("Veuillez vous connecter pour liker")
      return
    }

    setIsLoading(true)
    try {
      const url = apiEndpoints.professionals.like(data.id)

      if (isLiked) {
        // Unlike (DELETE)
        const response = await fetch(url, {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        })
        if (response.ok) {
          const result = await response.json()
          setIsLiked(false)
          setLikeCount(result.totalLikes)
        } else if (response.status === 401) {
          alert("Session expirée. Veuillez vous reconnecter.")
        }
      } else {
        // Like (POST)
        const response = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        })
        if (response.ok) {
          const result = await response.json()
          setIsLiked(true)
          setLikeCount(result.totalLikes)
        } else if (response.status === 401) {
          alert("Session expirée. Veuillez vous reconnecter.")
        }
      }
    } catch (err) {
      console.error("Erreur lors du like:", err)
    } finally {
      setIsLoading(false)
    }
  }

  if (variant === "cover") {
    return (
      <div
        className="relative isolate w-full cursor-pointer overflow-hidden rounded-xl bg-neutral-900 bg-cover bg-center"
        style={{
          backgroundImage: data.photo ? `url("${data.photo}")` : undefined,
        }}
        role="link"
        tabIndex={0}
        aria-label={`Voir le profil de ${data.name}`}
        onClick={handleCardClick}
        onKeyDown={handleCardKeyDown}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10">
          <Accordion>
            <AccordionItem value={`profil-${cardId}`}>
              <div className="relative flex min-h-36 gap-3 p-3">
                <div className="relative z-10 shrink-0">
                  <Avatar className="h-11 w-11">
                    <AvatarImage src={data.photo} alt={data.name} />
                    <AvatarFallback>{data.name?.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <button
                    type="button"
                    onClick={toggleLike}
                    disabled={isLoading}
                    aria-label={
                      isLiked ? "Retirer des favoris" : "Ajouter aux favoris"
                    }
                    className={`absolute right-0 bottom-0 flex h-5 w-5 translate-x-1/4 translate-y-1/4 items-center justify-center rounded-full transition-all active:scale-90 ${
                      isLiked
                        ? "bg-red-500 text-white"
                        : "border bg-white text-gray-400 shadow-sm"
                    } ${isLoading ? "opacity-50" : ""}`}
                  >
                    <Heart size={10} className={isLiked ? "fill-current" : ""} />
                  </button>
                  {likeCount > 0 && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 text-[8px] font-medium text-white">
                      {likeCount}
                    </span>
                  )}
                </div>

                <div className="relative z-10 flex w-full min-w-0 flex-col gap-1 text-white">
                  <div className="flex items-center justify-between gap-1">
                    <p className="truncate text-sm font-semibold">
                      {data.name}
                    </p>
                    <p className="text-xs font-medium whitespace-nowrap text-white">
                      {data.price} FCFA
                    </p>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-white/90">
                    <span className="capitalize">{data.category}</span>
                    <span className="flex items-center text-[10px]">
                      ⭐ {data.rating}
                    </span>
                  </div>
                </div>
              </div>

              <AccordionPanel className="px-3 pb-3">
                <div className="mt-2 text-xs text-white/90">
                  <div className="flex flex-col gap-2 text-white/90">
                    {data.telephone && (
                      <a
                        href={`tel:${data.telephone}`}
                        className="flex items-center gap-2 hover:text-foreground"
                      >
                        <Phone size={13} />
                        <span>{data.telephone}</span>
                      </a>
                    )}
                    {data.email && (
                      <a
                        href={`mailto:${data.email}`}
                        className="flex items-center gap-2 hover:text-foreground"
                      >
                        <Mail size={13} />
                        <span>{data.email}</span>
                      </a>
                    )}
                  </div>

                  {data.portfolio && data.portfolio.length > 0 && (
                    <div className="mt-4 flex flex-col gap-2">
                      <p className="font-medium text-white/90">
                        Réalisations :
                      </p>
                      <ImagesSlider
                        images={data.portfolio}
                        className="h-40 w-full rounded-lg"
                        overlay={false}
                      >
                        <div />
                      </ImagesSlider>
                    </div>
                  )}

                  {data.description && (
                    <p className="mt-4">{data.description}</p>
                  )}
                </div>
              </AccordionPanel>

              <div className="flex items-center justify-between gap-3 p-3">
                <div className="min-w-0 space-y-1 text-[10px] text-white/90">
                  <p className="flex items-center gap-1">
                    <MapPin size={11} className="shrink-0" />
                    <span className="truncate">
                      {[data.neighborhood, data.city]
                        .filter(Boolean)
                        .join(", ")}
                    </span>
                  </p>
                  <p>{abbreviateDays(data.disponibility)}</p>
                </div>
                <div className="flex shrink-0 gap-1">
                  <Tooltip>
                    <TooltipTrigger
                      render={
                        <a
                          href={`tel:${data.telephone}`}
                          aria-label={`Appeler ${data.telephone ?? ""}`}
                          className="flex h-6 w-8 items-center justify-center rounded-md border bg-black text-white hover:bg-black/80"
                        />
                      }
                    >
                      <Phone size={12} />
                    </TooltipTrigger>
                    <TooltipContent>
                      {data.telephone || "Numéro indisponible"}
                    </TooltipContent>
                  </Tooltip>
                  <AccordionTrigger className="flex h-6 w-15 cursor-pointer items-center justify-center rounded-md border bg-black px-1 py-1 text-[10px] text-white hover:bg-black/80 [&>svg]:hidden">
                    aperçu
                  </AccordionTrigger>
                  <Link
                    to={profilePath}
                    state={{ professional: data }}
                    className="flex h-6 w-15 items-center justify-center rounded-md border bg-black px-1 py-1 text-[10px] text-white hover:bg-black/80"
                  >
                    profil
                  </Link>
                </div>
              </div>
            </AccordionItem>
          </Accordion>
          <Link
            to={profilePath}
            state={{ professional: data }}
            className="m-3 flex h-9 items-center justify-center rounded-md bg-black px-3 text-sm font-medium text-white hover:bg-black/80"
          >
            Voir le profil
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div
      className="w-full cursor-pointer rounded-xl bg-card"
      role="link"
      tabIndex={0}
      aria-label={`Voir le profil de ${data.name}`}
      onClick={handleCardClick}
      onKeyDown={handleCardKeyDown}
    >
      <Accordion>
        <AccordionItem value={`profil-${cardId}`}>
          {/* header de la card */}
          <div className="flex gap-3 p-3">
            <div className="relative z-10 shrink-0">
              <Avatar className="h-11 w-11">
                <AvatarImage src={data.photo} alt={data.name} />
                <AvatarFallback>{data.name?.charAt(0)}</AvatarFallback>
              </Avatar>
              <button
                onClick={toggleLike}
                disabled={isLoading}
                className={`absolute bottom-5 right-0 flex h-5 w-5 translate-x-1/4 -translate-y-1/4 items-center justify-center rounded-full transition-all active:scale-90 ${
                  isLiked ? "bg-red-500 text-white" : "border bg-white text-gray-400 shadow-sm"
                } ${isLoading ? "opacity-50" : ""}`}
              >
                <Heart size={10} className={isLiked ? "fill-current" : ""} />
              </button>
              {likeCount > 0 && (
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 text-[8px] font-medium text-gray-500">
                  {likeCount}
                </span>
              )}
            </div>

            <div className="flex w-full min-w-0 flex-col gap-1">
              {/* ligne 1 — nom + prix */}
              <div className="flex items-center justify-between gap-1">
                <p className="truncate text-sm font-semibold">{data.name}</p>
                <p className="text-xs font-medium whitespace-nowrap text-muted-foreground">
                  {data.price} FCFA
                </p>
              </div>

              {/* ligne 2 — métier · localisation */}
              <div className="flex w-full items-center justify-between text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <span className="capitalize">{data.category}</span>
                  <span className="flex items-center text-[10px]">
                    ⭐ {data.rating}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin size={11} className="shrink-0" />
                  <span>{data.city}</span>
                </div>
              </div>

              {/* ligne 3 — dispo + quartier + boutons */}
              <div className="mt-1 flex items-center justify-between gap-1">
                <div className="flex min-w-0 items-center gap-2">
                  <p className="text-[10px] whitespace-nowrap text-muted-foreground">
                    {abbreviateDays(data.disponibility)}
                  </p>
                  {data.neighborhood && (
                    <span className="max-w-25 truncate text-[10px] text-muted-foreground">
                      · {data.neighborhood}
                    </span>
                  )}
                </div>
                <div className="flex gap-1">
                  <Tooltip>
                    <TooltipTrigger
                      render={
                        <a
                          href={`tel:${data.telephone}`}
                          aria-label={`Appeler ${data.telephone ?? ""}`}
                          className="flex h-6 w-8 items-center justify-center rounded-md border bg-black text-white hover:bg-black/80"
                        />
                      }
                    >
                      <Phone size={12} />
                    </TooltipTrigger>
                    <TooltipContent>
                      {data.telephone || "Numéro indisponible"}
                    </TooltipContent>
                  </Tooltip>
                  <AccordionTrigger className="flex h-6 w-15 cursor-pointer items-center justify-center rounded-md border bg-black px-1 py-1 text-[10px] text-white hover:bg-black/80 [&>svg]:hidden">
                    aperçu
                  </AccordionTrigger>
                  <Link
                    to={profilePath}
                    state={{ professional: data }}
                    className="flex h-6 w-15 items-center justify-center rounded-md border bg-black px-1 py-1 text-[10px] text-white hover:bg-black/80"
                  >
                    profil
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <AccordionPanel className="px-3 pb-3">
            <div className="mt-2 border-t border-t-gray-400 pt-2 text-xs text-foreground">
              <p>{data.description}</p>

              <hr className="my-3 h-px border-0 bg-gray-400" />
              <div className="flex flex-col gap-2 text-muted-foreground">
                {data.telephone && (
                  <a
                    href={`tel:${data.telephone}`}
                    className="flex items-center gap-2 hover:text-foreground"
                  >
                    <Phone size={13} />
                    <span>{data.telephone}</span>
                  </a>
                )}
                {data.email && (
                  <a
                    href={`mailto:${data.email}`}
                    className="flex items-center gap-2 hover:text-foreground"
                  >
                    <Mail size={13} />
                    <span>{data.email}</span>
                  </a>
                )}
              </div>

              {data.portfolio && data.portfolio.length > 0 && (
                <div className="mt-4 flex flex-col gap-2">
                  <p className="font-medium text-muted-foreground">
                    Réalisations :
                  </p>
                  <ImagesSlider
                    images={data.portfolio}
                    className="h-40 w-full rounded-lg"
                    overlay={false}
                  >
                    <div />
                  </ImagesSlider>
                </div>
              )}
            </div>
          </AccordionPanel>
        </AccordionItem>
      </Accordion>
    </div>
  )
}
