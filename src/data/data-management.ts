export const managementYear = 2026
export const managementYears = Array.from(
  { length: 2050 - managementYear + 1 },
  (_, index) => managementYear + index
)

export const managementPlanPrices = {
  monthly: 2000,
  quarterly: 7000,
  annual: 15000,
} as const

export interface ManagementDemoProfile {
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

export const managementDemoProfiles: ManagementDemoProfile[] = [
  {
    id: 1,
    name: "Sarah Martin",
    email: "sarah.martin@example.invalid",
    phone: "+241 06 00 00 01",
    city: "Libreville",
    neighborhood: "Charbonnages",
    role: "client",
    joinedAt: "12/06/2026",
  },
  {
    id: 2,
    name: "Olivier Mba",
    email: "olivier.mba@example.invalid",
    phone: "+241 06 00 00 02",
    city: "Port-Gentil",
    neighborhood: "Centre-ville",
    role: "client",
    joinedAt: "08/05/2026",
  },
  {
    id: 3,
    name: "Amina Nguema",
    email: "amina.nguema@example.invalid",
    phone: "+241 06 00 00 03",
    city: "Libreville",
    neighborhood: "Lalala",
    role: "professional",
    joinedAt: "22/04/2026",
    specialty: "Électricité",
  },
  {
    id: 4,
    name: "Jean-Baptiste Ella",
    email: "jb.ella@example.invalid",
    phone: "+241 06 00 00 04",
    city: "Franceville",
    neighborhood: "Batterie IV",
    role: "professional",
    joinedAt: "15/03/2026",
    specialty: "Plomberie",
  },
]

export interface ManagementDemoAdmin {
  id: number
  name: string
  email: string
  role: "super" | "secondary"
  deletedAccounts: number
  status: "Actif"
}

export const managementDemoAdmins: ManagementDemoAdmin[] = [
  {
    id: 1,
    name: "Administrateur principal",
    email: "super-admin@example.invalid",
    role: "super",
    deletedAccounts: 12,
    status: "Actif",
  },
  {
    id: 2,
    name: "Nadia Mba",
    email: "nadia.mba@example.invalid",
    role: "secondary",
    deletedAccounts: 4,
    status: "Actif",
  },
  {
    id: 3,
    name: "Yann Obame",
    email: "yann.obame@example.invalid",
    role: "secondary",
    deletedAccounts: 2,
    status: "Actif",
  },
]

const monthlyInputs = [
  { month: "Jan", clients: 35, men: 18, women: 14, monthly: 14, quarterly: 6, annual: 2, deleted: 1 },
  { month: "Fév", clients: 39, men: 19, women: 16, monthly: 16, quarterly: 7, annual: 2, deleted: 2 },
  { month: "Mar", clients: 43, men: 23, women: 18, monthly: 18, quarterly: 8, annual: 3, deleted: 2 },
  { month: "Avr", clients: 47, men: 24, women: 20, monthly: 20, quarterly: 8, annual: 3, deleted: 3 },
  { month: "Mai", clients: 51, men: 26, women: 21, monthly: 22, quarterly: 9, annual: 3, deleted: 2 },
  { month: "Juin", clients: 54, men: 27, women: 23, monthly: 23, quarterly: 10, annual: 4, deleted: 3 },
  { month: "Juil", clients: 58, men: 29, women: 25, monthly: 25, quarterly: 11, annual: 4, deleted: 4 },
  { month: "Août", clients: 61, men: 31, women: 27, monthly: 27, quarterly: 11, annual: 4, deleted: 3 },
  { month: "Sep", clients: 64, men: 33, women: 28, monthly: 29, quarterly: 12, annual: 5, deleted: 4 },
  { month: "Oct", clients: 68, men: 35, women: 30, monthly: 31, quarterly: 13, annual: 5, deleted: 4 },
  { month: "Nov", clients: 72, men: 37, women: 32, monthly: 33, quarterly: 14, annual: 5, deleted: 5 },
  { month: "Déc", clients: 78, men: 40, women: 35, monthly: 36, quarterly: 15, annual: 6, deleted: 5 },
] as const

export function getManagementStatsForYear(year: number) {
  const elapsedYears = Math.max(0, Math.trunc(year) - managementYear)
  const registrationGrowth = 1.08 ** elapsedYears
  const subscriptionGrowth = 1.09 ** elapsedYears
  const deletionGrowth = 1.04 ** elapsedYears
  const monthlyStats = monthlyInputs.map((month) => {
    const clients = Math.round(month.clients * registrationGrowth)
    const men = Math.round(month.men * registrationGrowth)
    const women = Math.round(month.women * registrationGrowth)
    const monthly = Math.round(month.monthly * subscriptionGrowth)
    const quarterly = Math.round(month.quarterly * subscriptionGrowth)
    const annual = Math.round(month.annual * subscriptionGrowth)
    const deleted = Math.round(month.deleted * deletionGrowth)

    return {
      ...month,
      clients,
      men,
      women,
      monthly,
      quarterly,
      annual,
      deleted,
      professionals: men + women,
      revenue:
        monthly * managementPlanPrices.monthly +
        quarterly * managementPlanPrices.quarterly +
        annual * managementPlanPrices.annual,
    }
  })

  const yearlyStats = monthlyStats.reduce(
    (totals, month) => ({
      clients: totals.clients + month.clients,
      men: totals.men + month.men,
      women: totals.women + month.women,
      professionals: totals.professionals + month.professionals,
      monthly: totals.monthly + month.monthly,
      quarterly: totals.quarterly + month.quarterly,
      annual: totals.annual + month.annual,
      deleted: totals.deleted + month.deleted,
      revenue: totals.revenue + month.revenue,
    }),
    {
      clients: 0,
      men: 0,
      women: 0,
      professionals: 0,
      monthly: 0,
      quarterly: 0,
      annual: 0,
      deleted: 0,
      revenue: 0,
    }
  )

  return { monthlyStats, yearlyStats }
}

const baseYearStats = getManagementStatsForYear(managementYear)
export const managementMonthlyStats = baseYearStats.monthlyStats
export const managementYearlyStats = baseYearStats.yearlyStats
