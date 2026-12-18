import { useState, type FormEvent } from "react"
import { Link, useNavigate, useSearchParams } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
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

export function AdminInvitation() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const token = searchParams.get("token") ?? ""
  const [password, setPassword] = useState("")
  const [confirmation, setConfirmation] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(
    token ? null : "Le lien d’invitation est incomplet."
  )

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (password !== confirmation) {
      setError("Les mots de passe ne correspondent pas.")
      return
    }
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(apiEndpoints.auth.acceptAdminInvitation, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      })
      const responseText = await response.text()
      let payload: unknown = null
      if (responseText) {
        try {
          payload = JSON.parse(responseText)
        } catch {
          throw new Error("La réponse du serveur est invalide.")
        }
      }
      if (!response.ok) {
        throw new Error(
          getErrorMessage(payload) ??
            `Impossible d’accepter l’invitation (HTTP ${response.status}).`
        )
      }
      navigate("/admin/signin", {
        replace: true,
        state: { invitationAccepted: true },
      })
    } catch (invitationError) {
      setError(
        invitationError instanceof Error
          ? invitationError.message
          : "Impossible d’accepter l’invitation."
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
          <h1 className="text-2xl font-bold">Activer votre accès admin</h1>
          <p className="text-sm text-muted-foreground">
            Choisissez un mot de passe d’au moins 12 caractères.
          </p>
        </header>
        <form className="space-y-4" onSubmit={(event) => void handleSubmit(event)}>
          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
          <label className="block space-y-1.5 text-sm font-medium">
            Mot de passe
            <Input
              type="password"
              autoComplete="new-password"
              minLength={12}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              disabled={!token}
            />
          </label>
          <label className="block space-y-1.5 text-sm font-medium">
            Confirmer le mot de passe
            <Input
              type="password"
              autoComplete="new-password"
              minLength={12}
              value={confirmation}
              onChange={(event) => setConfirmation(event.target.value)}
              required
              disabled={!token}
            />
          </label>
          <Button
            type="submit"
            className="w-full"
            disabled={loading || !token}
          >
            {loading ? "Activation..." : "Créer le mot de passe"}
          </Button>
        </form>
        <Link
          to="/admin/signin"
          className="block text-center text-sm text-muted-foreground hover:text-foreground"
        >
          Retour à la connexion administrateur
        </Link>
      </section>
    </main>
  )
}
