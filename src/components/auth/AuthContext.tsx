import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react"
import { apiEndpoints } from "@/config/api"
import type { UserData } from "@/data/data-account"

type AuthStatus = "loading" | "authenticated" | "unauthenticated" | "error"

interface AuthContextValue {
  user: UserData | null
  status: AuthStatus
  error: string | null
  refresh: () => Promise<UserData | null>
  logout: () => Promise<void>
  clearSession: () => void
  updateFavorites: (count: number) => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function parseAccountUser(payload: unknown): UserData {
  if (
    !isRecord(payload) ||
    typeof payload.id !== "number" ||
    typeof payload.name !== "string" ||
    typeof payload.email !== "string" ||
    (payload.role !== "professional" &&
      payload.role !== "client" &&
      payload.role !== "admin") ||
    typeof payload.joinedAt !== "string" ||
    typeof payload.bookings !== "number" ||
    typeof payload.favorites !== "number" ||
    typeof payload.rating !== "string"
  ) {
    throw new Error(
      "Les informations du compte reçues du serveur sont invalides."
    )
  }
  if (
    payload.role === "admin" &&
    payload.adminRole !== "super" &&
    payload.adminRole !== "secondary"
  ) {
    throw new Error("Le rôle administrateur reçu du serveur est invalide.")
  }

  const joinedAt = new Date(payload.joinedAt)
  if (Number.isNaN(joinedAt.getTime())) {
    throw new Error("La date de création du compte est invalide.")
  }

  return {
    id: payload.id,
    name: payload.name,
    email: payload.email,
    phone: typeof payload.phone === "string" ? payload.phone : undefined,
    location:
      typeof payload.location === "string" ? payload.location : undefined,
    city: typeof payload.city === "string" ? payload.city : undefined,
    neighborhood:
      typeof payload.neighborhood === "string"
        ? payload.neighborhood
        : undefined,
    price:
      typeof payload.price === "number" || typeof payload.price === "string"
        ? String(payload.price)
        : undefined,
    disponibility:
      typeof payload.disponibility === "string"
        ? payload.disponibility
        : undefined,
    photo: typeof payload.photo === "string" ? payload.photo : undefined,
    role: payload.role,
    ...(payload.role === "admin"
      ? { adminRole: payload.adminRole }
      : {}),
    joinedDate: joinedAt.toLocaleDateString("fr-FR", {
      month: "long",
      year: "numeric",
    }),
    favorites: payload.favorites,
    bookings: payload.bookings,
    rating: payload.rating,
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserData | null>(null)
  const [status, setStatus] = useState<AuthStatus>("loading")
  const [error, setError] = useState<string | null>(null)
  const authRequestId = useRef(0)

  const refresh = useCallback(async () => {
    const requestId = ++authRequestId.current
    setStatus("loading")
    setError(null)

    try {
      const response = await fetch(apiEndpoints.auth.me, {
        credentials: "include",
      })
      const responseText = await response.text()
      let payload: unknown
      try {
        payload = JSON.parse(responseText)
      } catch {
        throw new Error(
          `L’API a renvoyé une réponse invalide (HTTP ${response.status}).`
        )
      }

      if (response.status === 401) {
        if (requestId !== authRequestId.current) return null
        setUser(null)
        setStatus("unauthenticated")
        return null
      }
      if (!response.ok) {
        const message =
          isRecord(payload) && typeof payload.message === "string"
            ? payload.message
            : `Impossible de vérifier la connexion (HTTP ${response.status}).`
        throw new Error(message)
      }

      const currentUser = parseAccountUser(payload)
      if (requestId !== authRequestId.current) return null
      setUser(currentUser)
      setStatus("authenticated")
      return currentUser
    } catch (requestError) {
      if (requestId === authRequestId.current) {
        setUser(null)
        setStatus("error")
        setError(
          requestError instanceof Error
            ? requestError.message
            : "Impossible de vérifier la connexion."
        )
      }
      throw requestError
    }
  }, [])

  useEffect(() => {
    try {
      localStorage.removeItem("token")
    } catch (storageError) {
      console.error(
        "Impossible de supprimer l’ancien token local.",
        storageError
      )
    }
    void refresh().catch(() => undefined)
  }, [refresh])

  const clearSession = useCallback(() => {
    authRequestId.current += 1
    setUser(null)
    setStatus("unauthenticated")
    setError(null)
  }, [])

  const logout = useCallback(async () => {
    authRequestId.current += 1
    const response = await fetch(apiEndpoints.auth.logout, {
      method: "POST",
      credentials: "include",
    })
    if (!response.ok) {
      throw new Error(
        `Impossible de fermer la session (HTTP ${response.status}).`
      )
    }

    clearSession()
  }, [clearSession])

  const updateFavorites = useCallback((count: number) => {
    setUser((currentUser) =>
      currentUser?.role === "client"
        ? { ...currentUser, favorites: count }
        : currentUser
    )
  }, [])

  return (
    <AuthContext.Provider
      value={{
        user,
        status,
        error,
        refresh,
        logout,
        clearSession,
        updateFavorites,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth doit être utilisé à l’intérieur de AuthProvider.")
  }
  return context
}
