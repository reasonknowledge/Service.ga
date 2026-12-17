"use client"

import { useState } from "react"
import { motion } from "motion/react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Eye, EyeOff, Phone } from "lucide-react"
import { Link, useNavigate } from "react-router-dom"
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { apiEndpoints } from "@/config/api"
import { QUARTIERS, WILAYAS } from "@/data/data-signup"

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

export function SignupUser() {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isCustomNeighborhood, setIsCustomNeighborhood] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    telephone: "",
    city: "",
    neighborhood: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch(apiEndpoints.auth.registerClient, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          password: formData.password,
          telephone: formData.telephone.trim(),
          city: formData.city,
          neighborhood: formData.neighborhood.trim(),
        }),
      })
      const responseText = await response.text()
      let payload: unknown = null
      try {
        payload = JSON.parse(responseText)
      } catch {
        if (response.ok) {
          throw new Error("Le serveur a renvoyé une réponse d’inscription invalide.")
        }
      }
      if (!response.ok) {
        throw new Error(
          isRecord(payload) && typeof payload.message === "string"
            ? payload.message
            : `Impossible de créer le compte (HTTP ${response.status}).`
        )
      }

      navigate("/signin", {
        replace: true,
        state: {
          verificationRequired: true,
          email: formData.email.trim(),
        },
      })
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Impossible de créer le compte client."
      )
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-gray-50 to-gray-100 px-4 py-8 dark:from-neutral-900 dark:to-neutral-800">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="rounded-2xl bg-white p-6 shadow-xl dark:bg-neutral-900">
          <div className="mb-6 text-center">
            <h1 className="mb-2 text-2xl font-bold text-gray-900 dark:text-white">
              Créer un compte client
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Rejoignez-nous gratuitement et accédez à tous nos services
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3">
            {error && (
              <p
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300"
              >
                {error}
              </p>
            )}
            {/* Nom */}
            <div className="space-y-1">
              <Label htmlFor="name">Nom d'utilisateur</Label>
              <Input
                id="name"
                type="text"
                placeholder="Votre nom"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
              />
            </div>

            {/* Email */}
            <div className="space-y-1">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="votre@email.com"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                required
              />
            </div>

            {/* Téléphone */}
            <div className="space-y-1">
              <Label htmlFor="telephone">Téléphone</Label>
              <div className="relative">
                <Phone
                  size={16}
                  className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
                />
                <Input
                  id="telephone"
                  type="tel"
                  placeholder="+241 XX XX XX XX"
                  value={formData.telephone}
                  onChange={(e) =>
                    setFormData({ ...formData, telephone: e.target.value })
                  }
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <Label htmlFor="client-city">Ville</Label>
              <Select
                value={formData.city}
                required
                onValueChange={(value) => {
                  if (typeof value !== "string") return
                  setFormData((current) => ({
                    ...current,
                    city: value,
                    neighborhood: "",
                  }))
                  setIsCustomNeighborhood(false)
                }}
              >
                <SelectTrigger id="client-city" className="w-full">
                  <SelectValue placeholder="Sélectionnez une ville" />
                </SelectTrigger>
                <SelectPopup alignItemWithTrigger={false}>
                  {WILAYAS.map((city) => (
                    <SelectItem key={city} value={city}>
                      {city}
                    </SelectItem>
                  ))}
                </SelectPopup>
              </Select>
            </div>

            <div className="space-y-1">
              <Label htmlFor="client-neighborhood">Quartier</Label>
              <Select
                value={
                  isCustomNeighborhood
                    ? "__custom__"
                    : formData.neighborhood
                }
                required
                disabled={!formData.city}
                onValueChange={(value) => {
                  if (typeof value !== "string") return
                  if (value === "__custom__") {
                    setIsCustomNeighborhood(true)
                    setFormData((current) => ({
                      ...current,
                      neighborhood: "",
                    }))
                    return
                  }
                  setIsCustomNeighborhood(false)
                  setFormData((current) => ({
                    ...current,
                    neighborhood: value,
                  }))
                }}
              >
                <SelectTrigger
                  id="client-neighborhood"
                  className="w-full"
                >
                  <SelectValue placeholder="Sélectionnez un quartier" />
                </SelectTrigger>
                <SelectPopup alignItemWithTrigger={false}>
                  {(QUARTIERS[formData.city] ?? []).map((neighborhood) => (
                    <SelectItem key={neighborhood} value={neighborhood}>
                      {neighborhood}
                    </SelectItem>
                  ))}
                  <SelectItem value="__custom__">Autre quartier</SelectItem>
                </SelectPopup>
              </Select>
              {isCustomNeighborhood && (
                <Input
                  id="client-custom-neighborhood"
                  value={formData.neighborhood}
                  onChange={(event) =>
                    setFormData((current) => ({
                      ...current,
                      neighborhood: event.target.value,
                    }))
                  }
                  placeholder="Saisissez votre quartier"
                  required
                  maxLength={100}
                />
              )}
            </div>

            {/* Mot de passe */}
            <div className="space-y-1">
              <Label htmlFor="password">Mot de passe</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  required
                  minLength={8}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <Button
              className="w-full"
              type="submit"
              variant="default"
              disabled={isLoading}
            >
              {isLoading ? "Création du compte..." : "Créer mon compte client"}
            </Button>
          </form>

          {/* Footer */}
          <div className="mt-4 text-center text-sm text-gray-500 dark:text-gray-400">
            Déjà un compte ?{" "}
            <Link
              to="/signin"
              state={{
                ...(isRecord(location.state) ? location.state : {}),
                role: "client",
              }}
              className="font-medium text-black hover:text-gray-700"
            >
              Se connecter
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
