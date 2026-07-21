import { useParams } from "react-router-dom"
import { useEffect, useState } from "react"
import { apiEndpoints } from "@/config/api"
import { ProfessionnalCard } from "@/components/comons/ProfessionnalCard"
import Service from "@/components/comons/service-header"
import { DataProfessionnals } from "@/data/data-professionnal"

interface Professional {
  id: number
  name: string
  email: string
  gender: "F" | "M"
  description: string
  photo: string
  price: number
  disponibility: string
  telephone: string
  city: string
  wilaya: string
  category:
    | "electrician"
    | "plumber"
    | "painter"
    | "gardener"
    | "cleaner"
    | "driver"
    | "nanny"
    | "other"
  rating?: string
}

export function CategoryPage() {
  const { categoryId } = useParams()
  const [professionals, setProfessionals] = useState<Professional[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [useMockData, setUseMockData] = useState(false)

  useEffect(() => {
    if (!categoryId) return

    const fetchProfessionals = async () => {
      try {
        setLoading(true)
        const response = await fetch(
          apiEndpoints.professionals.byCategory(categoryId),
          {
            signal: AbortSignal.timeout(5000), // Timeout après 5s
          }
        )
        if (!response.ok) {
          throw new Error(`Erreur HTTP: ${response.status}`)
        }
        const data = await response.json()
        setProfessionals(data)
      } catch (err) {
        console.error("Erreur API, fallback sur données mockées:", err)
        setError("Serveur indisponible - Mode démonstration activé")
        // Fallback sur données mockées
        const mockData = DataProfessionnals.filter(
          (prof) => prof.category === categoryId
        ).map((prof, index) => ({
          ...prof,
          id: index + 1, // Ajoute un ID fictif
        })) as Professional[]
        setProfessionals(mockData)
        setUseMockData(true)
      } finally {
        setLoading(false)
      }
    }

    fetchProfessionals()
  }, [categoryId])

  const categoryName = categoryId
    ? categoryId.charAt(0).toUpperCase() + categoryId.slice(1)
    : "Catégorie"

  return (
    <div className="min-h-screen bg-neutral-50 pb-20 dark:bg-neutral-950">
      {/* Re-use Service layout (CardStack) at the top */}
      <Service />

      <div className="container mx-auto mt-12 flex flex-col items-center px-4">
        <h2 className="mb-8 text-center text-3xl font-bold">
          Tous nos professionnels : {categoryName}
        </h2>

        {useMockData && (
          <div className="mb-4 rounded-md bg-yellow-100 px-4 py-2 text-sm text-yellow-800">
            ⚠️ {error} (données de démonstration)
          </div>
        )}

        {loading && (
          <p className="text-center text-muted-foreground">Chargement...</p>
        )}

        {error && <p className="text-center text-red-500">{error}</p>}

        {!loading && !error && professionals.length > 0 ? (
          <div className="grid w-full grid-cols-1 items-start gap-4 md:grid-cols-4">
            {professionals.map((prof) => (
              <ProfessionnalCard key={prof.id} data={prof} />
            ))}
          </div>
        ) : (
          !loading &&
          !error && (
            <p className="text-center text-muted-foreground">
              Aucun professionnel trouvé pour cette catégorie.
            </p>
          )
        )}
      </div>
    </div>
  )
}
