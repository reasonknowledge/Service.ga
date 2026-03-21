import { useParams } from "react-router-dom"
import { ProfessionnalCard } from "@/components/comons/ProfessionnalCard"
import Service from "@/components/comons/service-header"
import { DataProfessionnals } from "@/data/data-professionnal"

export function CategoryPage() {
  const { categoryId } = useParams()

  // Filter the professionals by category
  const filteredProfessionnals = DataProfessionnals.filter(
    (prof) => prof.category === categoryId
  )

  const categoryName = categoryId
    ? categoryId.charAt(0).toUpperCase() + categoryId.slice(1)
    : "Catégorie"

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 pb-20">
      {/* Re-use Service layout (CardStack) at the top */}
      <Service />

      <div className="container mx-auto mt-12 px-4 flex flex-col items-center">
        <h2 className="text-3xl font-bold mb-8 text-center">
          Tous nos professionnels : {categoryName}
        </h2>

        {filteredProfessionnals.length > 0 ? (
          <div className="w-full grid grid-cols-1 md:grid-cols-4 gap-4 items-start">
            {filteredProfessionnals.map((prof, idx) => (
              <ProfessionnalCard key={idx} data={prof} />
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
