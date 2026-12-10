import { ProfessionnalCard } from "@/components/comons/ProfessionnalCard"
import { defaultProfessional } from "@/data/default-professional"

export function ProfessionalCardPreview() {
  return (
    <section className="min-h-screen bg-neutral-50 px-4 py-10 dark:bg-neutral-950">
      <div className="mx-auto max-w-sm">
        <h1 className="mb-6 text-center text-2xl font-bold">
          Aperçu de la carte professionnelle
        </h1>
        <ProfessionnalCard data={defaultProfessional} variant="cover" />
      </div>
    </section>
  )
}
