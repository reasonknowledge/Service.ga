"use client"

import { useRef, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { motion } from "motion/react"
import { Eye, EyeOff, User, Lock } from "lucide-react"
import { Link } from "react-router-dom"
import { cn } from "@/lib/utils"
import { apiEndpoints } from "@/config/api"
import { Button } from "#components/ui/button.tsx"
import { Input } from "#components/ui/input.tsx"
import { useAuth } from "@/components/auth/AuthContext"

interface LoginAccount {
  role: "client" | "professional"
  category?: string
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function getLoginAccount(value: unknown): LoginAccount | null {
  if (!isRecord(value)) return null
  const professional = value.professional
  if (
    isRecord(professional) &&
    typeof professional.id === "number" &&
    typeof professional.name === "string" &&
    typeof professional.email === "string" &&
    typeof professional.category === "string"
  ) {
    return { role: "professional", category: professional.category }
  }

  const client = value.client
  if (
    isRecord(client) &&
    typeof client.id === "number" &&
    typeof client.name === "string" &&
    typeof client.email === "string"
  ) {
    return { role: "client" }
  }

  return null
}

function getErrorMessage(payload: unknown): string | null {
  if (
    payload &&
    typeof payload === "object" &&
    "message" in payload &&
    typeof payload.message === "string"
  ) {
    return payload.message
  }
  return null
}

function getEmailValidationError(value: string): string | null {
  const emailValue = value.trim()
  if (!emailValue) return "L’adresse e-mail est obligatoire."
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)
    ? null
    : "Saisissez une adresse e-mail valide."
}

function getSignupState(
  state: unknown,
  role: "client" | "professional"
): Record<string, unknown> {
  const previousState =
    typeof state === "object" && state !== null && !Array.isArray(state)
      ? state
      : {}
  return { ...previousState, role }
}

function getReturnPath(state: unknown): string | null {
  if (
    !state ||
    typeof state !== "object" ||
    !("from" in state) ||
    !state.from ||
    typeof state.from !== "object" ||
    !("pathname" in state.from) ||
    typeof state.from.pathname !== "string" ||
    !state.from.pathname.startsWith("/") ||
    state.from.pathname.startsWith("//")
  ) {
    return null
  }

  const search =
    "search" in state.from && typeof state.from.search === "string"
      ? state.from.search
      : ""
  const hash =
    "hash" in state.from && typeof state.from.hash === "string"
      ? state.from.hash
      : ""
  return `${state.from.pathname}${search}${hash}`
}

export function Signin() {
  const navigate = useNavigate()
  const location = useLocation()
  const { refresh } = useAuth()
  const [email, setEmail] = useState("")
  const [emailTouched, setEmailTouched] = useState(false)
  const [emailError, setEmailError] = useState<string | null>(null)
  const [password, setPassword] = useState("")
  const [rememberMe, setRememberMe] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [focusedField, setFocusedField] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [verificationEmail, setVerificationEmail] = useState<string | null>(null)
  const [resending, setResending] = useState(false)
  const [verificationMessage, setVerificationMessage] = useState<string | null>(
    null
  )
  const submitInProgress = useRef(false)
  const resendInProgress = useRef(false)

  const resendVerification = async () => {
    if (!verificationEmail || resendInProgress.current) return
    resendInProgress.current = true
    setResending(true)
    setVerificationMessage(null)
    try {
      const response = await fetch(apiEndpoints.auth.resendVerification, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: verificationEmail }),
      })
      const payload = await response.json().catch(() => null)
      if (!response.ok) {
        throw new Error(
          payload &&
            typeof payload === "object" &&
            "message" in payload &&
            typeof payload.message === "string"
            ? payload.message
            : "Impossible d’envoyer le lien."
        )
      }
      setVerificationMessage(
        "Un nouveau lien de vérification a été envoyé si le compte existe."
      )
    } catch (resendError) {
      setVerificationMessage(
        resendError instanceof Error
          ? resendError.message
          : "Impossible d’envoyer le lien."
      )
    } finally {
      resendInProgress.current = false
      setResending(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const validationError = getEmailValidationError(email)
    setEmailTouched(true)
    setEmailError(validationError)
    if (validationError || submitInProgress.current) return

    submitInProgress.current = true
    setLoading(true)
    setError(null)
    setVerificationEmail(null)
    setVerificationMessage(null)

    try {
      const response = await fetch(apiEndpoints.auth.login, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          email: email.trim(),
          password,
          rememberMe,
        }),
      })

      const responseText = await response.text()
      let data: unknown = null
      try {
        data = JSON.parse(responseText)
      } catch {
        if (response.ok) {
          throw new Error(
            "Le serveur de connexion a renvoyé une réponse invalide. Vérifiez l’URL de l’API."
          )
        }
      }

      if (!response.ok) {
        if (isRecord(data) && data.code === "EMAIL_NOT_VERIFIED") {
          setVerificationEmail(email.trim())
        }
        throw new Error(
          getErrorMessage(data) ??
            `Erreur du serveur (${response.status}). Vérifiez que l’API de connexion est disponible.`
        )
      }
      const loginAccount = getLoginAccount(data)
      if (!loginAccount) {
        throw new Error(
          "La réponse de connexion ne contient pas un compte reconnu."
        )
      }

      const currentUser = await refresh()
      if (!currentUser || currentUser.role !== loginAccount.role) {
        throw new Error(
          "La connexion a réussi, mais le type de compte reçu ne correspond pas à la session."
        )
      }

      const returnPath = getReturnPath(location.state)
      if (returnPath) {
        navigate(returnPath, { replace: true })
      } else if (loginAccount.role === "client") {
        navigate("/account?tab=bookings", { replace: true })
      } else if (loginAccount.category) {
        navigate(`/services/category/${loginAccount.category}`, {
          replace: true,
        })
      } else {
        navigate("/services", { replace: true })
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue")
    } finally {
      submitInProgress.current = false
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-signin">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mx-auto w-full max-w-md"
      >
        <div className="relative overflow-hidden rounded-2xl border backdrop-blur-xl dark:border-card dark:bg-black/50 dark:shadow-neutral-900/40">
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
                  className="rounded-lg border border-foreground p-3 text-sm text-destructive"
                  role="alert"
                >
                  {error}
                </motion.div>
              )}
              {verificationEmail && (
                <div className="rounded-lg border border-border p-3 text-center">
                  <button
                    type="button"
                    disabled={resending}
                    onClick={() => void resendVerification()}
                    className="text-sm font-semibold text-blue-500 hover:text-blue-600 disabled:opacity-50"
                  >
                    {resending
                      ? "Envoi..."
                      : "Renvoyer le lien de vérification"}
                  </button>
                  {verificationMessage && (
                    <p role="status" className="mt-2 text-xs text-muted-foreground">
                      {verificationMessage}
                    </p>
                  )}
                </div>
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
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      const value = e.target.value
                      setEmail(value)
                      if (emailTouched) {
                        setEmailError(getEmailValidationError(value))
                      }
                    }}
                    onFocus={() => setFocusedField("email")}
                    onBlur={(e) => {
                      setFocusedField(null)
                      setEmailTouched(true)
                      setEmailError(getEmailValidationError(e.target.value))
                    }}
                    placeholder="vous@exemple.com"
                    autoComplete="email"
                    required
                    aria-invalid={Boolean(emailError)}
                    aria-describedby={
                      emailError ? "signin-email-error" : undefined
                    }
                    unstyled
                    className="flex-1"
                  />
                </div>
                {emailError && (
                  <p
                    id="signin-email-error"
                    role="alert"
                    className="mt-1.5 text-xs text-destructive"
                  >
                    {emailError}
                  </p>
                )}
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
                <div className="mt-2 flex items-center justify-between gap-3">
                  <label
                    htmlFor="signin-remember-me"
                    className="flex cursor-pointer items-center gap-2 text-xs text-muted-foreground"
                  >
                    <input
                      id="signin-remember-me"
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      disabled={loading}
                      className="size-4 accent-blue-600"
                    />
                    Se souvenir de moi (14 jours)
                  </label>
                  <Link
                    to="/forgot-password"
                    className="shrink-0 text-xs font-medium text-blue-500 transition-colors hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300"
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
                  className="group relative w-full overflow-hidden rounded-xl bg-neutral-900 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:shadow-xl active:scale-[0.98] disabled:opacity-50 dark:bg-white dark:text-neutral-900"
                >
                  <span className="relative z-10">
                    {loading ? "Connexion..." : "Se connecter"}
                  </span>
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
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="space-y-2 text-center text-sm text-muted-foreground"
            >
              <p>Pas encore de compte ?</p>
              <div className="flex flex-wrap justify-center gap-x-4 gap-y-1">
                <Link
                  to="/signup-user"
                  state={getSignupState(location.state, "client")}
                  className="font-semibold text-blue-500 transition-colors hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300"
                >
                  Créer un compte client
                </Link>
                <Link
                  to="/signup"
                  state={getSignupState(location.state, "professional")}
                  className="font-semibold text-blue-500 transition-colors hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300"
                >
                  Créer un compte professionnel
                </Link>
              </div>
              <Link
                to="/admin/signin"
                className="inline-block pt-3 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Connexion administrateur
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
