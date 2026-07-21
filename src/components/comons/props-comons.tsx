export interface PropsComons {
  id?: number
  name?: string
  gender?: "F" | "M"
  description?: string
  photo?: string
  price?: number
  disponibility?: string
  neighborhood?: string
  city?: string
  wilaya?: string
  rating?: string
  telephone?: string
  email?: string
  category?:
    | "electrician"
    | "plumber"
    | "painter"
    | "gardener"
    | "cleaner"
    | "driver"
    | "nanny"
    | "other"
  portfolio?: string[]
}
