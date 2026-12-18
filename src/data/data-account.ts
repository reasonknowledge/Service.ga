export interface UserData {
  id?: number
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
  adminRole?: "super" | "secondary"
  joinedDate: string
  favorites: number
  bookings: number
  rating: string
}

export interface AccountBooking {
  location: string
  professional: string
  date: string
  time: string
  status: string
}

export interface FavoriteProfessional {
  id?: number
  name: string
  category: string
  location: string
  photo?: string
}

export interface FavoriteClient {
  name: string
  email: string
}

export interface NextIntervention {
  service: string
  status: string
  date: string
  time: string
  address: string
  professional: {
    name: string
    category: string
    initials: string
  }
}

export type StatisticDefinition =
  | {
      source: "user"
      label: string
      userValue: "bookings" | "favorites" | "rating"
      icon: "calendar" | "heart"
    }
  | {
      source: "fixed"
      label: string
      value: string
      icon: "star"
    }

export const accountData = {
  user: {
    name: "Karim Benali",
    email: "karim.benali@email.com",
    phone: "+213 555 987 654",
    location: "Hydra, Alger",
    role: "professional",
    joinedDate: "Janvier 2024",
    favorites: 12,
    bookings: 5,
    rating: "0",
  } satisfies UserData,
  statistics: [
    {
      source: "user",
      label: "Réservations",
      userValue: "bookings",
      icon: "calendar",
    },
    {
      source: "user",
      label: "Favoris",
      userValue: "favorites",
      icon: "heart",
    },
    {
      source: "user",
      label: "Note moyenne",
      userValue: "rating",
      icon: "star",
    },
  ] satisfies StatisticDefinition[],
  bookings: [] satisfies AccountBooking[],
  nextIntervention: null,
}
