export const managementYear = new Date().getFullYear()
export const managementYears = Array.from(
  { length: 10 },
  (_, index) => managementYear - index
).reverse()

export const managementPlanPrices = {
  monthly: 2000,
  quarterly: 7000,
  annual: 15000,
} as const
