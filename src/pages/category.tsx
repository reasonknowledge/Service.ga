import { useState } from "react"
import { useParams } from "react-router-dom"
import { ProfessionnalCard } from "@/components/comons/ProfessionnalCard"
import Service from "@/components/comons/service-header"
import { DataProfessionnals } from "@/data/data-professionnal"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const provinces = [
  "Estuaire",
  "Haut-Ogooué",
  "Moyen-Ogooué",
  "Ngounié",
  "Nyanga",
  "Ogooué-Ivindo",
  "Ogooué-Lolo",
  "Ogooué-Maritime",
  "Woleu-Ntem",
]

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

const matchesSearch = (
  professional: (typeof DataProfessionnals)[number],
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
  const professionals = DataProfessionnals.map((professional, index) => ({
    ...professional,
    id: index + 1,
  })).filter((professional) => professional.category === categoryId)

  const categoryName = categoryId
    ? categoryId.charAt(0).toUpperCase() + categoryId.slice(1) : "Catégorie"

  return (
    <div className="min-h-screen bg-neutral-50 pb-20 dark:bg-neutral-950">
      {/* Re-use Service layout (CardStack) at the top */}
      <Service />

      <div className="container mx-auto mt-12 flex flex-col items-center px-4">
        <h2 className="mb-8 text-center text-3xl font-bold">
          Tous nos professionnels : {categoryName}
        </h2>
        <Tabs defaultValue={provinces[0]} className="w-full">
          <TabsList className="grid w-full grid-cols-3 sm:grid-cols-5 lg:grid-cols-9">
            {provinces.map((province) => (
              <TabsTrigger key={province} value={province}>
                {province}
              </TabsTrigger>
            ))}
          </TabsList>
          {provinces.map((province) => {
            const searchTerm = searchTerms[province] ?? ""
            const provinceProfessionals = professionals.filter(
              (professional) =>
                professional.wilaya === province &&
                matchesSearch(professional, searchTerm)
            )

            return (
              <TabsContent key={province} value={province}>
                <div className="mb-4 w-full max-w-lg">
                  <label
                    htmlFor={`professional-search-${province}`}
                    className="sr-only"
                  >
                    Rechercher par catégorie, prix, disponibilité ou sexe dans
                    la province {province}
                  </label>
                  <Input
                    id={`professional-search-${province}`}
                    type="search"
                    placeholder="Catégorie, prix, jour, horaire ou sexe..."
                    value={searchTerm}
                    onChange={(event) =>
                      setSearchTerms((current) => ({
                        ...current,
                        [province]: event.target.value,
                      }))
                    }
                  />
                </div>
                {provinceProfessionals.length > 0 ? (
                  <div className="grid w-full grid-cols-1 items-start gap-4 md:grid-cols-4">
                    {provinceProfessionals.map((professional) => (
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
                    catégorie dans la province {province}.
                  </p>
                )}
              </TabsContent>
            )
          })}
        </Tabs>
      </div>
    </div>
  )
}
