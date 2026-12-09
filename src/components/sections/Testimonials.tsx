import { motion } from "motion/react"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Marie Dubois",
    service: "Electricien",
    rating: 4,
    comment:
      "Excellent service ! L'électricien est arrivé à l'heure et a résolu mon problème rapidement.",
    avatar: "MD",
  },
  {
    name: "Pierre Martin",
    service: "Jardinier",
    rating: 5,
    comment:
      "Très professionnel, mon jardin n'a jamais été aussi beau. Je recommande vivement !",
    avatar: "PM",
  },
  {
    name: "Sophie Lemaire",
    service: "Nounou",
    rating: 5,
    comment:
      "Une nounou formidable avec mes enfants. Fiable et très attentionnée.",
    avatar: "SL",
  },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
          }`}
        />
      ))}
    </div>
  )
}

export function Testimonials() {
  return (
    <section className="px-6 py-16 sm:px-8 sm:py-20 dark:border-foreground">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-gray-900 dark:text-white">
            Ils nous font confiance
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Découvrez les avis de nos clients satisfaits
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="rounded-xl border bg-card p-6 dark:bg-card"
            >
              <div className="mb-4 flex items-center">
                <div className="mr-4 flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card text-card-foreground shadow-sm">
                  <span className="font-semibold text-white">
                    {testimonial.avatar}
                  </span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {testimonial.service}
                  </p>
                </div>
              </div>

              <StarRating rating={testimonial.rating} />

              <p className="mt-4 text-gray-700 italic dark:text-gray-300">
                "{testimonial.comment}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
