import { motion } from "motion/react"
import {
  Hammer,
  Zap,
  TreePine,
  Car,
  Baby,
  Wrench,
  Home,
  Heart,
  PaintBucket,
} from "lucide-react"

const services = [
  {
    icon: Hammer,
    name: "Maçonnerie",
    description: "Construction et rénovation",
  },
  {
    icon: Zap,
    name: "Électricité",
    description: "Installation et dépannage",
  },
  {
    icon: TreePine,
    name: "Jardinage",
    description: "Entretien et aménagement",
  },
  {
    icon: Car,
    name: "Transport",
    description: "Chauffeur et livraison",
  },
  {
    icon: Baby,
    name: "Garde d'enfants",
    description: "Nounou et baby-sitting",
  },
  {
    icon: Wrench,
    name: "Plomberie",
    description: "Réparations et installation",
  },
  {
    icon: Home,
    name: "Ménage",
    description: "Nettoyage et entretien",
  },
  {
    icon: Heart,
    name: "Santé",
    description: "Soins et accompagnement",
  },
  {
    icon: PaintBucket,
    name: "Peinture",
    description: "Décoration et rénovation",
  },
]

export function PopularServices() {
  return (
    <section className=" px-6 py-16 sm:px-8 sm:py-20 dark:border-foreground">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-gray-900 dark:text-white">
            Services populaires
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Découvrez nos catégories de services les plus demandées
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="group cursor-pointer rounded-xl border bg-card p-6 transition-shadow hover:shadow dark:bg-card"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 transition-colors group-hover:bg-blue-200 dark:bg-blue-900 dark:group-hover:bg-blue-800">
                <service.icon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
                {service.name}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
