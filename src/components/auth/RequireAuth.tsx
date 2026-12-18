import { useState, type ReactNode } from "react"
import { Navigate, useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/components/auth/AuthContext"
import { AuthPromptDialog } from "@/components/auth/AuthPromptDialog"

export function RequireAuth({ children }: { children: ReactNode }) {
  const { user, status, error, refresh } = useAuth()
  const navigate = useNavigate()
  const [loginPromptOpen, setLoginPromptOpen] = useState(true)

  if (user?.role === "admin") {
    return <Navigate to="/management" replace />
  }

  if (status === "loading" && !user) {
    return (
      <div className="p-8 text-center text-muted-foreground" role="status">
        Vérification de votre connexion...
      </div>
    )
  }

  if (status === "loading" && user) {
    return <>{children}</>
  }

  if (status === "error") {
    return (
      <div className="flex flex-col items-center gap-4 p-8 text-center">
        <p role="alert" className="text-destructive">
          {error ?? "Impossible de vérifier votre connexion."}
        </p>
        <Button
          type="button"
          variant="outline"
          onClick={() => void refresh().catch(() => undefined)}
        >
          Réessayer
        </Button>
      </div>
    )
  }

  if (status !== "authenticated") {
    return (
      <AuthPromptDialog
        open={loginPromptOpen}
        description="Connectez-vous d’abord pour accéder à votre compte."
        onOpenChange={(open) => {
          setLoginPromptOpen(open)
          if (!open) navigate("/", { replace: true })
        }}
      />
    )
  }

  return <>{children}</>
}
