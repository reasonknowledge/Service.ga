"use client"

import { useState, type FormEvent } from "react"
import { Link, useSearchParams } from "react-router-dom"
import { motion } from "motion/react"
import { Eye, EyeOff, Lock } from "lucide-react"
import { apiEndpoints } from "@/config/api"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function ResetPassword() {
  const [searchParams] = useSearchParams()
  const token = searchParams.get("token") ?? ""
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setError(null)
    setMessage(null)

    if (!token) {
      setError("Le lien de réinitialisation est incomplet.")
      return
    }
    if (password.length < 8) {
      setError("Le mot de passe doit contenir au moins 8 caractères.")
      return
    }
    if (password !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas.")
      return
    }

    setLoading(true)
    try {
      const response = await fetch(apiEndpoints.auth.resetPassword, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      })
      const payload = await response.json().catch(() => null)
      const responseMessage =
        payload &&
        typeof payload === "object" &&
        "message" in payload &&
        typeof payload.message === "string"
          ? payload.message
          : null

      if (!response.ok) {
        throw new Error(
          responseMessage ?? "Impossible de réinitialiser le mot de passe."
        )
      }
      setMessage(
        responseMessage ??
          "Votre mot de passe a été réinitialisé. Vous pouvez vous connecter."
      )
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Une erreur est survenue."
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-signin px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md rounded-2xl border border-border bg-card/90 p-8 shadow-xl"
      >
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-foreground">
            Nouveau mot de passe
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Choisissez un mot de passe d’au moins 8 caractères.
          </p>
        </div>

        {message && (
          <p
            role="status"
            className="mb-4 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-emerald-700 dark:text-emerald-300"
          >
            {message}
          </p>
        )}
        {error && (
          <p
            role="alert"
            className="mb-4 rounded-lg border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive"
          >
            {error}
          </p>
        )}

        {!message && (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="reset-password"
                className="mb-1.5 block text-sm font-medium text-foreground"
              >
                Nouveau mot de passe
              </label>
              <div className="relative flex items-center rounded-lg border border-border">
                <Lock className="ml-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="reset-password"
                  nativeInput
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="new-password"
                  required
                  minLength={8}
                  className="border-0 pl-3 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((current) => !current)}
                  className="absolute right-3 text-muted-foreground"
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
            </div>
            <div>
              <label
                htmlFor="reset-password-confirm"
                className="mb-1.5 block text-sm font-medium text-foreground"
              >
                Confirmer le mot de passe
              </label>
              <Input
                id="reset-password-confirm"
                nativeInput
                type={showPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                autoComplete="new-password"
                required
                minLength={8}
              />
            </div>
            <Button type="submit" disabled={loading} className="w-full rounded-lg">
              {loading ? "Réinitialisation..." : "Réinitialiser"}
            </Button>
          </form>
        )}

        <Link
          to="/signin"
          className="mt-6 block text-center text-sm font-medium text-blue-500 hover:text-blue-600"
        >
          Aller à la connexion
        </Link>
      </motion.div>
    </div>
  )
}
