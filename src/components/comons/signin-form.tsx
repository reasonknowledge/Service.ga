"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { motion } from "motion/react"
import { Eye, EyeOff, User, Lock } from "lucide-react"
import { Link } from "react-router-dom"
import { Input } from "../ui/input"
import { Button } from "../ui/button"
import { cn } from "@/lib/utils"
import { apiEndpoints } from "@/config/api"
import { useAuth } from "@/components/auth/AuthContext"

export function SigninForm() {
  const navigate = useNavigate()
  const { refresh } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [focusedField, setFocusedField] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const response = await fetch(apiEndpoints.auth.loginProfessional, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      })

      const responseText = await response.text()
      let data: unknown = null
      try {
        data = JSON.parse(responseText)
      } catch {
        if (response.ok) {
          throw new Error("Le serveur de connexion a renvoyé une réponse invalide.")
        }
      }

      if (!response.ok) {
        const message =
          data &&
          typeof data === "object" &&
          "message" in data &&
          typeof data.message === "string"
            ? data.message
            : "Email ou mot de passe incorrect"
        throw new Error(message)
      }

      const currentUser = await refresh()
      if (!currentUser) {
        throw new Error(
          "La connexion a réussi, mais la session n’a pas pu être vérifiée."
        )
      }

      // Rediriger vers la catégorie du professionnel
      const category =
        data &&
        typeof data === "object" &&
        "professional" in data &&
        data.professional &&
        typeof data.professional === "object" &&
        "category" in data.professional &&
        typeof data.professional.category === "string"
          ? data.professional.category
          : null
      if (category) {
        navigate(`/services/category/${category}`)
      } else {
        navigate("/services")
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue")
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="mx-auto w-full max-w-sm"
    >
      <div className="relative overflow-hidden rounded-2xl border border-border bg-card/80 shadow-xl backdrop-blur-xl dark:shadow-neutral-900/40">
        <div className="px-8 pt-10 pb-8">
          {/* header */}
          <div className="mb-8 text-center">
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.5 }}
              className="text-2xl font-bold tracking-tight text-foreground"
            >
              Bon retour !
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.5 }}
              className="mt-2 text-sm text-muted-foreground"
            >
              Connectez-vous à votre compte
            </motion.p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* error message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-lg border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive"
              >
                {error}
              </motion.div>
            )}

            {/* email */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <label
                htmlFor="signin-email"
                className="mb-1.5 block text-sm font-medium text-foreground"
              >
                Email
              </label>
              <div
                className={cn(
                  "relative flex items-center rounded-lg border bg-background transition-all duration-300",
                  focusedField === "email"
                    ? "border-blue-500 shadow-sm ring-2 ring-blue-500/20"
                    : "border-border hover:border-muted-foreground/30"
                )}
              >
                <User className="ml-3.5 h-4 w-4 shrink-0 text-muted-foreground" />
                <Input
                  id="signin-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setFocusedField("email")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="vous@exemple.com"
                  autoComplete="email"
                  required
                  unstyled
                  className="flex-1"
                />
              </div>
            </motion.div>

            {/* password */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              <label
                htmlFor="signin-password"
                className="mb-1.5 block text-sm font-medium text-foreground"
              >
                Mot de passe
              </label>
              <div
                className={cn(
                  "relative flex items-center rounded-lg border bg-background transition-all duration-300",
                  focusedField === "password"
                    ? "border-blue-500 shadow-sm ring-2 ring-blue-500/20"
                    : "border-border hover:border-muted-foreground/30"
                )}
              >
                <Lock className="ml-3.5 h-4 w-4 shrink-0 text-muted-foreground" />
                <Input
                  id="signin-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setFocusedField("password")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  required
                  unstyled
                  className="flex-1"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="mr-3 shrink-0 rounded-lg p-1 text-muted-foreground transition-colors hover:text-foreground"
                  aria-label={
                    showPassword
                      ? "Masquer le mot de passe"
                      : "Afficher le mot de passe"
                  }
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              <div className="mt-2 text-right">
                <Link
                  to="/forgot-password"
                  className="text-xs font-medium text-blue-500 transition-colors hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300"
                >
                  Mot de passe oublié ?
                </Link>
              </div>
            </motion.div>

            {/* submit */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              <Button
                type="submit"
                disabled={loading}
                className="group relative w-full overflow-hidden rounded-xl bg-neutral-900 px-5 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:shadow-xl active:scale-[0.98] disabled:opacity-50 dark:bg-white dark:text-neutral-900"
              >
                <span className="relative z-10">
                  {loading ? "Connexion..." : "Se connecter"}
                </span>
                <div className="absolute inset-0 -translate-x-full bg-linear-to-r from-blue-600 to-violet-600 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 dark:from-blue-400 dark:to-violet-400" />
              </Button>
            </motion.div>
          </form>

          {/* divider */}
          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs text-muted-foreground">ou</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          {/* register */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="text-center text-sm text-muted-foreground"
          >
            Pas encore de compte ?{" "}
            <Link
              to="/signup"
              className="font-semibold text-blue-500 transition-colors hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300"
            >
              S'inscrire
            </Link>
          </motion.p>
        </div>
      </div>
    </motion.div>
  )
}
