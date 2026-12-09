import { useParams } from "react-router-dom"
import { ProfessionnalCard } from "@/components/comons/ProfessionnalCard"
import Service from "@/components/comons/service-header"
import { DataProfessionnals } from "@/data/data-professionnal"

export function CategoryPage() {
  const { categoryId } = useParams()
  const professionals = DataProfessionnals.map((professional, index) => ({
    ...professional,
    id: index + 1,
  })).filter((professional) => professional.category === categoryId)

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

        {professionals.length > 0 ? (
          <div className="grid w-full grid-cols-1 items-start gap-4 md:grid-cols-4">
            {professionals.map((prof) => (
              <ProfessionnalCard key={prof.id} data={prof} />
            ))}
          </div>
        ) : (
          <p className="text-center text-muted-foreground">
            Aucun professionnel trouvé pour cette catégorie.
          </p>
        )}
      </div>
    </div>
  )
}
