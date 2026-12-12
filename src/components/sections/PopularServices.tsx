import JournalSpreadCarousel, {
  type JournalSpread,
} from "@/components/comons/services-popular"
import { services } from "@/data/data-services"

const serviceLabels: Record<string, string> = {
  electrician: "Électricité",
  plumber: "Plomberie",
  pinter: "Peinture",
  dresser: "Coiffure",
  "maçon": "Maçonnerie",
  driver: "Transport",
  profesor: "Cours particuliers",
  cleaner: "Désherbage",
}

const serviceSpreads: JournalSpread[] = [
  {
    id: "nanny",
    label: "Nounou",
    image: "/babysitting.jpg",
    alt: "Babysitting et garde d'enfants",
  },
  ...services.map((service) => ({
    id: service.id,
    label: serviceLabels[service.id] ?? service.title,
    image: service.img,
    alt: service.title,
  })),
]

export function PopularServices() {
  return (
    <section className="px-6 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <h2 className="mb-4 text-4xl font-bold text-gray-900 dark:text-white">
            Services populaires
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Découvrez nos catégories de services les plus demandées
          </p>
          <ul
            aria-label="Catégories de services"
            className="mt-5 flex flex-wrap justify-center gap-2"
          >
            {serviceSpreads.map((spread, index) => (
              <li
                key={spread.id ?? index}
                className="rounded-full border border-neutral-200 bg-white/80 px-3 py-1 text-sm font-medium text-neutral-700 dark:border-neutral-700 dark:bg-neutral-900/80 dark:text-neutral-200"
              >
                {spread.label}
              </li>
            ))}
          </ul>
        </div>
        <JournalSpreadCarousel
          spreads={serviceSpreads}
          title="Services populaires"
          height="min(72svh, 680px)"
          autoPlay={3500}
        />
      </div>
    </section>
  )
}
