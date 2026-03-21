import { motion } from "motion/react"
import { Button } from "@/components/ui/button"
import { TextGenerateEffect } from "@/components/ui/text-generate-effect"
import { PanoramaSlider } from "@/components/comons/panorama-slider"

export function Home() {
  const words = `Maçon, Electricien, Jardinier, Chaufeur, Nounou, et bien plus. Trouvez votre professionnel idéal tout près de chez vous.`

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950">
      <div className="relative flex h-screen w-full items-start justify-start bg-[url(lading.png)] bg-cover bg-center p-8 sm:p-20 sm:pt-40">
        {/* Overlay pour la lisibilité du texte */}
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-10 flex max-w-xl flex-col items-center">
          <TextGenerateEffect
            words={words}
            className="mb-4 text-center font-roboto text-4xl leading-tight font-bold text-white **:text-white sm:text-7xl"
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5, ease: "easeOut" }}
          >
            <Button className="sm:text-md w-fit border-none bg-blue-500 text-white hover:bg-blue-600">
              Explorer les services
            </Button>
          </motion.div>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-2xl flex-col items-center justify-center overflow-x-hidden">
        <PanoramaSlider />
      </div>
    </div>
  )
}
