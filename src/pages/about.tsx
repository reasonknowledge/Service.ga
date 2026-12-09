import { motion } from "motion/react"
import { Button } from "@/components/ui/button"
import { ImagesSlider } from "@/components/ui/images-slider"
import { ArrowRight, Sparkles, Target, Users } from "lucide-react"
import { Link } from "react-router-dom";

export function About() {
  const sliderImages = [
    "/maçon.jpeg",
    "/electrician.jpeg",
    "/coiffeuse.png",
    "/driver.jpeg",
    "/profesor.png",
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      {/* Hero Section avec ImagesSlider */}
      <section className="relative h-screen w-full overflow-hidden">
        <ImagesSlider
          images={sliderImages}
          autoplay={true}
          direction="up"
          className="h-full"
        >
          <div className="relative z-50 px-6 text-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
              className="mb-8"
            >
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-6 text-6xl font-light tracking-tight text-white sm:text-7xl lg:text-8xl"
            >
              Services.
              <span className="font-medium">ga</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mx-auto max-w-xl text-lg font-light text-gray-200 sm:text-xl"
            >
              Connecting talent with opportunity
            </motion.p>
          </div>
        </ImagesSlider>
      </section>

      {/* Notre Mission - Design épuré */}
      <section className="relative px-6 py-32 sm:px-8">
        <div className="mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            {/* Icône centrale */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="mb-12 inline-flex"
            >
              <div className="relative">
                <div className="absolute inset-0 animate-pulse rounded-full bg-blue-500/20" />
                <div className="relative rounded-full bg-gradient-to-br from-blue-500 to-purple-600 p-4">
                  <Target className="h-8 w-8 text-white" />
                </div>
              </div>
            </motion.div>

            {/* Titre minimaliste */}
            <h2 className="mb-8 text-4xl font-light tracking-tight text-gray-900 sm:text-5xl lg:text-6xl dark:text-white">
              Notre
              <span className="font-medium"> Mission</span>
            </h2>

            {/* Texte aéré */}
            <div className="space-y-6 text-lg font-light text-gray-600 dark:text-gray-400">
              <p className="mx-auto max-w-2xl leading-relaxed">
                Services.ga réinvente la façon dont les professionnels et les
                clients se connectent. Nous croyons en une plateforme simple,
                transparente et efficace.
              </p>

              <p className="mx-auto max-w-2xl leading-relaxed">
                Chaque interaction est pensée pour créer de la valeur, bâtir la
                confiance et générer des opportunités durables pour tous.
              </p>
            </div>

            {/* Valeurs minimalistes */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="mt-16 grid gap-8 md:grid-cols-3"
            >
              {[
                {
                  icon: Users,
                  title: "Humain",
                  desc: "Au cœur de chaque connexion",
                },
                { icon: Target, title: "Qualité", desc: "Excellence garantie" },
                {
                  icon: Sparkles,
                  title: "Innovation",
                  desc: "Repousser les limites",
                },
              ].map((value, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="group rounded-lg border border-border bg-card px-6 py-4 text-card-foreground shadow-sm transition-all duration-300 hover:border-blue-200 hover:shadow-md dark:hover:border-blue-900/60"
                >
                  <div className="mb-3 inline-flex">
                    <div className="rounded-full bg-gray-100 p-3 transition-colors group-hover:bg-blue-50 dark:bg-gray-800 dark:group-hover:bg-blue-900/20">
                      <value.icon className="h-6 w-6 text-gray-600 transition-colors group-hover:text-blue-600 dark:text-gray-400 dark:group-hover:text-blue-400" />
                    </div>
                  </div>
                  <h3 className="mb-2 text-lg font-medium text-gray-900 dark:text-white">
                    {value.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-gray-500 dark:text-gray-400">
                    {value.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Séparation visuelle */}
      <div className="relative h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent dark:via-gray-800" />

      {/* CTA Minimaliste */}
      <section className="relative px-6 py-32 sm:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Question directe */}
            <h2 className="mb-6 text-4xl font-light tracking-tight text-gray-900 sm:text-5xl lg:text-6xl dark:text-white">
              Prêt à<span className="font-medium"> commencer</span>
              <span className="mt-2 block text-2xl sm:text-3xl">?</span>
            </h2>

            <p className="mb-12 text-lg font-light text-gray-600 dark:text-gray-400">
              Rejoignez des milliers de professionnels et clients qui font déjà
              confiance à Services.ga
            </p>

            {/* Boutons minimalistes */}
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center sm:gap-6">
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button className="group bg-black px-8 py-4 text-base text-white transition-all duration-300 hover:bg-gray-900 dark:bg-white dark:text-black dark:hover:bg-gray-100">
                  Je suis professionnel
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link to="/services">
                  <Button
                    variant="outline"
                    className="group border-black px-8 py-4 text-base text-black transition-all duration-300 hover:bg-black hover:text-white dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-black"
                  >
                    Je cherche un service
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
