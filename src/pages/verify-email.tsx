"use client"

import { useEffect, useState } from "react"
import { Link, useSearchParams } from "react-router-dom"
import { apiEndpoints } from "@/config/api"

export function VerifyEmail() {
  const [searchParams] = useSearchParams()
  const token = searchParams.get("token") ?? ""
  const [status, setStatus] = useState<"loading" | "success" | "error">(
    "loading"
  )
  const [message, setMessage] = useState("Confirmation de votre adresse e-mail...")

  useEffect(() => {
    if (!token) {
      setStatus("error")
      setMessage("Le lien de vérification est incomplet.")
      return
    }

    const controller = new AbortController()
    void fetch(apiEndpoints.auth.verifyEmail, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
      signal: controller.signal,
    })
      .then(async (response) => {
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
            responseMessage ?? "Impossible de confirmer cette adresse e-mail."
          )
        }
        setStatus("success")
        setMessage(responseMessage ?? "Votre adresse e-mail a été confirmée.")
      })
      .catch((error) => {
        if (error instanceof DOMException && error.name === "AbortError") return
        setStatus("error")
        setMessage(
          error instanceof Error
            ? error.message
            : "Impossible de confirmer cette adresse e-mail."
        )
      })

    return () => controller.abort()
  }, [token])

  return (
    <div className="flex min-h-screen items-center justify-center bg-signin px-4">
      <div className="w-full max-w-md rounded-2xl border border-border bg-card/90 p-8 text-center shadow-xl">
        <h1 className="text-2xl font-bold text-foreground">
          Vérification e-mail
        </h1>
        <p
          role={status === "error" ? "alert" : "status"}
          className={
            status === "error"
              ? "mt-4 text-destructive"
              : "mt-4 text-muted-foreground"
          }
        >
          {message}
        </p>
        {status !== "loading" && (
          <Link
            to="/signin"
            className="mt-6 block text-sm font-medium text-blue-500 hover:text-blue-600"
          >
            Aller à la connexion
          </Link>
        )}
      </div>
    </div>
  )
}
