"use client"

import { useState, type FormEvent } from "react"
import { Link } from "react-router-dom"
import { motion } from "motion/react"
import { Mail, ArrowLeft } from "lucide-react"
import { apiEndpoints } from "@/config/api"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function ForgotPassword() {
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setLoading(true)
    setMessage(null)
    setError(null)

    try {
      const response = await fetch(apiEndpoints.auth.forgotPassword, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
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
        throw new Error(responseMessage ?? "Impossible d’envoyer le lien.")
      }
      setMessage(
        responseMessage ??
          "Si un compte correspond à cette adresse, un lien a été envoyé."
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
            Mot de passe oublié
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Entrez votre e-mail pour recevoir un lien de réinitialisation.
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

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="forgot-email"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Adresse e-mail
            </label>
            <div className="relative flex items-center rounded-lg border border-border">
              <Mail className="ml-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="forgot-email"
                nativeInput
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="vous@exemple.com"
                autoComplete="email"
                required
                className="border-0 pl-3"
              />
            </div>
          </div>
          <Button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg"
          >
            {loading ? "Envoi..." : "Envoyer le lien"}
          </Button>
        </form>

        <Link
          to="/signin"
          className="mt-6 flex items-center justify-center gap-2 text-sm font-medium text-blue-500 hover:text-blue-600"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour à la connexion
        </Link>
      </motion.div>
    </div>
  )
}
