import { useId, useState, type FormEvent, type ReactNode } from "react"
import {
  Area,
  AreaChart,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import {
  Banknote,
  BriefcaseBusiness,
  CalendarDays,
  CreditCard,
  Lightbulb,
  Mail,
  MapPin,
  Phone,
  Plus,
  ShieldCheck,
  Trash2,
  TrendingUp,
  Users,
  UserRound,
  Venus,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { ChartContainer } from "@/components/ui/chart"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import {
  Dialog,
  DialogDescription,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  getManagementStatsForYear,
  managementDemoProfiles,
  managementDemoAdmins,
  managementYear,
  managementYears,
  managementPlanPrices,
  type ManagementDemoAdmin,
  type ManagementDemoProfile,
} from "@/data/data-management"
import { QUARTIERS, WILAYAS } from "@/data/data-signup"
import { toast } from "sonner"

type MonthlyStats = ReturnType<
  typeof getManagementStatsForYear
>["monthlyStats"][number]
type ChartKey = keyof MonthlyStats

interface ChartSeries {
  key: ChartKey
  label: string
  color: string
}

interface MetricCard {
  label: string
  value: string
  caption: string
  icon: LucideIcon
  color: string
}

const numberFormatter = new Intl.NumberFormat("fr-FR")
const currencyFormatter = new Intl.NumberFormat("fr-FR", {
  style: "currency",
  currency: "XAF",
  maximumFractionDigits: 0,
})

function formatValue(value: unknown, isCurrency: boolean): string {
  const numericValue = Number(value)
  if (!Number.isFinite(numericValue)) return "0"
  return isCurrency
    ? currencyFormatter.format(numericValue)
    : numberFormatter.format(numericValue)
}

function DashboardChart({
  title,
  description,
  series,
  data,
  stacked = false,
  currency = false,
}: {
  title: string
  description: string
  series: ChartSeries[]
  data: MonthlyStats[]
  stacked?: boolean
  currency?: boolean
}) {
  const chartId = useId().replace(/:/g, "")

  return (
    <Card className="min-w-0 overflow-hidden border-neutral-200/80 shadow-sm dark:border-neutral-800">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-72 w-full">
          <ChartContainer
            config={Object.fromEntries(
              series.map((item) => [
                item.key,
                { label: item.label, color: item.color },
              ]),
            )}
            className="h-full"
          >
            <AreaChart
              data={data}
              margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
            >
              <defs>
                {series.map((item) => (
                  <linearGradient
                    key={item.key}
                    id={`${chartId}-management-gradient-${item.key}`}
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="5%"
                      stopColor={item.color}
                      stopOpacity={0.38}
                    />
                    <stop
                      offset="95%"
                      stopColor={item.color}
                      stopOpacity={0.03}
                    />
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid
                vertical={false}
                stroke="var(--border)"
                strokeDasharray="4 4"
              />
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                tickMargin={10}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                tickFormatter={(value: number) =>
                  currency
                    ? `${numberFormatter.format(value / 1000)}k`
                    : numberFormatter.format(value)
                }
                width={currency ? 54 : 38}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: 12,
                  border: "1px solid var(--border)",
                  background: "var(--popover)",
                  color: "var(--popover-foreground)",
                }}
                formatter={(value, name) => [
                  formatValue(value, currency),
                  String(name),
                ]}
              />
              {series.map((item) => (
                <Area
                  key={item.key}
                  type="monotone"
                  dataKey={item.key}
                  name={item.label}
                  stackId={stacked ? "total" : undefined}
                  stroke={item.color}
                  strokeWidth={2}
                  fill={`url(#${chartId}-management-gradient-${item.key})`}
                  fillOpacity={1}
                  activeDot={{ r: 4, strokeWidth: 0 }}
                />
              ))}
            </AreaChart>
          </ChartContainer>
        </div>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
          {series.map((item) => (
            <div key={item.key} className="flex items-center gap-2 text-xs">
              <span
                aria-hidden="true"
                className="size-2.5 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-muted-foreground">{item.label}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

function Metric({
  label,
  value,
  caption,
  icon: Icon,
  color,
}: MetricCard) {
  return (
    <Card className="border-neutral-200/80 shadow-sm dark:border-neutral-800">
      <CardContent className="flex items-start justify-between gap-3 p-5">
        <div className="min-w-0">
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="mt-2 text-2xl font-bold tracking-tight">
            {value}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">{caption}</p>
        </div>
        <div
          className="flex size-11 shrink-0 items-center justify-center rounded-2xl"
          style={{ backgroundColor: `${color}18`, color }}
        >
          <Icon className="size-5" />
        </div>
      </CardContent>
    </Card>
  )
}

type ProfileFilter = "all" | ManagementDemoProfile["role"]

interface ProfileDraft {
  name: string
  email: string
  phone: string
  city: string
  neighborhood: string
  role: ManagementDemoProfile["role"]
  specialty: string
}

const emptyProfileDraft: ProfileDraft = {
  name: "",
  email: "",
  phone: "",
  city: "",
  neighborhood: "",
  role: "client",
  specialty: "",
}

function ProfileCard({
  profile,
  onDelete,
}: {
  profile: ManagementDemoProfile
  onDelete: (profile: ManagementDemoProfile) => void
}) {
  const initials = profile.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase()
  const isProfessional = profile.role === "professional"

  return (
    <article className="flex flex-col justify-between gap-5 rounded-2xl border border-neutral-200/80 bg-card p-5 shadow-sm dark:border-neutral-800 sm:flex-row sm:items-center">
      <div className="flex min-w-0 items-start gap-4">
        <div
          aria-hidden="true"
          className={`flex size-12 shrink-0 items-center justify-center rounded-2xl text-sm font-bold ${
            isProfessional
              ? "bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300"
              : "bg-cyan-100 text-cyan-700 dark:bg-cyan-950 dark:text-cyan-300"
          }`}
        >
          {initials}
        </div>
        <div className="min-w-0 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="truncate font-semibold">{profile.name}</h3>
            <Badge variant={isProfessional ? "secondary" : "info"}>
              {isProfessional ? "Professionnel" : "Client"}
            </Badge>
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Mail className="size-3.5" />
              {profile.email}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Phone className="size-3.5" />
              {profile.phone}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3.5" />
              {profile.city}, {profile.neighborhood}
            </span>
            {profile.specialty && (
              <span className="inline-flex items-center gap-1.5">
                <BriefcaseBusiness className="size-3.5" />
                {profile.specialty}
              </span>
            )}
          </div>
          <p className="text-xs text-muted-foreground">
            Inscrit le {profile.joinedAt}
          </p>
        </div>
      </div>
      <Button
        type="button"
        variant="destructive-outline"
        size="sm"
        className="shrink-0"
        onClick={() => onDelete(profile)}
      >
        <Trash2 />
        Supprimer
      </Button>
    </article>
  )
}

function ProfilesTab() {
  const [profiles, setProfiles] = useState(managementDemoProfiles)
  const [filter, setFilter] = useState<ProfileFilter>("all")
  const [cityFilter, setCityFilter] = useState("all")
  const [neighborhoodFilter, setNeighborhoodFilter] = useState("all")
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [draft, setDraft] = useState<ProfileDraft>(emptyProfileDraft)
  const [formError, setFormError] = useState<string | null>(null)
  const [profileToDelete, setProfileToDelete] =
    useState<ManagementDemoProfile | null>(null)

  const availableCities = [...new Set(profiles.map((profile) => profile.city))]
    .sort((first, second) => first.localeCompare(second, "fr-FR"))
  const availableNeighborhoods = [
    ...new Set(
      profiles
        .filter((profile) => cityFilter === "all" || profile.city === cityFilter)
        .map((profile) => profile.neighborhood)
    ),
  ].sort((first, second) => first.localeCompare(second, "fr-FR"))
  const filteredProfiles = profiles.filter((profile) => {
    const matchesRole = filter === "all" || profile.role === filter
    const matchesCity = cityFilter === "all" || profile.city === cityFilter
    const matchesNeighborhood =
      neighborhoodFilter === "all" ||
      profile.neighborhood === neighborhoodFilter
    return matchesRole && matchesCity && matchesNeighborhood
  })
  const clientCount = profiles.filter(
    (profile) => profile.role === "client"
  ).length
  const professionalCount = profiles.length - clientCount

  function handleCreateProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormError(null)

    const email = draft.email.trim()
    if (
      profiles.some(
        (profile) => profile.email.toLocaleLowerCase("fr-FR") === email.toLocaleLowerCase("fr-FR")
      )
    ) {
      setFormError("Cette adresse e-mail est déjà utilisée dans la démonstration.")
      return
    }

    const nextId =
      profiles.reduce((highestId, profile) => Math.max(highestId, profile.id), 0) +
      1
    const newProfile: ManagementDemoProfile = {
      id: nextId,
      name: draft.name.trim(),
      email,
      phone: draft.phone.trim(),
      city: draft.city.trim(),
      neighborhood: draft.neighborhood.trim(),
      role: draft.role,
      joinedAt: new Intl.DateTimeFormat("fr-FR").format(new Date()),
      ...(draft.role === "professional" && {
        specialty: draft.specialty.trim(),
      }),
    }

    setProfiles((current) => [newProfile, ...current])
    setDraft(emptyProfileDraft)
    setIsAddOpen(false)
    toast.success("Profil ajouté à la démonstration.")
  }

  function confirmDeleteProfile() {
    if (!profileToDelete) return
    setProfiles((current) =>
      current.filter((profile) => profile.id !== profileToDelete.id)
    )
    toast.success("Profil supprimé de la démonstration.")
    setProfileToDelete(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-2xl font-bold tracking-tight">Utilisateurs</h2>
            <Badge variant="warning">Démonstration · non persistante</Badge>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            Profils fictifs pour prévisualiser la gestion des clients et des
            professionnels.
          </p>
        </div>
        <Button type="button" onClick={() => setIsAddOpen(true)}>
          <Plus />
          Ajouter un profil
        </Button>
      </div>

      <section
        aria-label="Résumé des profils de démonstration"
        className="grid gap-3 sm:grid-cols-3"
      >
        <Metric
          label="Profils"
          value={numberFormatter.format(profiles.length)}
          caption="Total dans cette démonstration"
          icon={Users}
          color="#2563eb"
        />
        <Metric
          label="Clients"
          value={numberFormatter.format(clientCount)}
          caption="Comptes clients fictifs"
          icon={UserRound}
          color="#0891b2"
        />
        <Metric
          label="Professionnels"
          value={numberFormatter.format(professionalCount)}
          caption="Profils professionnels fictifs"
          icon={BriefcaseBusiness}
          color="#7c3aed"
        />
      </section>

      <Card className="border-neutral-200/80 shadow-sm dark:border-neutral-800">
        <CardContent className="grid gap-3 p-4 sm:grid-cols-3 sm:p-5">
          <label className="flex flex-col gap-1.5 text-sm font-medium">
            Type
            <select
              aria-label="Filtrer par type de profil"
              className="h-9 rounded-lg border border-input bg-background px-3 font-normal text-foreground shadow-xs outline-none focus-visible:ring-2 focus-visible:ring-ring"
              value={filter}
              onChange={(event) =>
                setFilter(event.target.value as ProfileFilter)
              }
            >
              <option value="all">Tous</option>
              <option value="client">Clients</option>
              <option value="professional">Professionnels</option>
            </select>
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-medium">
            Ville
            <select
              aria-label="Filtrer par ville"
              className="h-9 rounded-lg border border-input bg-background px-3 font-normal text-foreground shadow-xs outline-none focus-visible:ring-2 focus-visible:ring-ring"
              value={cityFilter}
              onChange={(event) => {
                setCityFilter(event.target.value)
                setNeighborhoodFilter("all")
              }}
            >
              <option value="all">Toutes les villes</option>
              {availableCities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-medium">
            Quartier
            <select
              aria-label="Filtrer par quartier"
              className="h-9 rounded-lg border border-input bg-background px-3 font-normal text-foreground shadow-xs outline-none focus-visible:ring-2 focus-visible:ring-ring"
              value={neighborhoodFilter}
              onChange={(event) => setNeighborhoodFilter(event.target.value)}
            >
              <option value="all">Tous les quartiers</option>
              {availableNeighborhoods.map((neighborhood) => (
                <option key={neighborhood} value={neighborhood}>
                  {neighborhood}
                </option>
              ))}
            </select>
          </label>
        </CardContent>
      </Card>

      <div className="space-y-3">
        {filteredProfiles.length === 0 ? (
          <Card className="border-dashed shadow-none">
            <CardContent className="py-10 text-center text-sm text-muted-foreground">
              Aucun profil ne correspond à ces filtres.
            </CardContent>
          </Card>
        ) : (
          filteredProfiles.map((profile) => (
            <ProfileCard
              key={profile.id}
              profile={profile}
              onDelete={setProfileToDelete}
            />
          ))
        )}
      </div>

      <Card className="border-sky-200 bg-sky-50/70 shadow-none dark:border-sky-900 dark:bg-sky-950/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Lightbulb className="size-4 text-amber-500" />
            Idées pour la prochaine version
          </CardTitle>
          <CardDescription>
            Améliorations possibles lorsque la gestion sera connectée au backend.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-3">
          <div className="flex gap-3 text-sm">
            <ShieldCheck className="mt-0.5 size-4 shrink-0 text-sky-700 dark:text-sky-300" />
            <span>
              <strong className="block">Vérification des profils</strong>
              <span className="text-muted-foreground">
                Valider les documents des professionnels.
              </span>
            </span>
          </div>
          <div className="flex gap-3 text-sm">
            <CalendarDays className="mt-0.5 size-4 shrink-0 text-sky-700 dark:text-sky-300" />
            <span>
              <strong className="block">Activité des comptes</strong>
              <span className="text-muted-foreground">
                Repérer les profils inactifs et les inscriptions récentes.
              </span>
            </span>
          </div>
          <div className="flex gap-3 text-sm">
            <TrendingUp className="mt-0.5 size-4 shrink-0 text-sky-700 dark:text-sky-300" />
            <span>
              <strong className="block">Export et statistiques</strong>
              <span className="text-muted-foreground">
                Exporter la liste et suivre l’évolution des profils.
              </span>
            </span>
          </div>
        </CardContent>
      </Card>

      <Dialog
        open={isAddOpen}
        onOpenChange={(open) => {
          setIsAddOpen(open)
          if (!open) setFormError(null)
        }}
      >
        <DialogPopup>
          <DialogHeader>
            <DialogTitle>Ajouter un profil de démonstration</DialogTitle>
            <DialogDescription>
              Ce profil est uniquement ajouté dans cette page et ne sera pas
              enregistré sur le serveur.
            </DialogDescription>
          </DialogHeader>
          <DialogPanel>
            <form onSubmit={handleCreateProfile} className="space-y-4">
              {formError && (
                <p role="alert" className="text-sm text-destructive">
                  {formError}
                </p>
              )}
              <div className="space-y-1.5">
                <label htmlFor="demo-profile-name" className="text-sm font-medium">
                  Nom complet
                </label>
                <Input
                  id="demo-profile-name"
                  autoComplete="name"
                  value={draft.name}
                  onChange={(event) =>
                    setDraft((current) => ({
                      ...current,
                      name: event.target.value,
                    }))
                  }
                  required
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="demo-profile-email" className="text-sm font-medium">
                  Adresse e-mail
                </label>
                <Input
                  id="demo-profile-email"
                  type="email"
                  autoComplete="email"
                  value={draft.email}
                  onChange={(event) =>
                    setDraft((current) => ({
                      ...current,
                      email: event.target.value,
                    }))
                  }
                  required
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor="demo-profile-phone" className="text-sm font-medium">
                    Téléphone
                  </label>
                  <Input
                    id="demo-profile-phone"
                    type="tel"
                    autoComplete="tel"
                    value={draft.phone}
                    onChange={(event) =>
                      setDraft((current) => ({
                        ...current,
                        phone: event.target.value,
                      }))
                    }
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="demo-profile-city" className="text-sm font-medium">
                    Ville
                  </label>
                  <select
                    id="demo-profile-city"
                    className="h-9 w-full rounded-lg border border-input bg-background px-3 text-foreground shadow-xs outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    value={draft.city}
                    onChange={(event) =>
                      setDraft((current) => ({
                        ...current,
                        city: event.target.value,
                        neighborhood: "",
                      }))
                    }
                    required
                  >
                    <option value="">Choisir une ville</option>
                    {WILAYAS.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <label
                    htmlFor="demo-profile-neighborhood"
                    className="text-sm font-medium"
                  >
                    Quartier
                  </label>
                  <select
                    id="demo-profile-neighborhood"
                    className="h-9 w-full rounded-lg border border-input bg-background px-3 text-foreground shadow-xs outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-64"
                    value={draft.neighborhood}
                    onChange={(event) =>
                      setDraft((current) => ({
                        ...current,
                        neighborhood: event.target.value,
                      }))
                    }
                    disabled={!draft.city}
                    required
                  >
                    <option value="">Choisir un quartier</option>
                    {(QUARTIERS[draft.city] ?? ["Centre-ville"]).map(
                      (neighborhood) => (
                        <option key={neighborhood} value={neighborhood}>
                          {neighborhood}
                        </option>
                      )
                    )}
                  </select>
                </div>
              </div>
              <div className="space-y-1.5">
                <label htmlFor="demo-profile-role" className="text-sm font-medium">
                  Type de profil
                </label>
                <select
                  id="demo-profile-role"
                  className="h-9 w-full rounded-lg border border-input bg-background px-3 text-foreground shadow-xs outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  value={draft.role}
                  onChange={(event) =>
                    setDraft((current) => ({
                      ...current,
                      role: event.target.value as ManagementDemoProfile["role"],
                    }))
                  }
                >
                  <option value="client">Client</option>
                  <option value="professional">Professionnel</option>
                </select>
              </div>
              {draft.role === "professional" && (
                <div className="space-y-1.5">
                  <label
                    htmlFor="demo-profile-specialty"
                    className="text-sm font-medium"
                  >
                    Métier
                  </label>
                  <Input
                    id="demo-profile-specialty"
                    value={draft.specialty}
                    onChange={(event) =>
                      setDraft((current) => ({
                        ...current,
                        specialty: event.target.value,
                      }))
                    }
                    required
                  />
                </div>
              )}
              <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsAddOpen(false)}
                >
                  Annuler
                </Button>
                <Button type="submit">Ajouter le profil</Button>
              </div>
            </form>
          </DialogPanel>
        </DialogPopup>
      </Dialog>

      <AlertDialog
        open={Boolean(profileToDelete)}
        onOpenChange={(open) => {
          if (!open) setProfileToDelete(null)
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Supprimer ce profil de démonstration ?</AlertDialogTitle>
            <AlertDialogDescription>
              {profileToDelete?.name} sera retiré de la liste de démonstration.
              Aucune donnée serveur ne sera supprimée.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setProfileToDelete(null)}
            >
              Annuler
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={confirmDeleteProfile}
            >
              Supprimer
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

interface AdminDraft {
  name: string
  email: string
}

function AdminsTab() {
  const [admins, setAdmins] = useState(managementDemoAdmins)
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [draft, setDraft] = useState<AdminDraft>({ name: "", email: "" })
  const [formError, setFormError] = useState<string | null>(null)
  const [adminToDelete, setAdminToDelete] =
    useState<ManagementDemoAdmin | null>(null)
  const secondaryAdminCount = admins.filter(
    (admin) => admin.role === "secondary"
  ).length
  const deletedAccountsTotal = admins.reduce(
    (total, admin) => total + admin.deletedAccounts,
    0
  )

  function handleCreateAdmin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormError(null)

    const email = draft.email.trim()
    if (
      admins.some(
        (admin) =>
          admin.email.toLocaleLowerCase("fr-FR") ===
          email.toLocaleLowerCase("fr-FR")
      )
    ) {
      setFormError("Cette adresse e-mail est déjà utilisée.")
      return
    }

    const nextId =
      admins.reduce((highestId, admin) => Math.max(highestId, admin.id), 0) + 1
    const newAdmin: ManagementDemoAdmin = {
      id: nextId,
      name: draft.name.trim(),
      email,
      role: "secondary",
      deletedAccounts: 0,
      status: "Actif",
    }

    setAdmins((current) => [...current, newAdmin])
    setDraft({ name: "", email: "" })
    setIsAddOpen(false)
    toast.success("Administrateur secondaire ajouté à la démonstration.")
  }

  function confirmDeleteAdmin() {
    if (!adminToDelete || adminToDelete.role !== "secondary") return
    setAdmins((current) =>
      current.filter((admin) => admin.id !== adminToDelete.id)
    )
    setAdminToDelete(null)
    toast.success("Administrateur secondaire supprimé de la démonstration.")
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-2xl font-bold tracking-tight">Admins</h2>
            <Badge variant="warning">Démonstration · non persistante</Badge>
          </div>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
            Le super-admin peut ajouter ou retirer des admins secondaires. Le
            compte principal reste protégé.
          </p>
        </div>
        <Button type="button" onClick={() => setIsAddOpen(true)}>
          <Plus />
          Ajouter un admin secondaire
        </Button>
      </div>

      <section
        aria-label="Résumé des administrateurs"
        className="grid gap-3 sm:grid-cols-3"
      >
        <Metric
          label="Administrateurs"
          value={numberFormatter.format(admins.length)}
          caption="Super-admin inclus"
          icon={Users}
          color="#2563eb"
        />
        <Metric
          label="Admins secondaires"
          value={numberFormatter.format(secondaryAdminCount)}
          caption="Comptes délégués"
          icon={ShieldCheck}
          color="#7c3aed"
        />
        <Metric
          label="Comptes supprimés"
          value={numberFormatter.format(deletedAccountsTotal)}
          caption="Actions attribuées aux admins"
          icon={Trash2}
          color="#dc2626"
        />
      </section>

      <Card className="overflow-hidden border-neutral-200/80 shadow-sm dark:border-neutral-800">
        <CardHeader className="border-b">
          <CardTitle>Liste des administrateurs</CardTitle>
          <CardDescription>
            Le super-admin principal ne peut pas être supprimé depuis ce tableau.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="w-16">N°</TableHead>
                <TableHead>Administrateur</TableHead>
                <TableHead>E-mail</TableHead>
                <TableHead>Rôle</TableHead>
                <TableHead>Comptes supprimés</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[...admins]
                .sort((first, second) => first.id - second.id)
                .map((admin) => {
                  const initials = admin.name
                    .trim()
                    .split(/\s+/)
                    .slice(0, 2)
                    .map((part) => part.charAt(0))
                    .join("")
                    .toUpperCase()
                  const isSuperAdmin = admin.role === "super"

                  return (
                    <TableRow key={admin.id}>
                      <TableCell className="font-medium">
                        {String(admin.id).padStart(3, "0")}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <span
                            aria-hidden="true"
                            className={`flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                              isSuperAdmin
                                ? "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                                : "bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-300"
                            }`}
                          >
                            {initials}
                          </span>
                          <span className="font-medium">{admin.name}</span>
                        </div>
                      </TableCell>
                      <TableCell>{admin.email}</TableCell>
                      <TableCell>
                        <Badge variant={isSuperAdmin ? "warning" : "secondary"}>
                          {isSuperAdmin ? "Super-admin" : "Admin secondaire"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {numberFormatter.format(admin.deletedAccounts)}
                      </TableCell>
                      <TableCell>
                        <Badge variant="success">{admin.status}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        {isSuperAdmin ? (
                          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                            <ShieldCheck className="size-4" />
                            Protégé
                          </span>
                        ) : (
                          <Button
                            type="button"
                            variant="destructive-outline"
                            size="icon"
                            aria-label={`Supprimer ${admin.name}`}
                            onClick={() => setAdminToDelete(admin)}
                          >
                            <Trash2 />
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  )
                })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog
        open={isAddOpen}
        onOpenChange={(open) => {
          setIsAddOpen(open)
          if (!open) setFormError(null)
        }}
      >
        <DialogPopup>
          <DialogHeader>
            <DialogTitle>Ajouter un admin secondaire</DialogTitle>
            <DialogDescription>
              Le nouvel admin sera ajouté uniquement à cette démonstration.
            </DialogDescription>
          </DialogHeader>
          <DialogPanel>
            <form onSubmit={handleCreateAdmin} className="space-y-4">
              {formError && (
                <p role="alert" className="text-sm text-destructive">
                  {formError}
                </p>
              )}
              <div className="space-y-1.5">
                <label htmlFor="demo-admin-name" className="text-sm font-medium">
                  Nom complet
                </label>
                <Input
                  id="demo-admin-name"
                  autoComplete="name"
                  value={draft.name}
                  onChange={(event) =>
                    setDraft((current) => ({
                      ...current,
                      name: event.target.value,
                    }))
                  }
                  required
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="demo-admin-email" className="text-sm font-medium">
                  Adresse e-mail
                </label>
                <Input
                  id="demo-admin-email"
                  type="email"
                  autoComplete="email"
                  value={draft.email}
                  onChange={(event) =>
                    setDraft((current) => ({
                      ...current,
                      email: event.target.value,
                    }))
                  }
                  required
                />
              </div>
              <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsAddOpen(false)}
                >
                  Annuler
                </Button>
                <Button type="submit">Ajouter l’admin</Button>
              </div>
            </form>
          </DialogPanel>
        </DialogPopup>
      </Dialog>

      <AlertDialog
        open={Boolean(adminToDelete)}
        onOpenChange={(open) => {
          if (!open) setAdminToDelete(null)
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Supprimer cet admin secondaire ?
            </AlertDialogTitle>
            <AlertDialogDescription>
              {adminToDelete?.name} sera retiré de la liste de démonstration.
              Le super-admin principal ne peut pas être supprimé.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setAdminToDelete(null)}
            >
              Annuler
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={confirmDeleteAdmin}
            >
              Supprimer
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

export function Management() {
  const [selectedYear, setSelectedYear] = useState(managementYear)
  const { monthlyStats, yearlyStats } = getManagementStatsForYear(selectedYear)
  const totalRegistrations = yearlyStats.clients + yearlyStats.professionals
  const totalSubscriptions = yearlyStats.monthly + yearlyStats.quarterly + yearlyStats.annual
  const averageMonthlyRevenue = Math.round(yearlyStats.revenue / 12)

  const metrics: MetricCard[] = [
    {
      label: "Nouvelles inscriptions",
      value: numberFormatter.format(totalRegistrations),
      caption: `Sur l’année ${selectedYear}`,
      icon: Users,
      color: "#2563eb",
    },
    {
      label: "Clients inscrits",
      value: numberFormatter.format(yearlyStats.clients),
      caption: "Nouveaux comptes clients",
      icon: Users,
      color: "#0891b2",
    },
    {
      label: "Professionnels inscrits",
      value: numberFormatter.format(yearlyStats.professionals),
      caption: `${numberFormatter.format(yearlyStats.men)} hommes · ${numberFormatter.format(yearlyStats.women)} femmes`,
      icon: BriefcaseBusiness,
      color: "#7c3aed",
    },
    {
      label: "Comptes supprimés",
      value: numberFormatter.format(yearlyStats.deleted),
      caption: "Désinscriptions estimées",
      icon: Trash2,
      color: "#dc2626",
    },
    {
      label: "Abonnements vendus",
      value: numberFormatter.format(totalSubscriptions),
      caption: `${yearlyStats.monthly} mensuels · ${yearlyStats.quarterly} trimestriels · ${yearlyStats.annual} annuels`,
      icon: CreditCard,
      color: "#059669",
    },
    {
      label: "Revenus abonnements",
      value: currencyFormatter.format(yearlyStats.revenue),
      caption: "Total encaissé simulé cette année",
      icon: Banknote,
      color: "#16a34a",
    },
    {
      label: "Revenu moyen mensuel",
      value: currencyFormatter.format(averageMonthlyRevenue),
      caption: "Moyenne sur 12 mois",
      icon: TrendingUp,
      color: "#ea580c",
    },
    {
      label: "Hommes / femmes",
      value: `${numberFormatter.format(yearlyStats.men)} / ${numberFormatter.format(yearlyStats.women)}`,
      caption: "Professionnels inscrits",
      icon: Venus,
      color: "#db2777",
    },
  ]

  const genderSeries: ChartSeries[] = [
    { key: "men", label: "Hommes", color: "#2563eb" },
    { key: "women", label: "Femmes", color: "#db2777" },
  ]
  const accountSeries: ChartSeries[] = [
    { key: "clients", label: "Clients", color: "#0891b2" },
    { key: "professionals", label: "Professionnels", color: "#7c3aed" },
  ]
  const subscriptionSeries: ChartSeries[] = [
    { key: "monthly", label: "Mensuel", color: "#059669" },
    { key: "quarterly", label: "Trimestriel", color: "#d97706" },
    { key: "annual", label: "Annuel", color: "#7c3aed" },
  ]
  const revenueSeries: ChartSeries[] = [
    { key: "revenue", label: "Revenus", color: "#16a34a" },
  ]
  const deletionSeries: ChartSeries[] = [
    { key: "deleted", label: "Comptes supprimés", color: "#dc2626" },
  ]

  const planPrices: ReactNode = (
    <>
      Mensuel {numberFormatter.format(managementPlanPrices.monthly)} FCFA ·
      Trimestriel {numberFormatter.format(managementPlanPrices.quarterly)} FCFA
      · Annuel {numberFormatter.format(managementPlanPrices.annual)} FCFA
    </>
  )

  return (
    <main className="min-h-screen bg-neutral-50 px-4 py-8 dark:bg-neutral-950 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-7xl space-y-8">
        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300">
              <CalendarDays className="size-3.5" />
              Données de démonstration
            </p>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Management
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
              Vue annuelle des inscriptions, abonnements, suppressions de
              comptes et revenus. Les chiffres de 2027 à 2050 sont des
              projections de démonstration calculées à partir de 2026.
            </p>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border bg-card px-4 py-2 text-sm shadow-sm">
            <span className="shrink-0 text-muted-foreground">Période</span>
            <Select
              value={String(selectedYear)}
              onValueChange={(value) => {
                if (typeof value !== "string") return
                const year = Number(value)
                if (managementYears.includes(year)) setSelectedYear(year)
              }}
            >
              <SelectTrigger
                aria-label="Sélectionner l’année"
                className="w-28 border-0 shadow-none"
              >
                <SelectValue placeholder="Année" />
              </SelectTrigger>
              <SelectPopup alignItemWithTrigger={false}>
                {managementYears.map((year) => (
                  <SelectItem key={year} value={String(year)}>
                    {year}
                  </SelectItem>
                ))}
              </SelectPopup>
            </Select>
          </div>
        </header>

        <Tabs defaultValue="overview" className="gap-6">
          <TabsList
            aria-label="Sections du management"
            className="w-full justify-start rounded-xl border bg-card p-1 sm:w-fit"
          >
            <TabsTrigger value="overview" className="gap-2 px-4">
              <TrendingUp className="size-4" />
              Vue d’ensemble
            </TabsTrigger>
            <TabsTrigger value="users" className="gap-2 px-4">
              <Users className="size-4" />
              Utilisateurs
            </TabsTrigger>
            <TabsTrigger value="admins" className="gap-2 px-4">
              <ShieldCheck className="size-4" />
              Admins
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-8">
            <section
              aria-label="Indicateurs annuels"
              className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
            >
              {metrics.map((metric) => (
                <Metric key={metric.label} {...metric} />
              ))}
            </section>

            <section
              aria-label="Tendances mensuelles"
              className="grid gap-5 xl:grid-cols-2"
            >
              <DashboardChart
                title="Professionnels inscrits par genre"
                description="Nouveaux professionnels hommes et femmes, par mois."
                series={genderSeries}
                data={monthlyStats}
                stacked
              />
              <DashboardChart
                title="Nouvelles inscriptions"
                description="Comparaison des nouveaux comptes clients et professionnels."
                series={accountSeries}
                data={monthlyStats}
                stacked
              />
              <DashboardChart
                title="Abonnements par formule"
                description={planPrices}
                series={subscriptionSeries}
                data={monthlyStats}
                stacked
              />
              <DashboardChart
                title="Revenus mensuels"
                description="Montant estimé à partir du nombre d’abonnements vendus."
                series={revenueSeries}
                data={monthlyStats}
                currency
              />
              <DashboardChart
                title="Comptes supprimés"
                description="Nombre de comptes supprimés chaque mois."
                series={deletionSeries}
                data={monthlyStats}
              />
            </section>
          </TabsContent>

          <TabsContent value="users">
            <ProfilesTab />
          </TabsContent>

          <TabsContent value="admins">
            <AdminsTab />
          </TabsContent>
        </Tabs>
      </div>
    </main>
  )
}
