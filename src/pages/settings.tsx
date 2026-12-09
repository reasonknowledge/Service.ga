import { type ChangeEvent, type FormEvent, useRef, useState } from "react"
import { motion } from "motion/react"
import { Camera, Mail, MapPin, Phone, User } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"

export interface SettingsUser {
  name: string
  email: string
  phone?: string
  location?: string
  photo?: string
  role: "client" | "professional"
}

interface SettingsProps {
  user: SettingsUser
  onSave: (user: SettingsUser) => void
  onBack: () => void
}

export default function Settings({ user, onSave, onBack }: SettingsProps) {
  const [draft, setDraft] = useState<SettingsUser>(user)
  const [photoPreview, setPhotoPreview] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const initials = draft.name
    .split(" ")
    .filter(Boolean)
    .map((name) => name[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onSave(draft)
  }

  function updateField(field: keyof SettingsUser, value: string) {
    setDraft((current) => ({ ...current, [field]: value }))
  }

  function handlePhotoChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setPhotoPreview(reader.result)
        setDraft((current) => ({ ...current, photo: reader.result as string }))
      }
    }
    reader.readAsDataURL(file)
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-3xl border border-neutral-200/80 bg-white shadow-[0_12px_40px_rgba(15,23,42,0.04)] dark:border-neutral-800 dark:bg-neutral-900"
    >
      <div className="border-b border-neutral-100 px-5 py-5 sm:px-7 dark:border-neutral-800">
        <h2 className="text-xl font-bold text-neutral-950 dark:text-white">Paramètres</h2>
        <p className="mt-1 text-sm text-neutral-500">Modifiez vos coordonnées personnelles</p>
      </div>

      <form onSubmit={handleSubmit} className="p-5 sm:p-7">
        <div className="mb-7 flex items-center gap-4">
          <div className="relative">
            <Avatar className="h-24 w-24 rounded-full border-3 border-neutral-100 shadow-sm dark:border-neutral-800">
              <AvatarImage src={photoPreview || draft.photo} />
              <AvatarFallback className="rounded-full bg-emerald-600 text-xl font-bold text-white">
                {initials}
              </AvatarFallback>
            </Avatar>
            <button
              type="button"
              aria-label="Changer la photo"
              onClick={() => fileInputRef.current?.click()}
              className="absolute -right-0.5 -bottom-1 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-neutral-950 text-white shadow-md dark:border-neutral-900 dark:bg-white dark:text-neutral-950"
            >
              <Camera className="h-4 w-4" />
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handlePhotoChange}
            />
          </div>
          <div className="min-w-0">
            <h3 className="truncate text-lg font-bold text-neutral-950 dark:text-white">{draft.name}</h3>
            <span className="mt-2 inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold capitalize text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
              {draft.role === "professional" ? "Professionnel" : "Client"}
            </span>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block rounded-2xl border border-neutral-100 p-4 dark:border-neutral-800">
            <span className="mb-2 flex items-center gap-2 text-xs text-neutral-400">
              <Mail className="h-4 w-4" /> Adresse email
            </span>
            <input
              type="email"
              value={draft.email}
              onChange={(event) => updateField("email", event.target.value)}
              className="h-11 w-full rounded-xl border border-neutral-200 bg-white px-3 text-sm text-neutral-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
              required
            />
          </label>

          <label className="block rounded-2xl border border-neutral-100 p-4 dark:border-neutral-800">
            <span className="mb-2 flex items-center gap-2 text-xs text-neutral-400">
              <Phone className="h-4 w-4" /> Téléphone
            </span>
            <input
              type="tel"
              value={draft.phone || ""}
              onChange={(event) => updateField("phone", event.target.value)}
              className="h-11 w-full rounded-xl border border-neutral-200 bg-white px-3 text-sm text-neutral-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
            />
          </label>

          <label className="block rounded-2xl border border-neutral-100 p-4 sm:col-span-2 dark:border-neutral-800">
            <span className="mb-2 flex items-center gap-2 text-xs text-neutral-400">
              <MapPin className="h-4 w-4" /> Localisation
            </span>
            <input
              type="text"
              value={draft.location || ""}
              onChange={(event) => updateField("location", event.target.value)}
              className="h-11 w-full rounded-xl border border-neutral-200 bg-white px-3 text-sm text-neutral-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
            />
          </label>

          <div className="rounded-2xl border border-neutral-100 p-4 sm:col-span-2 dark:border-neutral-800">
            <div className="flex items-center gap-2 text-xs text-neutral-400">
              <User className="h-4 w-4" /> Nom complet
            </div>
            <p className="mt-2 text-sm font-semibold text-neutral-900 dark:text-white">{draft.name}</p>
          </div>
        </div>

        <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button type="button" variant="outline" className="rounded-xl" onClick={onBack}>
            Retour
          </Button>
          <Button type="submit" className="rounded-xl bg-neutral-950 text-white dark:bg-white dark:text-neutral-950">
            Enregistrer les modifications
          </Button>
        </div>
      </form>
    </motion.section>
  )
}


