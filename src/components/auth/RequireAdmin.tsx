import { Link, Navigate, useLocation } from "react-router-dom"
import type { ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/components/auth/AuthContext"

export function RequireAdmin({ children }: { children: ReactNode }) {
  const { user, status, error, refresh } = useAuth()
  const location = useLocation()

  if (status === "loading") {
    return (
      <div className="p-8 text-center text-muted-foreground" role="status">
        Vérification de votre accès administrateur...
      </div>
    )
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
      <Navigate
        to="/admin/signin"
        state={{ from: location }}
        replace
      />
    )
  }
  if (user?.role !== "admin") {
    return (
      <div className="space-y-3 p-8 text-center">
        <p role="alert" className="text-destructive">
          L’accès à cette page est réservé aux administrateurs.
        </p>
        <Button asChild variant="outline">
          <Link to="/">Retour à l’accueil</Link>
        </Button>
      </div>
    )
  }
  return <>{children}</>
}
