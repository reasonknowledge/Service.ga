import { apiEndpoints } from "@/config/api"

export interface ManagementProfile {
  id: number
  name: string
  email: string
  phone: string
  city: string
  neighborhood: string
  role: "client" | "professional"
  joinedAt: string
  specialty?: string
}

export interface ManagementAdmin {
  id: number
  name: string
  email: string
  role: "super" | "secondary"
  status: "invited" | "active"
  deletedAccounts: number
}

export interface ManagementMonthlyStat {
  month: string
  clients: number
  men: number
  women: number
  monthly: number
  quarterly: number
  annual: number
  deleted: number
  professionals: number
  revenue: number
}

export interface ManagementYearStats {
  year: number
  monthlyStats: ManagementMonthlyStat[]
  yearlyStats: Omit<ManagementMonthlyStat, "month">
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function requiredString(
  value: unknown,
  fieldName: string,
  allowEmpty = false
): string {
  if (typeof value !== "string" || (!allowEmpty && !value.trim())) {
    throw new Error(`Le champ ${fieldName} reçu du serveur est invalide.`)
  }
  return value
}

function requiredNumber(value: unknown, fieldName: string): number {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new Error(`Le champ ${fieldName} reçu du serveur est invalide.`)
  }
  return value
}

async function request(
  url: string,
  init?: RequestInit
): Promise<unknown> {
  const response = await fetch(url, {
    ...init,
    credentials: "include",
    headers: {
      ...(init?.body ? { "Content-Type": "application/json" } : {}),
      ...init?.headers,
    },
  })
  const responseText = await response.text()
  let payload: unknown = null
  if (responseText) {
    try {
      payload = JSON.parse(responseText)
    } catch {
      throw new Error(
        `L’API de gestion a renvoyé une réponse invalide (HTTP ${response.status}).`
      )
    }
  }
  if (!response.ok) {
    const message =
      isRecord(payload) && typeof payload.message === "string"
        ? payload.message
        : `La requête a échoué (HTTP ${response.status}).`
    throw new Error(message)
  }
  return payload
}

function parseProfile(value: unknown): ManagementProfile {
  if (
    !isRecord(value) ||
    typeof value.id !== "number" ||
    !Number.isSafeInteger(value.id) ||
    value.id <= 0 ||
    (value.role !== "client" && value.role !== "professional")
  ) {
    throw new Error("Un profil reçu du serveur est invalide.")
  }
  return {
    id: value.id,
    role: value.role,
    name: requiredString(value.name, "name"),
    email: requiredString(value.email, "email"),
    phone: requiredString(value.phone, "phone", true),
    city: requiredString(value.city, "city", true),
    neighborhood: requiredString(value.neighborhood, "neighborhood", true),
    joinedAt: requiredString(value.joinedAt, "joinedAt"),
    ...(typeof value.specialty === "string"
      ? { specialty: value.specialty }
      : {}),
  }
}

function parseAdmin(value: unknown): ManagementAdmin {
  if (
    !isRecord(value) ||
    typeof value.id !== "number" ||
    !Number.isSafeInteger(value.id) ||
    value.id <= 0 ||
    (value.role !== "super" && value.role !== "secondary") ||
    (value.status !== "invited" && value.status !== "active")
  ) {
    throw new Error("Un administrateur reçu du serveur est invalide.")
  }
  return {
    id: value.id,
    role: value.role,
    status: value.status,
    name: requiredString(value.name, "name"),
    email: requiredString(value.email, "email"),
    deletedAccounts: requiredNumber(value.deletedAccounts, "deletedAccounts"),
  }
}

function parseMonthlyStat(value: unknown): ManagementMonthlyStat {
  if (!isRecord(value)) {
    throw new Error("Une statistique mensuelle reçue du serveur est invalide.")
  }
  return {
    month: requiredString(value.month, "month"),
    clients: requiredNumber(value.clients, "clients"),
    men: requiredNumber(value.men, "men"),
    women: requiredNumber(value.women, "women"),
    monthly: requiredNumber(value.monthly, "monthly"),
    quarterly: requiredNumber(value.quarterly, "quarterly"),
    annual: requiredNumber(value.annual, "annual"),
    deleted: requiredNumber(value.deleted, "deleted"),
    professionals: requiredNumber(value.professionals, "professionals"),
    revenue: requiredNumber(value.revenue, "revenue"),
  }
}

function parseStats(value: unknown): ManagementYearStats {
  if (
    !isRecord(value) ||
    typeof value.year !== "number" ||
    !Array.isArray(value.monthlyStats) ||
    !isRecord(value.yearlyStats)
  ) {
    throw new Error("Les statistiques reçues du serveur sont invalides.")
  }
  return {
    year: value.year,
    monthlyStats: value.monthlyStats.map(parseMonthlyStat),
    yearlyStats: {
      clients: requiredNumber(value.yearlyStats.clients, "clients"),
      men: requiredNumber(value.yearlyStats.men, "men"),
      women: requiredNumber(value.yearlyStats.women, "women"),
      monthly: requiredNumber(value.yearlyStats.monthly, "monthly"),
      quarterly: requiredNumber(value.yearlyStats.quarterly, "quarterly"),
      annual: requiredNumber(value.yearlyStats.annual, "annual"),
      deleted: requiredNumber(value.yearlyStats.deleted, "deleted"),
      professionals: requiredNumber(
        value.yearlyStats.professionals,
        "professionals"
      ),
      revenue: requiredNumber(value.yearlyStats.revenue, "revenue"),
    },
  }
}

export async function getManagementProfiles(): Promise<ManagementProfile[]> {
  const payload = await request(apiEndpoints.management.profiles)
  if (!Array.isArray(payload)) {
    throw new Error("La liste des profils reçue du serveur est invalide.")
  }
  return payload.map(parseProfile)
}

export async function createManagementClient(
  profile: Omit<ManagementProfile, "id" | "role" | "joinedAt" | "specialty">
): Promise<void> {
  await request(apiEndpoints.management.profiles, {
    method: "POST",
    body: JSON.stringify({
      name: profile.name,
      email: profile.email,
      telephone: profile.phone,
      city: profile.city,
      neighborhood: profile.neighborhood,
    }),
  })
}

export async function deleteManagementProfile(
  type: ManagementProfile["role"],
  id: number
): Promise<void> {
  await request(apiEndpoints.management.profile(type, id), {
    method: "DELETE",
  })
}

export async function getManagementAdmins(): Promise<ManagementAdmin[]> {
  const payload = await request(apiEndpoints.management.admins)
  if (!Array.isArray(payload)) {
    throw new Error("La liste des administrateurs reçue du serveur est invalide.")
  }
  return payload.map(parseAdmin)
}

export async function inviteManagementAdmin(
  name: string,
  email: string
): Promise<void> {
  await request(apiEndpoints.management.admins, {
    method: "POST",
    body: JSON.stringify({ name, email }),
  })
}

export async function deleteManagementAdmin(id: number): Promise<void> {
  await request(apiEndpoints.management.admin(id), { method: "DELETE" })
}

export async function getManagementStats(
  year: number
): Promise<ManagementYearStats> {
  return parseStats(await request(apiEndpoints.management.stats(year)))
}
