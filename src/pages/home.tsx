import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { apiEndpoints } from "@/config/api"
import { motion } from "motion/react"
import { Button } from "@/components/ui/button"
import { TextGenerateEffect } from "@/components/ui/text-generate-effect"
import { PanoramaSlider } from "@/components/comons/panorama-slider"
import { PricingCard } from "@/components/comons/pricing"
import { NumberTicker } from "@/components/ui/number-ticker"
import Counter from "@/components/reactbits/Counter"
import { HowItWorks } from "@/components/sections/HowItWorks"
import { Testimonials } from "@/components/sections/Testimonials"
import { PopularServices } from "@/components/sections/PopularServices"
import { SpinRingStats } from "@/components/comons/professional-premium"
import { FAQ } from "@/components/sections/FAQ"
import { CallToAction } from "@/components/sections/CallToAction"

export function Home() {
  const navigate = useNavigate()
  const words = `Maçon, Electricien, Jardinier, Chaufeur, Nounou, et bien plus. Trouvez votre professionnel idéal tout près de chez vous.`
  const [visitCount, setVisitCount] = useState<number>(10000)

  useEffect(() => {
    fetch(apiEndpoints.stats.visits)
      .then((res) => res.json())
      .then((data) => setVisitCount(data.total))
      .catch(() => setVisitCount(10000))
  }, [])

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950">
      <div className="relative flex h-screen w-full items-start justify-start bg-[url('/lading.png')] bg-cover bg-center p-8 sm:p-20 sm:pt-40">
        {/* Overlay pour la lisibilité du texte */}
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative top-1/4 z-10 flex max-w-2xl flex-col items-center sm:top-0">
          <TextGenerateEffect
            words={words}
            className="mb-4 text-center font-roboto text-4xl leading-tight font-bold text-white sm:text-7xl"
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5, ease: "easeOut" }}
          >
            <Button
              className="sm:text-md w-fit border-none bg-blue-500 text-white hover:bg-blue-600"
              onClick={() => navigate("/services")}
            >
              Explorer les services
            </Button>
          </motion.div>
        </div>
      </div>

      <h2 className="-mt-16 text-center text-2xl font-bold text-gray-900 dark:text-white">
        Découvrez les services disponibles
      </h2>
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center justify-center overflow-x-hidden">
        <PanoramaSlider />
      </div>

      {/* Statistics Section */}
      <section className="px-6 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-3 items-center justify-center gap-3 text-center">
            {/* Left: NumberTicker - Inscrits */}
            <div className="flex flex-col items-center">
              <NumberTicker
                value={768}
                className="text-4xl font-bold text-gray-700 dark:text-gray-300"
                delay={0.5}
              />
              <p className="mt-2 text-sm font-medium text-gray-600 dark:text-gray-400">
                Déjà inscrits
              </p>
            </div>

            {/* Center: Counter - Services */}
            <div className="flex flex-col items-center">
              <Counter
                value={200}
                fontSize={40}
                textColor="#4B5563"
                fontWeight="bold"
                horizontalPadding={8}
                className="text-md sm:text-3xl"
              />
              <p className="mt-2 text-sm font-medium text-gray-600 dark:text-gray-400">
                Services
              </p>
            </div>

            {/* Right: NumberTicker - Visiteurs */}
            <div className="flex flex-col items-center">
              <NumberTicker
                value={visitCount}
                className="text-2xl font-bold text-gray-800 sm:text-4xl dark:text-gray-200"
                delay={1}
              />
              <p className="mt-2 text-sm font-medium text-gray-600 dark:text-gray-400">
                Visiteurs
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sections additionnelles */}
      <HowItWorks />
      <PopularServices />
      <SpinRingStats />
      <Testimonials />
      <FAQ />
      <CallToAction />

      {/* Pricing Section */}
      <section className="w-full px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center sm:mb-16">
            <h2 className="mb-4 text-2xl font-bold text-gray-900 sm:text-3xl md:text-4xl dark:text-white">
              Choisissez votre formule
            </h2>
            <p className="text-base text-gray-600 sm:text-lg dark:text-gray-300">
              Des tarifs adaptés à tous vos besoins
            </p>
          </div>
          <div className="mx-auto grid grid-cols-1 gap-6 p-4 sm:w-4xl sm:grid-cols-2 sm:p-0 lg:grid-cols-3">
            <PricingCard
              tier="Basique"
              price="9€/mois"
              priceValue={5900}
              bestFor="Pour les particuliers"
              CTA="Commencer"
              benefits={[
                { text: "Jusqu'à 5 services par mois", checked: true },
                { text: "Support par email", checked: true },
                { text: "Accès aux avis", checked: true },
                { text: "Notifications push", checked: false },
                { text: "Professionnels vérifiés", checked: false },
              ]}
            />

            <PricingCard
              tier="Pro"
              price="29€/mois"
              priceValue={19000}
              bestFor="Pour les professionnels"
              CTA="S'abonner"
              benefits={[
                { text: "Services illimités", checked: true },
                { text: "Support prioritaire 24/7", checked: true },
                { text: "Accès aux avis et notes", checked: true },
                { text: "Notifications push", checked: true },
                { text: "Professionnels vérifiés", checked: true },
              ]}
              className="scale-105 border-primary shadow-lg"
            />

            <PricingCard
              tier="Enterprise"
              price="99€/mois"
              priceValue={65000}
              bestFor="Pour les entreprises"
              CTA="Nous contacter"
              benefits={[
                { text: "Services illimités", checked: true },
                { text: "Support dédié", checked: true },
                { text: "Accès premium aux avis", checked: true },
                { text: "API personnalisée", checked: true },
                { text: "Tableau de bord avancé", checked: true },
              ]}
            />
          </div>
        </div>
      </section>
    </div>
  )
}
