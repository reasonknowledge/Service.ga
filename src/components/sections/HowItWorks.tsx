import { motion } from "motion/react"
import { Search, Calendar, Star } from "lucide-react"

const steps = [
  {
    icon: Search,
    title: "Recherchez",
    description: "Trouvez le professionnel parfait près de chez vous",
  },
  {
    icon: Calendar,
    title: "Réservez",
    description: "Choisissez votre créneau et confirmez en quelques clics",
  },
  {
    icon: Star,
    title: "Évaluez",
    description: "Partagez votre expérience pour aider la communauté",
  },
]

export function HowItWorks() {
  return (
    <section className="px-6 py-16 sm:px-8 sm:py-20 dark:border-foreground">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-gray-900 dark:text-white">
            Comment ça marche ?
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Trois étapes simples pour trouver votre professionnel
          </p>
        </div>

        <div className="mx-auto grid w-2/3 grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-border bg-card text-card-foreground shadow-sm">
                <step.icon className="h-5 w-5 text-white" />
              </div>
              <h3 className="mb-3 text-xl font-semibold text-gray-900 dark:text-white">
                {step.title}
              </h3>
              <p className="mx-autotext-gray-600 dark:text-gray-300">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
