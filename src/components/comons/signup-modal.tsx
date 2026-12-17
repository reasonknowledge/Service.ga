"use client"

import { useEffect, useRef, useState } from "react"
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { apiEndpoints } from "@/config/api"
import airtelImg from "@/assets/airtel.png"

const PRICING = {
  monthly: { price: 2000, label: "Mensuel", duration: "1 mois" },
  quarterly: { price: 7000, label: "Trimestriel", duration: "3 mois" },
  annual: { price: 15000, label: "Annuel", duration: "12 mois" },
} as const

export type SignupProfile = {
  name: string
  gender: "F" | "M"
  description: string
  photo: string
  price: string
  disponibility: string
  city: string
  wilaya: string
  telephone: string
  email: string
  category: string
  portfolio: string[]
  password: string
}

type PlanCode = keyof typeof PRICING
type PaymentState = "idle" | "starting" | "pending" | "failed" | "error"

interface PaymentStatusResponse {
  status: string
  paymentStatus: string
}

interface SignupModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onPaymentSuccess: () => void
  signupData: SignupProfile | null
}

function getErrorMessage(payload: unknown, fallback: string): string {
  if (
    payload &&
    typeof payload === "object" &&
    "message" in payload &&
    typeof payload.message === "string"
  ) {
    return payload.message
  }
  return fallback
}

function formatInstructions(value: unknown): string | null {
  if (typeof value === "string") return value
  if (value && typeof value === "object") {
    try {
      return JSON.stringify(value, null, 2)
    } catch {
      return null
    }
  }
  return null
}

export default function SignupModal({
  open,
  onOpenChange,
  onPaymentSuccess,
  signupData,
}: SignupModalProps) {
  const [selectedPlan, setSelectedPlan] = useState<PlanCode>("monthly")
  const [customerName, setCustomerName] = useState("Client Test")
  const [phone, setPhone] = useState("+241 77 00 00 00")
  const [paymentState, setPaymentState] = useState<PaymentState>("idle")
  const [pendingSignupId, setPendingSignupId] = useState<string | null>(null)
  const [paymentId, setPaymentId] = useState<string | null>(null)
  const [checkoutUrl, setCheckoutUrl] = useState<string | null>(null)
  const [instructions, setInstructions] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const idempotencyKeyRef = useRef<string | null>(null)
  const completionHandledRef = useRef(false)
  const currentPlan = PRICING[selectedPlan]

  const handlePayment = async () => {
    if (!signupData) {
      setError("Les informations du profil sont manquantes.")
      return
    }

    if (paymentState === "failed") {
      idempotencyKeyRef.current = null
      completionHandledRef.current = false
      setPendingSignupId(null)
      setPaymentId(null)
      setCheckoutUrl(null)
      setInstructions(null)
    }

    const idempotencyKey =
      idempotencyKeyRef.current ?? crypto.randomUUID()
    idempotencyKeyRef.current = idempotencyKey
    setPaymentState("starting")
    setError(null)

    try {
      const response = await fetch(apiEndpoints.professionals.register, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": idempotencyKey,
        },
        body: JSON.stringify({
          ...signupData,
          planCode: selectedPlan,
          customerName,
          paymentPhone: phone,
        }),
      })
      const payload = (await response.json()) as {
        pendingSignupId?: string
        paymentId?: string
        status?: string
        checkoutUrl?: string | null
        instructions?: unknown
        message?: string
      }

      if (!response.ok) {
        const message = getErrorMessage(
          payload,
          "Impossible de démarrer le paiement."
        )
        if (response.status === 422) {
          setPaymentState("failed")
          setError(message)
          return
        }
        throw new Error(message)
      }
      if (!payload.pendingSignupId || !payload.paymentId) {
        throw new Error("La réponse du serveur ne contient pas la référence du paiement.")
      }

      setPendingSignupId(payload.pendingSignupId)
      setPaymentId(payload.paymentId)
      setCheckoutUrl(payload.checkoutUrl ?? null)
      setInstructions(formatInstructions(payload.instructions))
      setPaymentState(
        payload.status === "FAILED" ||
          payload.status === "CANCELLED" ||
          payload.status === "EXPIRED"
          ? "failed"
          : "pending"
      )
    } catch (requestError) {
      setPaymentState("error")
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Le paiement n’a pas pu être démarré."
      )
    }
  }

  useEffect(() => {
    if (!open || !pendingSignupId || paymentState !== "pending") return

    let active = true
    const pollStatus = async () => {
      try {
        const response = await fetch(
          apiEndpoints.professionals.signupPaymentStatus(pendingSignupId)
        )
        const payload =
          (await response.json()) as PaymentStatusResponse & {
            message?: string
          }
        if (!response.ok) {
          throw new Error(
            getErrorMessage(payload, "Impossible de vérifier le paiement.")
          )
        }
        if (!active) return
        setError(null)

        if (payload.status === "COMPLETED") {
          if (completionHandledRef.current) return
          completionHandledRef.current = true
          setPaymentState("idle")
          onPaymentSuccess()
          return
        }
        if (
          payload.paymentStatus === "FAILED" ||
          payload.paymentStatus === "CANCELLED" ||
          payload.paymentStatus === "EXPIRED"
        ) {
          setPaymentState("failed")
          setError("Le paiement a échoué. Vous pouvez relancer une tentative.")
        }
      } catch (pollError) {
        if (active) {
          setError(
            pollError instanceof Error
              ? pollError.message
              : "La vérification du paiement a échoué."
          )
        }
      }
    }

    void pollStatus()
    const intervalId = window.setInterval(() => void pollStatus(), 5000)
    return () => {
      active = false
      window.clearInterval(intervalId)
    }
  }, [open, pendingSignupId, paymentState, onPaymentSuccess])

  const isProcessing = paymentState === "starting"
  const canStartPayment =
    !!customerName.trim() &&
    !!phone.trim() &&
    !!signupData &&
    !isProcessing &&
    paymentState !== "pending"

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="max-h-[85vh] w-[90vw] overflow-y-auto sm:max-w-md">
        <AlertDialogHeader>
          <AlertDialogTitle>Finaliser votre inscription</AlertDialogTitle>
        </AlertDialogHeader>

        <div className="space-y-5">
          <div className="space-y-2">
            <p className="text-sm font-medium">Forfait professionnel</p>
            <div className="grid grid-cols-3 gap-2">
              {(Object.entries(PRICING) as [PlanCode, (typeof PRICING)[PlanCode]][]).map(
                ([planCode, plan]) => (
                  <button
                    key={planCode}
                    type="button"
                    aria-pressed={selectedPlan === planCode}
                    onClick={() => setSelectedPlan(planCode)}
                    disabled={paymentState === "pending"}
                    className={`rounded-lg border p-3 text-left transition-colors ${
                      selectedPlan === planCode
                        ? "border-primary bg-primary/5"
                        : "border-input hover:bg-muted"
                    }`}
                  >
                    <span className="block text-sm font-semibold">
                      {plan.label}
                    </span>
                    <span className="mt-1 block text-sm">
                      {plan.price.toLocaleString("fr-FR")} FCFA
                    </span>
                    <span className="mt-1 block text-xs text-muted-foreground">
                      {plan.duration}
                    </span>
                  </button>
                )
              )}
            </div>
          </div>

          <div className="space-y-3 rounded-lg border p-3">
            <div className="flex items-center gap-3">
              <img
                src={airtelImg}
                alt="Airtel Money"
                className="h-10 w-auto"
              />
              <div>
                <p className="font-medium">Airtel Money Gabon</p>
                <p className="text-xs text-muted-foreground">
                  Format : 0XX XX XX XX ou +241 XX XX XX XX (sans le 0 après
                  +241). En Sandbox, un numéro finissant par 1 simule un refus ;
                  utilisez un numéro de test finissant par 0 pour simuler un
                  succès.
                </p>
              </div>
            </div>
            <Input
              id="payment-customer-name"
              autoComplete="name"
              placeholder="Nom et prénom du payeur"
              value={customerName}
              onChange={(event) => setCustomerName(event.target.value)}
              disabled={paymentState === "pending"}
            />
            <Label htmlFor="payment-phone">Numéro Airtel Money du payeur</Label>
            <Input
              id="payment-phone"
              type="tel"
              autoComplete="tel"
              placeholder="0XX XX XX XX ou +241 XX XX XX XX"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              disabled={paymentState === "pending"}
            />
          </div>

          {paymentState === "pending" && (
            <div className="space-y-2 rounded-lg bg-muted p-3 text-sm">
              <p>
                Paiement en attente de confirmation. Validez la demande Airtel
                Money sur votre téléphone.
              </p>
              {paymentId && (
                <p className="break-all text-xs text-muted-foreground">
                  Référence : {paymentId}
                </p>
              )}
              {checkoutUrl && (
                <a
                  href={checkoutUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block text-primary underline"
                >
                  Ouvrir la page de paiement
                </a>
              )}
              {instructions && (
                <pre className="max-h-32 overflow-auto whitespace-pre-wrap text-xs">
                  {instructions}
                </pre>
              )}
            </div>
          )}

          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
        </div>

        <AlertDialogFooter className="flex flex-col gap-2 sm:flex-row">
          <AlertDialogCancel
            onClick={() => onOpenChange(false)}
            className="w-full sm:w-auto"
          >
            Fermer
          </AlertDialogCancel>
          {paymentState !== "pending" && (
            <Button
              onClick={handlePayment}
              disabled={!canStartPayment}
              className="w-full sm:w-auto"
            >
              {isProcessing
                ? "Connexion à SasPay..."
                : paymentState === "failed"
                  ? "Réessayer le paiement"
                  : `Payer ${currentPlan.price.toLocaleString("fr-FR")} FCFA`}
            </Button>
          )}
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
