import { useState, type FormEvent } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/components/auth/AuthContext"
import { apiEndpoints } from "@/config/api"

function getErrorMessage(payload: unknown): string | null {
  if (
    typeof payload === "object" &&
    payload !== null &&
    "message" in payload &&
    typeof payload.message === "string"
  ) {
    return payload.message
  }
  return null
}

export function AdminSignin() {
  const navigate = useNavigate()
  const location = useLocation()
  const { refresh } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [rememberMe, setRememberMe] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(apiEndpoints.auth.adminLogin, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password, rememberMe }),
      })
      const responseText = await response.text()
      let payload: unknown = null
      try {
        payload = JSON.parse(responseText)
      } catch {
        if (response.ok) {
          throw new Error("La réponse du serveur de connexion est invalide.")
        }
      }
      if (!response.ok) {
        throw new Error(
          getErrorMessage(payload) ??
            `La connexion a échoué (HTTP ${response.status}).`
        )
      }
      const user = await refresh()
      if (user?.role !== "admin") {
        throw new Error("Le compte reçu n’est pas un compte administrateur.")
      }
      navigate("/management", { replace: true })
    } catch (loginError) {
      setError(
        loginError instanceof Error
          ? loginError.message
          : "Impossible de se connecter."
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-50 px-4 py-10 dark:bg-neutral-950">
      <section className="w-full max-w-md space-y-6 rounded-2xl border bg-card p-7 shadow-sm">
        <header className="space-y-2">
          <p className="text-sm font-semibold text-primary">Services.ga</p>
          <h1 className="text-2xl font-bold">Connexion administrateur</h1>
          <p className="text-sm text-muted-foreground">
            Connectez-vous avec le compte qui vous a été attribué.
          </p>
        </header>
        <form className="space-y-4" onSubmit={(event) => void handleSubmit(event)}>
          {typeof location.state === "object" &&
            location.state !== null &&
            "invitationAccepted" in location.state &&
            location.state.invitationAccepted === true && (
              <p role="status" className="text-sm text-green-700">
                Votre accès administrateur est activé. Connectez-vous.
              </p>
            )}
          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
          <label className="block space-y-1.5 text-sm font-medium">
            Adresse e-mail
            <Input
              type="email"
              autoComplete="username"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>
          <label className="block space-y-1.5 text-sm font-medium">
            Mot de passe
            <Input
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </label>
          <label className="flex items-center gap-2 text-sm text-muted-foreground">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(event) => setRememberMe(event.target.checked)}
            />
            Se souvenir de moi pendant 14 jours
          </label>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Connexion..." : "Se connecter"}
          </Button>
        </form>
        <Link
          to="/signin"
          className="block text-center text-sm text-muted-foreground hover:text-foreground"
        >
          Retour à la connexion des utilisateurs
        </Link>
      </section>
    </main>
  )
}
