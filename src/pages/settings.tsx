import {
  type ChangeEvent,
  type FormEvent,
  useEffect,
  useRef,
  useState,
} from "react"
import { motion } from "motion/react"
import {
  Banknote,
  CalendarDays,
  Camera,
  Mail,
  MapPin,
  Phone,
  Trash2,
  User,
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { DAYS, QUARTIERS, WILAYAS } from "@/data/data-signup"

export interface SettingsUser {
  name: string
  email: string
  phone?: string
  location?: string
  city?: string
  neighborhood?: string
  price?: string
  disponibility?: string
  photo?: string
  role: "client" | "professional" | "admin"
}

interface SettingsProps {
  user: SettingsUser
  onSave: (user: SettingsUser) => Promise<void>
  onDelete: () => Promise<void>
  onBack: () => void
}

function getSelectedDays(disponibility?: string): string[] {
  const normalized = (disponibility ?? "").toLowerCase()
  if (
    normalized.includes("7j/7") ||
    normalized.includes("7 jours") ||
    normalized.includes("tous les jours")
  ) {
    return DAYS.map((day) => day.id)
  }

  const rangeMatch = normalized.match(
    /(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)\s+(?:au|à)\s+(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)/
  )
  if (rangeMatch) {
    const firstDay = DAYS.findIndex((day) => day.id === rangeMatch[1])
    const lastDay = DAYS.findIndex((day) => day.id === rangeMatch[2])
    if (firstDay >= 0 && lastDay >= 0) {
      return firstDay <= lastDay
        ? DAYS.slice(firstDay, lastDay + 1).map((day) => day.id)
        : [
            ...DAYS.slice(firstDay),
            ...DAYS.slice(0, lastDay + 1),
          ].map((day) => day.id)
    }
  }

  const savedDays = new Set(
    normalized.split(/[,;|]+/).map((day) => day.trim())
  )
  return DAYS.filter(
    (day) =>
      savedDays.has(day.id) || savedDays.has(day.label.toLowerCase())
  ).map((day) => day.id)
}

function getNeighborhoodOptions(city?: string): string[] {
  const entry = Object.entries(QUARTIERS).find(([name]) => name === city)
  return entry ? [...entry[1]] : []
}

export default function Settings({
  user,
  onSave,
  onDelete,
  onBack,
}: SettingsProps) {
  const [draft, setDraft] = useState<SettingsUser>(user)
  const [selectedDays, setSelectedDays] = useState(
    () => new Set(getSelectedDays(user.disponibility))
  )
  const [isCustomNeighborhood, setIsCustomNeighborhood] = useState(() => {
    const options = getNeighborhoodOptions(user.city)
    return Boolean(
      user.neighborhood && !options.includes(user.neighborhood)
    )
  })
  const [photoPreview, setPhotoPreview] = useState<string | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const neighborhoodOptions = getNeighborhoodOptions(draft.city)
  const cityOptions =
    draft.city && !WILAYAS.some((city) => city === draft.city)
      ? [draft.city, ...WILAYAS]
      : [...WILAYAS]

  useEffect(() => {
    setDraft(user)
    setSelectedDays(new Set(getSelectedDays(user.disponibility)))
    const options = getNeighborhoodOptions(user.city)
    setIsCustomNeighborhood(
      Boolean(user.neighborhood && !options.includes(user.neighborhood))
    )
    setPhotoPreview(null)
  }, [user])

  const initials = draft.name
    .split(" ")
    .filter(Boolean)
    .map((name) => name[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSaving(true)
    setError(null)

    try {
      const disponibility =
        DAYS.filter((day) => selectedDays.has(day.id))
          .map((day) => day.id)
          .join(", ") || "Non précisée"
      await onSave({ ...draft, disponibility })
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "Impossible d’enregistrer les paramètres."
      )
    } finally {
      setIsSaving(false)
    }
  }

  async function handleDelete() {
    setIsDeleting(true)
    setDeleteError(null)
    try {
      await onDelete()
    } catch (deleteRequestError) {
      setDeleteError(
        deleteRequestError instanceof Error
          ? deleteRequestError.message
          : "Impossible de supprimer le compte."
      )
      setIsDeleting(false)
    }
  }

  function updateField(field: keyof SettingsUser, value: string) {
    setDraft((current) => ({ ...current, [field]: value }))
  }

  function updateCity(value: string) {
    setIsCustomNeighborhood(false)
    setDraft((current) => ({
      ...current,
      city: value,
      neighborhood: current.city === value ? current.neighborhood : "",
    }))
  }

  function toggleDay(dayId: string) {
    setSelectedDays((current) => {
      const next = new Set(current)
      if (next.has(dayId)) {
        next.delete(dayId)
      } else {
        next.add(dayId)
      }
      return next
    })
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
        <p className="mt-1 text-sm text-neutral-500">
          {draft.role === "client"
            ? "Modifiez vos coordonnées et votre localisation"
            : "Modifiez vos coordonnées et les informations de votre prestation"}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="p-5 sm:p-7">
        {error && (
          <p
            role="alert"
            className="mb-5 rounded-xl bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-300"
          >
            {error}
          </p>
        )}
        <div className="mb-7 flex items-center gap-4">
          <div className="relative">
            <Avatar className="h-24 w-24 rounded-full border-3 border-neutral-100 shadow-sm dark:border-neutral-800">
              <AvatarImage src={photoPreview || draft.photo} />
              <AvatarFallback className="rounded-full bg-emerald-600 text-xl font-bold text-white">
                {initials}
              </AvatarFallback>
            </Avatar>
            {draft.role === "professional" && (
              <>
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
              </>
            )}
          </div>
          <div className="min-w-0">
            <h3 className="truncate text-lg font-bold text-neutral-950 dark:text-white">{draft.name}</h3>
            <span className="mt-2 inline-flex rounded-full bg-neutral-100 px-2.5 py-1 text-xs font-semibold capitalize text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300">
              {draft.role === "professional" ? "Professionnel" : "Client"}
            </span>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block rounded-2xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-700 dark:bg-neutral-800/60">
            <span className="mb-2 flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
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

          <label className="block rounded-2xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-700 dark:bg-neutral-800/60">
            <span className="mb-2 flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
              <Phone className="h-4 w-4" /> Téléphone
            </span>
            <input
              type="tel"
              value={draft.phone || ""}
              onChange={(event) => updateField("phone", event.target.value)}
              className="h-11 w-full rounded-xl border border-neutral-200 bg-white px-3 text-sm text-neutral-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
              required={draft.role === "client"}
            />
          </label>

          <div className="space-y-2 rounded-2xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-700 dark:bg-neutral-800/60">
            <p
              id="settings-city-label"
              className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400"
            >
              <MapPin className="h-4 w-4" /> Ville
            </p>
            <Select
              value={draft.city || ""}
              required
              onValueChange={(value) => {
                if (typeof value === "string") updateCity(value)
              }}
            >
              <SelectTrigger
                id="settings-city"
                aria-labelledby="settings-city-label"
                className="h-11 rounded-xl"
              >
                <SelectValue placeholder="Sélectionnez une ville" />
              </SelectTrigger>
              <SelectPopup alignItemWithTrigger={false}>
                {cityOptions.map((city) => (
                  <SelectItem key={city} value={city}>
                    {city}
                  </SelectItem>
                ))}
              </SelectPopup>
            </Select>
          </div>

          <div className="space-y-2 rounded-2xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-700 dark:bg-neutral-800/60">
            <p
              id="settings-neighborhood-label"
              className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400"
            >
              <MapPin className="h-4 w-4" /> Quartier
            </p>
            <Select
              value={
                isCustomNeighborhood
                  ? "__custom__"
                  : draft.neighborhood || ""
              }
              required
              disabled={!draft.city}
              onValueChange={(value) => {
                if (typeof value !== "string") return
                if (value === "__custom__") {
                  setIsCustomNeighborhood(true)
                  setDraft((current) => ({
                    ...current,
                    neighborhood:
                      current.neighborhood &&
                      !neighborhoodOptions.includes(current.neighborhood)
                        ? current.neighborhood
                        : "",
                  }))
                  return
                }

                setIsCustomNeighborhood(false)
                updateField("neighborhood", value)
              }}
            >
              <SelectTrigger
                id="settings-neighborhood"
                aria-labelledby="settings-neighborhood-label"
                className="h-11 rounded-xl"
              >
                <SelectValue placeholder="Sélectionnez un quartier" />
              </SelectTrigger>
              <SelectPopup alignItemWithTrigger={false}>
                {neighborhoodOptions.map((neighborhood) => (
                  <SelectItem key={neighborhood} value={neighborhood}>
                    {neighborhood}
                  </SelectItem>
                ))}
                <SelectItem value="__custom__">Autre quartier</SelectItem>
              </SelectPopup>
            </Select>
            {isCustomNeighborhood && (
              <input
                id="settings-custom-neighborhood"
                type="text"
                value={draft.neighborhood || ""}
                onChange={(event) =>
                  updateField("neighborhood", event.target.value)
                }
                placeholder="Saisissez le quartier"
                aria-label="Autre quartier"
                className="h-11 w-full rounded-xl border border-neutral-200 bg-white px-3 text-sm text-neutral-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
                required
              />
            )}
          </div>

          {draft.role === "professional" && (
            <>
              <label className="block rounded-2xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-700 dark:bg-neutral-800/60">
                <span className="mb-2 flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
                  <Banknote className="h-4 w-4" /> Prix de la prestation (FCFA)
                </span>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={draft.price || ""}
                  onChange={(event) => updateField("price", event.target.value)}
                  className="h-11 w-full rounded-xl border border-neutral-200 bg-white px-3 text-sm text-neutral-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
                  required
                />
              </label>

              <fieldset className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4 sm:col-span-2 dark:border-neutral-700 dark:bg-neutral-800/60">
                <legend className="flex items-center gap-2 px-1 text-xs text-neutral-500 dark:text-neutral-400">
                  <CalendarDays className="h-4 w-4" /> Jours disponibles
                </legend>
                <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-4">
                  {DAYS.map((day) => (
                    <label
                      key={day.id}
                      className="flex cursor-pointer items-center gap-2 rounded-xl border border-neutral-200 bg-white p-3 text-sm text-neutral-700 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300"
                    >
                      <input
                        type="checkbox"
                        checked={selectedDays.has(day.id)}
                        onChange={() => toggleDay(day.id)}
                        className="size-4 accent-emerald-600"
                      />
                      {day.label}
                    </label>
                  ))}
                </div>
              </fieldset>
            </>
          )}

          <label className="block rounded-2xl border border-neutral-200 bg-neutral-50 p-4 sm:col-span-2 dark:border-neutral-700 dark:bg-neutral-800/60">
            <span className="mb-2 flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
              <User className="h-4 w-4" /> Nom complet
            </span>
            {draft.role === "client" ? (
              <input
                type="text"
                value={draft.name}
                onChange={(event) => updateField("name", event.target.value)}
                className="h-11 w-full rounded-xl border border-neutral-200 bg-white px-3 text-sm text-neutral-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
                required
              />
            ) : (
              <p className="mt-2 text-sm font-semibold text-neutral-700 dark:text-neutral-300">
                {draft.name}
              </p>
            )}
          </label>
        </div>

        <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button type="button" variant="outline" className="rounded-xl" onClick={onBack}>
            Retour
          </Button>
          <Button
            type="submit"
            disabled={isSaving}
            className="rounded-xl bg-neutral-950 text-white dark:bg-white dark:text-neutral-950"
          >
            {isSaving ? "Enregistrement..." : "Enregistrer les modifications"}
          </Button>
        </div>
      </form>

      <div className="border-t border-neutral-100 px-5 py-5 sm:px-7 dark:border-neutral-800">
        <div className="flex flex-col gap-4 rounded-2xl border border-red-200 bg-red-50/70 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-red-950 dark:bg-red-950/20">
          <div>
            <h3 className="font-semibold text-red-800 dark:text-red-300">
              Supprimer mon compte
            </h3>
            <p className="mt-1 text-sm text-red-700/80 dark:text-red-300/80">
              Cette action est définitive et vous déconnectera.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setDeleteError(null)
              setIsDeleteDialogOpen(true)
            }}
            className="shrink-0 border-red-300 text-red-700 hover:bg-red-100 hover:text-red-800 dark:border-red-900 dark:text-red-300 dark:hover:bg-red-950"
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Supprimer le compte
          </Button>
        </div>
      </div>

      <AlertDialog
        open={isDeleteDialogOpen}
        onOpenChange={(open) => {
          if (!isDeleting) setIsDeleteDialogOpen(open)
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Confirmer la suppression du compte
            </AlertDialogTitle>
            <AlertDialogDescription>
              {draft.role === "professional"
                ? "Votre profil professionnel et son compte de connexion seront supprimés définitivement. La suppression sera refusée si des réservations ou des abonnements doivent être conservés."
                : "Votre compte client sera supprimé définitivement. Cette action ne peut pas être annulée."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          {deleteError && (
            <p role="alert" className="px-6 text-sm text-destructive">
              {deleteError}
            </p>
          )}
          <AlertDialogFooter>
            <Button
              type="button"
              variant="outline"
              disabled={isDeleting}
              onClick={() => setIsDeleteDialogOpen(false)}
            >
              Annuler
            </Button>
            <Button
              type="button"
              disabled={isDeleting}
              onClick={() => void handleDelete()}
              className="bg-red-600 text-white hover:bg-red-700"
            >
              {isDeleting ? "Suppression..." : "Supprimer définitivement"}
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </motion.section>
  )
}


