import { useState } from "react"
import { Link, useNavigate, useSearchParams } from "react-router-dom"
import { apiEndpoints } from "@/config/api"
import { motion } from "motion/react"
import {
  Check,
  User,
  Lock,
  Phone,
  Mail,
  Wrench,
  Zap,
  Paintbrush,
  Banknote,
  Briefcase,
  MapPin,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectPopup,
  SelectItem,
} from "@/components/ui/select"
import SingleImageUpload from "@/components/originui/comp-546"
import SignupModal from "@/components/comons/signup-modal"
import {
  DAYS,
  GENDERS,
  WILAYAS,
  QUARTIERS,
  CATEGORIES,
} from "@/data/data-signup"

const fadeUp = (i: number) =>
  ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { delay: 0.15 + i * 0.07, duration: 0.45, ease: "easeOut" },
  }) as const

export function Signup() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  // Récupérer les paramètres d'URL après paiement
  const planFromUrl = searchParams.get("plan")
  const paymentStatus = searchParams.get("payment")
  const phoneFromUrl = searchParams.get("phone")

  const [days, setDays] = useState<Record<string, boolean>>({})
  const [selectedWilaya, setSelectedWilaya] = useState<string>("")
  const [selectedGender, setSelectedGender] = useState<string>("")
  const [selectedCity, setSelectedCity] = useState<string>("")
  const [selectedCategory, setSelectedCategory] = useState<string>("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [profilePhoto, setProfilePhoto] = useState<File | null>(null)

  // État pour la modal de paiement
  const [modalOpen, setModalOpen] = useState(false)
  const [pendingFormData, setPendingFormData] = useState<FormData | null>(null)

  // Pré-remplir le téléphone depuis l'URL
  const [phoneNumber, setPhoneNumber] = useState<string>(phoneFromUrl || "")

  // Fonction pour soumettre les données après paiement réussi
  const submitFormData = async (
    formData: FormData,
    plan: string,
    transactionRef: string
  ) => {
    setLoading(true)
    try {
      // Ajouter les infos de paiement
      formData.set("payment_status", "verified")
      formData.set("transaction_ref", transactionRef)
      formData.set("subscription_plan", plan)

      // Debug: voir ce qui est envoyé
      console.log("Email envoyé:", formData.get("email"))

      const response = await fetch(apiEndpoints.professionals.register, {
        method: "POST",
        body: formData,
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Erreur lors de l'inscription")
      }

      // Succès - rediriger vers la page de services dédiée à la catégorie choisie
      navigate(`/services/${selectedCategory}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue")
    } finally {
      setLoading(false)
    }
  }

  // Gestion du succès du paiement
  const handlePaymentSuccess = (plan: string, transactionRef: string) => {
    if (pendingFormData) {
      submitFormData(pendingFormData, plan, transactionRef)
    }
  }

  const toggleDay = (id: string) =>
    setDays((prev) => ({ ...prev, [id]: !prev[id] }))

  const toggleAllDays = (checked: boolean) => {
    const newDays: Record<string, boolean> = {}
    DAYS.forEach((day) => {
      newDays[day.id] = checked
    })
    setDays(newDays)
  }

  const allDaysSelected = DAYS.every((day) => days[day.id])

  return (
    <div className="flex min-h-[calc(100vh-64px)] w-full rounded-xl">
      {/* Left panel — Immersive visual (hidden on mobile) */}
      <div className="relative hidden w-1/2 overflow-hidden lg:block">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/lading.png)" }}
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-linear-to-br from-gray-900/90 via-neutral-800/85 to-black/95" />

        {/* Animated floating shapes */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[15%] left-[10%] h-32 w-32 rounded-full bg-white/5 backdrop-blur-sm"
        />
        <motion.div
          animate={{
            y: [0, 15, 0],
            rotate: [0, -5, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute right-[15%] bottom-[25%] h-48 w-48 rounded-2xl bg-white/5 backdrop-blur-sm"
        />
        <motion.div
          animate={{
            y: [0, 10, 0],
            x: [0, -10, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute top-[50%] right-[30%] h-20 w-20 rounded-full bg-white/5 backdrop-blur-sm"
        />

        {/* Content */}
        <div className="relative z-10 flex h-full flex-col justify-between p-12">
          {/* Top — Branding */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <h1 className="font-roboto text-3xl font-bold text-white">
              Services<span className="text-blue-200">.ga</span>
            </h1>
            <p className="mt-1 text-sm text-blue-100/70">
              Votre plateforme de services
            </p>
          </motion.div>

          {/* Center — Tagline */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="max-w-md"
          >
            <h2 className="font-roboto text-4xl leading-tight font-bold text-white">
              Trouvez le{" "}
              <span className="bg-linear-to-r from-blue-200 to-violet-200 bg-clip-text text-transparent">
                professionnel idéal
              </span>{" "}
              pour vos besoins
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-blue-100/80">
              Électricien, maçon, plombier, peintre... Des milliers de
              professionnels vérifiés à votre service.
            </p>
          </motion.div>

          {/* Bottom — Trust badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="flex gap-6"
          >
            {[
              { icon: Wrench, label: "500+ Pros" },
              { icon: Zap, label: "Réponse rapide" },
              { icon: Paintbrush, label: "Multi-services" },
            ].map(({ icon: Icon, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + i * 0.15, duration: 0.5 }}
                className="flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 backdrop-blur-md"
              >
                <Icon className="h-4 w-4 text-blue-200" />
                <span className="text-sm font-medium text-white">{label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Right panel — Signup form */}
      <div className="relative flex w-full items-center justify-center bg-background lg:w-1/2">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(59,130,246,0.04),transparent_50%)]" />

        <div className="relative z-10 w-full max-w-lg px-6 py-10">
          {/* Header avec badge de paiement si applicable */}
          <motion.div {...fadeUp(0)} className="mb-8 text-center">
            <h2 className="font-roboto text-2xl font-bold text-foreground">
              Créer un compte
            </h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Rejoignez la communauté des professionnels
            </p>
            {paymentStatus === "verified" && (
              <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-green-100 px-3 py-1.5 text-sm font-medium text-green-700 dark:bg-green-900/30 dark:text-green-400">
                <Check className="h-4 w-4" />
                Paiement {planFromUrl || "Pro"} confirmé
              </div>
            )}
          </motion.div>

          <form
            className="space-y-5"
            onSubmit={async (e) => {
              e.preventDefault()
              setError(null)

              const formData = new FormData(e.currentTarget)
              const password = formData.get("password") as string
              const confirmPassword = formData.get("confirmPassword") as string

              if (password !== confirmPassword) {
                setError("Les mots de passe ne correspondent pas")
                return
              }

              // Construire la disponibilité à partir des jours sélectionnés
              const disponibility = Object.entries(days)
                .filter(([, checked]) => checked)
                .map(([day]) => day)
                .join(", ")

              // Vérifier que tous les champs requis sont présents
              const requiredFields = {
                name: formData.get("name"),
                email: formData.get("email"),
                password: formData.get("password"),
                gender: selectedGender,
                category: selectedCategory,
                wilaya: formData.get("wilaya"),
              }

              const missingFields = Object.entries(requiredFields)
                .filter(([, value]) => !value)
                .map(([key]) => key)

              if (missingFields.length > 0) {
                setError(`Champs manquants: ${missingFields.join(", ")}`)
                return
              }

              // Ajouter les valeurs des Select manuellement
              formData.set("gender", selectedGender)
              formData.set("category", selectedCategory)
              if (selectedWilaya && QUARTIERS[selectedWilaya] && selectedCity) {
                formData.set("city", selectedCity)
              }

              // Le prix est envoyé comme nombre
              const priceValue = formData.get("price")
              if (priceValue) {
                formData.set("price", priceValue)
              }

              // Ajouter la photo de profil au FormData
              if (profilePhoto) {
                formData.set("photo", profilePhoto)
              }
              if (disponibility) {
                formData.append("disponibility", disponibility)
              }
              // Ajouter le rôle
              formData.append("role", "professional")

              // Supprimer confirmPassword et les champs de jour avant envoi
              formData.delete("confirmPassword")
              DAYS.forEach((day) => formData.delete(`day_${day.id}`))

              // Vérifier si l'email existe déjà avant d'ouvrir la modal
              const email = formData.get("email") as string
              try {
                const checkResponse = await fetch(
                  apiEndpoints.professionals.checkEmail(email)
                )
                const checkData = await checkResponse.json()

                if (checkData.exists) {
                  setError(
                    "Cet email est déjà utilisé. Veuillez vous connecter ou utiliser un autre email."
                  )
                  return
                }
              } catch (err) {
                // Si la vérification échoue, on continue quand même (la vraie soumission échouera si email existe)
                console.log("Impossible de vérifier l'email:", err)
              }

              // Stocker les données et ouvrir la modal de paiement
              setPendingFormData(formData)
              setModalOpen(true)
            }}
          >
            {/* Username */}
            <motion.div {...fadeUp(1)} className="space-y-1.5">
              <Label htmlFor="username">
                <User className="size-3.5 opacity-60" />
                Nom d'utilisateur
              </Label>
              <Input
                id="username"
                name="name"
                placeholder="ex: jean_dupont"
                required
              />
            </motion.div>

            {/* Gender select */}
            <motion.div {...fadeUp(2)} className="space-y-1.5">
              <Label>
                <User className="size-3.5 opacity-60" />
                Genre
              </Label>
              <Select
                required
                onValueChange={(v) =>
                  typeof v === "string" && setSelectedGender(v)
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionnez votre genre" />
                </SelectTrigger>
                <SelectPopup alignItemWithTrigger={false}>
                  {GENDERS.map((g) => (
                    <SelectItem key={g.value} value={g.value}>
                      {g.label}
                    </SelectItem>
                  ))}
                </SelectPopup>
              </Select>
            </motion.div>

            {/* Wilaya select */}
            <motion.div {...fadeUp(3)} className="space-y-1.5">
              <Label>
                <MapPin className="size-3.5 opacity-60" />
                Ville
              </Label>
              <Select
                name="wilaya"
                required
                onValueChange={(value) =>
                  typeof value === "string" && setSelectedWilaya(value)
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionnez votre ville" />
                </SelectTrigger>
                <SelectPopup alignItemWithTrigger={false}>
                  {WILAYAS.map((wilaya) => (
                    <SelectItem key={wilaya} value={wilaya}>
                      {wilaya}
                    </SelectItem>
                  ))}
                </SelectPopup>
              </Select>
            </motion.div>

            {/* City/Quartier - conditional: select si connus, input sinon */}
            <motion.div {...fadeUp(4)} className="space-y-1.5">
              <Label htmlFor="city">
                <MapPin className="size-3.5 opacity-60" />
                Quartier
              </Label>
              {selectedWilaya && QUARTIERS[selectedWilaya] ? (
                <Select
                  required
                  onValueChange={(v) =>
                    typeof v === "string" && setSelectedCity(v)
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionnez votre quartier" />
                  </SelectTrigger>
                  <SelectPopup alignItemWithTrigger={false}>
                    {QUARTIERS[selectedWilaya].map((quartier) => (
                      <SelectItem key={quartier} value={quartier}>
                        {quartier}
                      </SelectItem>
                    ))}
                  </SelectPopup>
                </Select>
              ) : (
                <Input
                  id="city"
                  name="city"
                  placeholder={
                    selectedWilaya
                      ? "Renseignez votre quartier"
                      : "D'abord choisissez une ville"
                  }
                  disabled={!selectedWilaya}
                  required
                />
              )}
            </motion.div>

            {/* Password + Confirm password — side by side */}
            <motion.div
              {...fadeUp(5)}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              <div className="space-y-1.5">
                <Label htmlFor="password">
                  <Lock className="size-3.5 opacity-60" />
                  Mot de passe
                </Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="••••••••"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="confirmPassword">
                  <Lock className="size-3.5 opacity-60" />
                  Confirmer
                </Label>
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  placeholder="••••••••"
                  required
                />
              </div>
            </motion.div>

            {/* Category select */}
            <motion.div {...fadeUp(6)} className="space-y-1.5">
              <Label>
                <Briefcase className="size-3.5 opacity-60" />
                Professionnel de
              </Label>
              <Select
                required
                onValueChange={(v) =>
                  typeof v === "string" && setSelectedCategory(v)
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionnez un métier" />
                </SelectTrigger>
                <SelectPopup>
                  {CATEGORIES.map((cat) => (
                    <SelectItem key={cat.value} value={cat.value}>
                      {cat.label}
                    </SelectItem>
                  ))}
                </SelectPopup>
              </Select>
            </motion.div>

            {/* Service price in CFA */}
            <motion.div {...fadeUp(7)} className="space-y-1.5">
              <Label htmlFor="price">
                <Banknote className="size-3.5 opacity-60" />
                Montant prestation du service (CFA)
              </Label>
              <Input
                id="price"
                name="price"
                type="number"
                placeholder="ex: 15 000"
                min={0}
                required
              />
            </motion.div>

            {/* Description textarea */}
            <motion.div {...fadeUp(8)} className="space-y-1.5">
              <Label htmlFor="description">
                <Briefcase className="size-3.5 opacity-60" />
                Description
              </Label>
              <Textarea
                id="description"
                name="description"
                placeholder="Décrivez vos services, expérience, etc."
                rows={4}
              />
            </motion.div>

            {/* Availability checkboxes */}
            <motion.div {...fadeUp(9)} className="space-y-2.5">
              <Label>Disponibilité</Label>

              <div className="flex flex-wrap items-center gap-2">
                <label className="flex items-center gap-2 text-sm font-medium">
                  <Checkbox
                    checked={allDaysSelected}
                    onCheckedChange={(checked) =>
                      toggleAllDays(checked === true)
                    }
                  />
                  7jrs/7
                </label>
                <span className="text-muted-foreground">|</span>
                {DAYS.map((day) => (
                  <label
                    key={day.id}
                    className="flex items-center gap-2 text-sm"
                  >
                    <Checkbox
                      checked={!!days[day.id]}
                      onCheckedChange={() => toggleDay(day.id)}
                      name={`day_${day.id}`}
                    />
                    {day.label}
                  </label>
                ))}
              </div>
            </motion.div>

            {/* Phone + Email — side by side */}
            <motion.div
              {...fadeUp(10)}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              <div className="space-y-1.5">
                <Label htmlFor="telephone">
                  <Phone className="size-3.5 opacity-60" />
                  Téléphone
                </Label>
                <Input
                  id="telephone"
                  name="telephone"
                  type="tel"
                  placeholder="+241 XX XX XX XX"
                  required
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  disabled={!!phoneFromUrl}
                  className={phoneFromUrl ? "bg-gray-100 dark:bg-zinc-800" : ""}
                />
                {phoneFromUrl && (
                  <p className="text-xs text-green-600 dark:text-green-400">
                    <Check className="mr-1 inline h-3 w-3" />
                    Vérifié via paiement mobile
                  </p>
                )}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email">
                  <Mail className="size-3.5 opacity-60" />
                  Email
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="vous@exemple.com"
                  required
                  onChange={() => setError(null)}
                />
              </div>
            </motion.div>

            {/* Photo upload */}
            <motion.div {...fadeUp(11)} className="space-y-1.5">
              <Label>Photo de profil</Label>

              {/* Gender default icon preview */}
              {!profilePhoto && selectedGender && (
                <div className="flex items-center gap-3 rounded-lg border border-dashed border-input bg-muted/30 p-3">
                  <div
                    className={`relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-full ${selectedGender === "M" ? "bg-blue-100" : "bg-pink-100"}`}
                  >
                    {selectedGender === "M" ? (
                      <User className="h-10 w-10 text-blue-500" />
                    ) : (
                      <User className="h-10 w-10 text-pink-500" />
                    )}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-medium">
                      Photo par défaut (
                      {selectedGender === "M" ? "Homme" : "Femme"})
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Vous pouvez uploader votre propre photo (max 2 Mo)
                    </span>
                  </div>
                </div>
              )}

              <SingleImageUpload
                onFileChange={(file) => {
                  if (file && file.file instanceof File) {
                    setProfilePhoto(file.file)
                  } else {
                    setProfilePhoto(null)
                  }
                }}
              />
            </motion.div>

            {/* Error message */}
            {error && (
              <motion.div
                {...fadeUp(0)}
                className="rounded-lg border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive"
              >
                {error}
              </motion.div>
            )}

            {/* Submit */}
            <motion.div {...fadeUp(12)} className="pt-1">
              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={loading}
              >
                {loading ? "Création en cours..." : "Créer mon compte"}
              </Button>
            </motion.div>

            {/* Already have account */}
            <motion.div
              {...fadeUp(13)}
              className="space-y-2 text-center text-sm text-muted-foreground"
            >
              <p>
                Vous avez déjà un compte ?{" "}
                <Link
                  to="/signin"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  Se connecter
                </Link>
              </p>
              <p>
                Vous êtes client et souhaitez prendre rendez-vous ?{" "}
                <Link
                  to="/signup-user"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  Créer un compte utilisateur
                </Link>
              </p>
            </motion.div>
          </form>
        </div>
      </div>
      {/* Modal de paiement */}
      <SignupModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        onPaymentSuccess={handlePaymentSuccess}
      />
    </div>
  )
}
