import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { ProfessionnalCard } from "@/components/comons/ProfessionnalCard"
import type { PropsComons } from "@/components/comons/props-comons"
import Service from "@/components/comons/service-header"
import { apiEndpoints } from "@/config/api"
import { CATEGORIES } from "@/data/data-signup"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const categoryLabels: Record<string, string> = {
  electrician: "électricien",
  plumber: "plombier",
  painter: "peintre",
  gardener: "jardinier jardinage",
  cleaner: "nettoyage ménage",
  driver: "chauffeur transport",
  nanny: "nounou garde enfants",
  other: "autre",
}

const normalizeSearch = (value: string) =>
  value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()

const isRecord = (value: unknown): value is Record<string, unknown> =>
  !!value && typeof value === "object" && !Array.isArray(value)

function getApiError(payload: unknown): string | null {
  if (isRecord(payload) && typeof payload.message === "string") {
    return payload.message
  }
  return null
}

function parseProfessionals(payload: unknown): PropsComons[] {
  if (!Array.isArray(payload)) {
    throw new Error("La réponse de l’API ne contient pas une liste de professionnels.")
  }

  return payload.map((item, index) => {
    if (!isRecord(item)) {
      throw new Error(`Le professionnel numéro ${index + 1} est invalide.`)
    }

    const category = CATEGORIES.find(({ value }) => value === item.category)
    const price =
      typeof item.price === "number"
        ? item.price
        : typeof item.price === "string"
          ? Number(item.price)
          : Number.NaN
    const portfolio = item.portfolio
    const city = item.wilaya
    const neighborhood = item.city

    if (
      typeof item.id !== "number" ||
      typeof item.name !== "string" ||
      !category ||
      !Number.isFinite(price) ||
      (item.gender !== "F" && item.gender !== "M") ||
      typeof city !== "string" ||
      typeof neighborhood !== "string"
    ) {
      throw new Error(
        `Les données du professionnel numéro ${index + 1} sont invalides.`
      )
    }
    if (
      portfolio !== null &&
      portfolio !== undefined &&
      (!Array.isArray(portfolio) ||
        !portfolio.every((image): image is string => typeof image === "string"))
    ) {
      throw new Error(
        `Le portfolio du professionnel numéro ${index + 1} est invalide.`
      )
    }

    return {
      id: item.id,
      name: item.name,
      gender: item.gender,
      description:typeof item.description === "string" ? item.description : undefined,
      photo: typeof item.photo === "string" ? item.photo : undefined,
      price,
      disponibility:typeof item.disponibility === "string"? item.disponibility : undefined,
      neighborhood,
      city,
      wilaya: city,
      rating: typeof item.rating === "string" ? item.rating : undefined,
      telephone:typeof item.telephone === "string" ? item.telephone : undefined,
      email: typeof item.email === "string" ? item.email : undefined,
      category: category.value,
      portfolio: Array.isArray(portfolio) ? portfolio : undefined,
    }
  })
}

const matchesSearch = (
  professional: PropsComons,
  searchTerm: string
) => {
  const terms = normalizeSearch(searchTerm).trim().split(/\s+/).filter(Boolean)
  if (terms.length === 0) return true

  const availability = professional.disponibility ?? ""
  const normalizedAvailability = normalizeSearch(availability)
  const availabilityKeywords = /24\/7|7j\/7|tous les jours/.test(
    normalizedAvailability
  )
    ? "lundi mardi mercredi jeudi vendredi samedi dimanche 24h 24 heures horaires"
    : /lun.?ven|lundi.*vendredi/.test(normalizedAvailability)
      ? "lundi mardi mercredi jeudi vendredi jours ouvrables"
      : ""
  const genderKeywords =
    professional.gender === "F"
      ? "f femme female feminin"
      : professional.gender === "M"
        ? "m homme male masculin"
        : ""
  const price = professional.price
  const searchableText = normalizeSearch(
    [
      professional.category,
      categoryLabels[professional.category ?? ""] ?? "",
      professional.name,
      price?.toString(),
      price?.toLocaleString("fr-FR").replace(/\s/g, " "),
      availability,
      availabilityKeywords,
      genderKeywords,
    ]
      .filter(Boolean)
      .join(" ")
  )

  return terms.every((term) => searchableText.includes(term))
}

export function CategoryPage() {
  const { categoryId } = useParams()
  const [searchTerms, setSearchTerms] = useState<Record<string, string>>({})
  const [professionals, setProfessionals] = useState<PropsComons[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadProfessionals() {
      setLoading(true)
      setError(null)
      setProfessionals([])

      try {
        const response = await fetch(
          apiEndpoints.professionals.byCategory(categoryId ?? ""),
          { signal: controller.signal }
        )
        const responseText = await response.text()
        let payload: unknown
        try {
          payload = JSON.parse(responseText)
        } catch {
          throw new Error(
            `L’API a renvoyé une réponse invalide (HTTP ${response.status}). Vérifiez l’URL et la disponibilité du backend.`
          )
        }

        if (!response.ok) {
          throw new Error(
            getApiError(payload) ??
              `Impossible de charger les professionnels (HTTP ${response.status}).`
          )
        }

        setProfessionals(parseProfessionals(payload))
      } catch (requestError) {
        if (controller.signal.aborted) return
        setError(
          requestError instanceof Error
            ? requestError.message
            : "Une erreur est survenue pendant le chargement des professionnels."
        )
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    void loadProfessionals()
    return () => controller.abort()
  }, [categoryId, retryCount])

  const categoryName =
    CATEGORIES.find(({ value }) => value === categoryId)?.label ??
    (categoryId
      ? categoryId.charAt(0).toUpperCase() + categoryId.slice(1)
      : "Catégorie")
  const locations = [
    ...new Set(
      professionals
        .map((professional) => professional.wilaya)
        .filter((location): location is string => !!location)
    ),
  ]

  return (
    <div className="min-h-screen bg-neutral-50 pb-20 dark:bg-neutral-950">
      {/* Re-use Service layout (CardStack) at the top */}
      <Service />

      <div className="container mx-auto mt-12 flex flex-col items-center px-4">
        <h2 className="mb-8 text-center text-3xl font-bold">
          Tous nos professionnels : {categoryName}
        </h2>
        {loading ? (
          <p role="status" className="py-8 text-center text-muted-foreground">
            Chargement des professionnels...
          </p>
        ) : error ? (
          <div className="flex flex-col items-center gap-3 py-8 text-center">
            <p role="alert" className="text-destructive">
              {error}
            </p>
            <Button
              type="button"
              variant="outline"
              onClick={() => setRetryCount((count) => count + 1)}
            >
              Réessayer
            </Button>
          </div>
        ) : professionals.length === 0 ? (
          <p className="py-8 text-center text-muted-foreground">
            Aucun professionnel n’est inscrit dans cette catégorie pour le moment.
          </p>
        ) : (
          <Tabs defaultValue={locations[0]} className="w-full">
            <TabsList className="flex h-auto w-full flex-wrap">
              {locations.map((location) => (
                <TabsTrigger key={location} value={location}>
                  {location}
                </TabsTrigger>
              ))}
            </TabsList>
            {locations.map((location) => {
              const searchTerm = searchTerms[location] ?? ""
              const locationProfessionals = professionals.filter(
                (professional) =>
                  professional.wilaya === location &&
                  matchesSearch(professional, searchTerm)
              )

              return (
                <TabsContent key={location} value={location}>
                  <div className="mb-4 w-full max-w-lg">
                    <label
                      htmlFor={`professional-search-${location}`}
                      className="sr-only"
                    >
                      Rechercher par catégorie, prix, disponibilité ou sexe
                      dans la ville {location}
                    </label>
                    <Input
                      id={`professional-search-${location}`}
                      type="search"
                      placeholder="Catégorie, prix, jour, horaire ou sexe..."
                      value={searchTerm}
                      onChange={(event) =>
                        setSearchTerms((current) => ({
                          ...current,
                          [location]: event.target.value,
                        }))
                      }
                    />
                  </div>
                  {locationProfessionals.length > 0 ? (
                    <div className="grid w-full grid-cols-1 items-start gap-4 md:grid-cols-4">
                      {locationProfessionals.map((professional) => (
                        <ProfessionnalCard
                          key={professional.id}
                          data={professional}
                        />
                      ))}
                    </div>
                  ) : (
                    <p className="py-8 text-center text-muted-foreground">
                      Aucun professionnel trouvé
                      {searchTerm ? " pour cette recherche" : ""} pour cette
                      catégorie à {location}.
                    </p>
                  )}
                </TabsContent>
              )
            })}
          </Tabs>
        )}
      </div>
    </div>
  )
}
