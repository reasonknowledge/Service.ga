import { useState } from "react"
import { motion } from "motion/react"
import { ChevronDown, ChevronUp } from "lucide-react"

const faqs = [
  {
    question: "Comment fonctionne la plateforme ?",
    answer:
      "Notre plateforme vous permet de trouver des professionnels qualifiés près de chez vous. Il suffit de rechercher un service, de comparer les profils et de réserver en ligne.",
  },
  {
    question: "Les professionnels sont-ils vérifiés ?",
    answer:
      "Oui, tous nos professionnels passent par un processus de vérification rigoureux incluant la vérification des compétences, des références et des assurances.",
  },
  {
    question: "Quels sont les modes de paiement acceptés ?",
    answer:
      "Nous acceptons les cartes bancaires, PayPal, les virements bancaires et certains professionnels acceptent également les paiements en espèces.",
  },
  {
    question: "Puis-je annuler ma réservation ?",
    answer:
      "Oui, vous pouvez annuler votre réservation jusqu'à 24h avant la prestation prévue pour un remboursement complet. Passé ce délai, des conditions s'appliquent.",
  },
  {
    question: "Comment les prix sont-ils fixés ?",
    answer:
      "Les prix sont fixés par les professionnels eux-mêmes en fonction de leur expérience et de la complexité de la prestation. Vous pouvez comparer les tarifs avant de réserver.",
  },
  {
    question: "Y a-t-il une garantie de satisfaction ?",
    answer:
      "Oui, nous offrons une garantie de satisfaction. Si vous n'êtes pas satisfait du service, nous vous aiderons à trouver une solution ou à organiser un remboursement.",
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="px-6 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-4xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-gray-900 dark:text-white">
            Questions fréquentes
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Tout ce que vous devez savoir sur notre service
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="overflow-hidden rounded-xl border bg-card dark:bg-card"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="flex w-full items-center justify-between px-5 py-3 text-left transition-colors hover:bg-gray-100 dark:hover:bg-black"
              >
                <h3 className="text-base font-semibold text-gray-900 sm:text-lg dark:text-white">
                  {faq.question}
                </h3>
                {openIndex === index ? (
                  <ChevronUp className="h-5 w-5 text-gray-500" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-gray-500" />
                )}
              </button>

              {openIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="px-6 pb-4"
                >
                  <p className="text-sm text-gray-600 sm:text-base dark:text-gray-300">
                    {faq.answer}
                  </p>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
