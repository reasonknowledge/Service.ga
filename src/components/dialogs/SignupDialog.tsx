"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Button } from "@/components/ui/button"
import { User, Briefcase, X, Sparkles, Target, Check, Star } from "lucide-react"
import { useNavigate } from "react-router-dom"

interface SignupDialogProps {
  isOpen: boolean
  onClose: () => void
}

export function SignupDialog({ isOpen, onClose }: SignupDialogProps) {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<"user" | "pro">("user")

  const handleSignup = (type: "user" | "pro") => {
    if (type === "user") {
      navigate("/signup-user")
    } else {
      navigate("/professional-register")
    }
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
          />

          {/* Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed top-1/2 left-1/2 z-50 w-full max-w-lg -translate-x-1/2 -translate-y-1/2 p-4"
          >
            <div className="relative overflow-hidden rounded-2xl bg-white p-6 shadow-2xl dark:bg-neutral-900">
              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-neutral-800"
              >
                <X size={20} />
              </button>

              {/* Header */}
              <div className="mb-6 text-center">
                <h2 className="mb-2 text-2xl font-bold text-gray-900 dark:text-white">
                  Rejoignez-nous
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Choisissez comment vous souhaitez utiliser la plateforme
                </p>
              </div>

              {/* Tabs */}
              <div className="mb-6 flex rounded-lg bg-gray-100 p-1 dark:bg-neutral-800">
                <button
                  onClick={() => setActiveTab("user")}
                  className={`flex flex-1 items-center justify-center gap-2 rounded-md py-2 text-sm font-medium transition-all ${
                    activeTab === "user"
                      ? "bg-white text-black shadow-sm dark:bg-neutral-700 dark:text-white"
                      : "text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                  }`}
                >
                  <User size={16} />
                  Utilisateur
                </button>
                <button
                  onClick={() => setActiveTab("pro")}
                  className={`flex flex-1 items-center justify-center gap-2 rounded-md py-2 text-sm font-medium transition-all ${
                    activeTab === "pro"
                      ? "bg-white text-black shadow-sm dark:bg-neutral-700 dark:text-white"
                      : "text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                  }`}
                >
                  <Briefcase size={16} />
                  Professionnel
                </button>
              </div>

              {/* Content */}
              <AnimatePresence mode="wait">
                {activeTab === "user" ? (
                  <motion.div
                    key="user"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="space-y-4"
                  >
                    <div className="rounded-xl bg-gray-50 p-4 dark:bg-neutral-800">
                      <h3 className="mb-2 flex items-center gap-2 font-semibold text-gray-900 dark:text-white">
                        <Sparkles size={18} className="text-gray-600" />
                        Utilisateur Simple
                      </h3>
                      <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                        <li className="flex items-start gap-2">
                          <Check
                            size={16}
                            className="mt-0.5 shrink-0 text-black dark:text-white"
                          />
                          <span>
                            Utilisation <strong>gratuite</strong> sans
                            engagement
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <Check
                            size={16}
                            className="mt-0.5 shrink-0 text-black dark:text-white"
                          />
                          <span>
                            Recherchez et contactez des professionnels
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <Check
                            size={16}
                            className="mt-0.5 shrink-0 text-black dark:text-white"
                          />
                          <span>Laissez des avis et des notes</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <Check
                            size={16}
                            className="mt-0.5 shrink-0 text-black dark:text-white"
                          />
                          <span>Sauvegardez vos professionnels favoris</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <Check
                            size={16}
                            className="mt-0.5 shrink-0 text-black dark:text-white"
                          />
                          <span>
                            Accès à toutes les fonctionnalités de recherche
                          </span>
                        </li>
                      </ul>
                    </div>
                    <Button
                      onClick={() => handleSignup("user")}
                      className="w-full"
                    >
                      S'inscrire gratuitement
                    </Button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="pro"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <div className="rounded-xl bg-gray-50 p-4 dark:bg-neutral-800">
                      <h3 className="mb-2 flex items-center gap-2 font-semibold text-gray-900 dark:text-white">
                        <Target size={18} className="text-gray-600" />
                        Professionnel
                      </h3>
                      <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                        <li className="flex items-start gap-2">
                          <Star
                            size={16}
                            className="mt-0.5 shrink-0 fill-gray-600 text-gray-600"
                          />
                          <span>
                            Créez votre <strong>profil professionnel</strong>{" "}
                            complet
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <Star
                            size={16}
                            className="mt-0.5 shrink-0 fill-gray-600 text-gray-600"
                          />
                          <span>Recevez des demandes de clients qualifiés</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <Star
                            size={16}
                            className="mt-0.5 shrink-0 fill-gray-600 text-gray-600"
                          />
                          <span>
                            Partagez votre portfolio et vos réalisations
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <Star
                            size={16}
                            className="mt-0.5 shrink-0 fill-gray-600 text-gray-600"
                          />
                          <span>Gérez votre disponibilité et vos tarifs</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <Star
                            size={16}
                            className="mt-0.5 shrink-0 fill-gray-600 text-gray-600"
                          />
                          <span>
                            Statistiques de visibilité et avis clients
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <Star
                            size={16}
                            className="mt-0.5 shrink-0 fill-gray-600 text-gray-600"
                          />
                          <span>Abonnement à partir de 9€/mois</span>
                        </li>
                      </ul>
                    </div>
                    <Button
                      onClick={() => handleSignup("pro")}
                      className="w-full"
                    >
                      Devenir professionnel
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
