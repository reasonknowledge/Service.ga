import { motion } from "motion/react"
import { Button } from "@/components/ui/button"
import Noise from "@/components/reactbits/Noise"
import { ArrowRight, Users, Shield, Clock } from "lucide-react"

export function CallToAction() {
  return (
    <section className="px-6 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-2xl bg-white p-12 text-center text-gray-900 shadow-lg dark:bg-card dark:text-white"
        >
          {/* Noise Background */}
          <Noise
            patternSize={100}
            patternScaleX={1}
            patternScaleY={1}
            patternRefreshInterval={3}
            patternAlpha={10}
          />

          {/* Content */}
          <div className="relative z-10">
            <h2 className="mb-6 text-2xl font-bold sm:text-4xl">
              Prêt à trouver votre professionnel ?
            </h2>
            <p className="mb-8 text-base text-gray-600 sm:text-xl dark:text-gray-300">
              Rejoignez des milliers de clients satisfaits et accédez aux
              meilleurs services près de chez vous.
            </p>

            <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="flex flex-col items-center">
                <Users className="mb-2 h-6 w-6 text-blue-600 sm:h-8 sm:w-8 dark:text-blue-400" />
                <span className="text-sm font-semibold text-gray-900 sm:text-base dark:text-white">
                  1000+ Professionnels
                </span>
              </div>
              <div className="flex flex-col items-center">
                <Shield className="mb-2 h-6 w-6 text-blue-600 sm:h-8 sm:w-8 dark:text-blue-400" />
                <span className="text-sm font-semibold text-gray-900 sm:text-base dark:text-white">
                  Vérifiés & Fiables
                </span>
              </div>
              <div className="flex flex-col items-center">
                <Clock className="mb-2 h-6 w-6 text-blue-600 sm:h-8 sm:w-8 dark:text-blue-400" />
                <span className="text-sm font-semibold text-gray-900 sm:text-base dark:text-white">
                  Disponibles 24/7
                </span>
              </div>
            </div>

            <Button className="bg-white text-base font-semibold text-black">
              Commencer maintenant
              <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
