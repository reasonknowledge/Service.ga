import { motion } from "motion/react"
import { Wrench, Zap, Paintbrush } from "lucide-react"

export function Signup() {
  return (
    <div className="flex min-h-[calc(100vh-64px)] w-full">
      {/* Left panel — Immersive visual (hidden on mobile) */}
      <div className="relative hidden w-1/2 overflow-hidden lg:block">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/lading.png)" }}
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-linear-to-br from-gray-900/90 via-neutral-800/85 to-black/95" />

        {/* Animated floating shapes */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[15%] left-[10%] h-32 w-32 rounded-full bg-white/5 backdrop-blur-sm"
        />
        <motion.div
          animate={{
            y: [0, 15, 0],
            rotate: [0, -5, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute right-[15%] bottom-[25%] h-48 w-48 rounded-2xl bg-white/5 backdrop-blur-sm"
        />
        <motion.div
          animate={{
            y: [0, 10, 0],
            x: [0, -10, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute top-[50%] right-[30%] h-20 w-20 rounded-full bg-white/5 backdrop-blur-sm"
        />

        {/* Content */}
        <div className="relative z-10 flex h-full flex-col justify-between p-12">
          {/* Top — Branding */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <h1 className="font-roboto text-3xl font-bold text-white">
              Services<span className="text-blue-200">.ga</span>
            </h1>
            <p className="mt-1 text-sm text-blue-100/70">
              Votre plateforme de services
            </p>
          </motion.div>

          {/* Center — Tagline */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="max-w-md"
          >
            <h2 className="font-roboto text-4xl leading-tight font-bold text-white">
              Trouvez le{" "}
              <span className="bg-linear-to-r from-blue-200 to-violet-200 bg-clip-text text-transparent">
                professionnel idéal
              </span>{" "}
              pour vos besoins
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-blue-100/80">
              Électricien, maçon, plombier, peintre... Des milliers de
              professionnels vérifiés à votre service.
            </p>
          </motion.div>

          {/* Bottom — Trust badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="flex gap-6"
          >
            {[
              { icon: Wrench, label: "500+ Pros" },
              { icon: Zap, label: "Réponse rapide" },
              { icon: Paintbrush, label: "Multi-services" },
            ].map(({ icon: Icon, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + i * 0.15, duration: 0.5 }}
                className="flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 backdrop-blur-md"
              >
                <Icon className="h-4 w-4 text-blue-200" />
                <span className="text-sm font-medium text-white">{label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Right panel — Signin form */}
      <div className="relative flex w-full items-center justify-center bg-background lg:w-1/2">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(59,130,246,0.04),transparent_50%)]" />

        <div className="relative z-10 w-full max-w-md px-6 py-12">
          signu here ...
        </div>
      </div>
    </div>
  )
}
