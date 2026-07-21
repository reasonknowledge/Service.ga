"use client"

import { useState } from "react"
import { motion } from "motion/react"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Camera, Eye, EyeOff, Phone } from "lucide-react"
import { Link, useNavigate } from "react-router-dom"
import { API_BASE_URL } from "@/config/api"

export function SignupUser() {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    telephone: "",
    gender: "" as "M" | "F" | "",
    photo: null as File | null,
  })
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setFormData({ ...formData, photo: file })
      setPreviewUrl(URL.createObjectURL(file))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const submitData = new FormData()
      submitData.append("name", formData.name)
      submitData.append("email", formData.email)
      submitData.append("password", formData.password)
      submitData.append("role", "researcher")
      if (formData.gender) submitData.append("gender", formData.gender)
      if (formData.telephone) submitData.append("telephone", formData.telephone)
      if (formData.photo) submitData.append("photo", formData.photo)

      console.log("Envoi vers:", `${API_BASE_URL}/api/users/register`)
      console.log("Données:", Object.fromEntries(submitData.entries()))

      const response = await fetch(`${API_BASE_URL}/api/users/register`, {
        method: "POST",
        body: submitData,
      })

      console.log("Réponse status:", response.status)

      if (response.ok) {
        const data = await response.json()
        localStorage.setItem("user", JSON.stringify(data))
        alert("Inscription réussie !")
        navigate("/")
      } else {
        const errorText = await response.text()
        console.error("Erreur réponse:", errorText)
        alert(errorText || "Erreur lors de l'inscription")
      }
    } catch (err) {
      console.error("Erreur complète:", err)
      alert(
        `Erreur: ${err instanceof Error ? err.message : "Inconnue"}. Vérifiez que le backend tourne sur ${API_BASE_URL}`
      )
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 px-4 py-8 dark:from-neutral-900 dark:to-neutral-800">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-md"
      >
        <div className="rounded-2xl bg-white p-6 shadow-xl dark:bg-neutral-900">
          {/* Header avec photo en haut */}
          <div className="mb-6 text-center">
            {/* Photo upload - déplacé en haut */}
            <div className="mb-3 flex flex-col items-center">
              <div className="relative">
                <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-2 border-dashed border-gray-300 bg-gray-100 dark:border-gray-600 dark:bg-neutral-800">
                  {previewUrl ? (
                    <img
                      src={previewUrl}
                      alt="Preview"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <Camera size={32} className="text-gray-400" />
                  )}
                </div>
                <label
                  htmlFor="photo"
                  className="absolute right-0 bottom-0 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-black text-white shadow-lg transition-transform hover:scale-110"
                >
                  <Camera size={14} />
                </label>
                <input
                  id="photo"
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="hidden"
                />
              </div>
              <span className="mt-2 text-xs text-gray-400">
                Photo (optionnel)
              </span>
            </div>

            <h1 className="mb-2 text-2xl font-bold text-gray-900 dark:text-white">
              Créer un compte
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Rejoignez-nous gratuitement et accédez à tous nos services
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3">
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

            {/* Genre */}
            <div className="space-y-1">
              <Label htmlFor="gender">
                Genre <span className="text-gray-400">(optionnel)</span>
              </Label>
              <Select
                value={formData.gender}
                onValueChange={(value) =>
                  setFormData({ ...formData, gender: value as "M" | "F" })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionnez votre genre" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="M">Homme</SelectItem>
                  <SelectItem value="F">Femme</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Téléphone (optionnel) */}
            <div className="space-y-1">
              <Label htmlFor="telephone">
                Téléphone <span className="text-gray-400">(optionnel)</span>
              </Label>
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
                />
              </div>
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
                  minLength={6}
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
              {isLoading ? "Inscription..." : "S'inscrire gratuitement"}
            </Button>
          </form>

          {/* Footer */}
          <div className="mt-4 text-center text-sm text-gray-500 dark:text-gray-400">
            Déjà un compte ?{" "}
            <Link
              to="/signin"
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
