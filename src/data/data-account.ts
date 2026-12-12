export interface UserData {
  name: string
  email: string
  phone?: string
  location?: string
  photo?: string
  role: "client" | "professional"
  joinedDate: string
  favorites: number
  bookings: number
}

export interface AccountBooking {
  location: string
  professional: string
  date: string
  time: string
  status: string
}

export interface FavoriteProfessional {
  name: string
  category: string
  location: string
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
      userValue: "bookings" | "favorites"
      icon: "calendar" | "heart"
      tone: string
    }
  | {
      source: "fixed"
      label: string
      value: string
      icon: "star"
      tone: string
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
  } satisfies UserData,
  statistics: [
    {
      source: "user",
      label: "Réservations",
      userValue: "bookings",
      icon: "calendar",
      tone: "bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300",
    },
    {
      source: "user",
      label: "Favoris",
      userValue: "favorites",
      icon: "heart",
      tone: "bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300",
    },
    {
      source: "fixed",
      label: "Note moyenne",
      value: "4.8",
      icon: "star",
      tone:
        "col-span-2 bg-amber-50 text-amber-700 sm:col-span-1 dark:bg-amber-950/40 dark:text-amber-300",
    },
  ] satisfies StatisticDefinition[],
  bookings: [
    {
      location: "Hydra, Alger",
      professional: "Karim Benali",
      date: "12 décembre 2026",
      time: "10:30",
      status: "À venir",
    },
    {
      location: "Bab Ezzouar, Alger",
      professional: "Sofiane Bouzid",
      date: "28 novembre 2026",
      time: "14:00",
      status: "Terminée",
    },
  ] satisfies AccountBooking[],
  nextIntervention: {
    service: "Réparation électrique",
    status: "Confirmée",
    date: "12 déc. 2026",
    time: "10:30 – 11:30",
    address: "Hydra, Alger",
    professional: {
      name: "Karim Benali",
      category: "Électricien professionnel",
      initials: "KB",
    },
  } satisfies NextIntervention,
  favoriteProfessionals: [
    {
      name: "Karim Benali",
      category: "Électricien professionnel",
      location: "Hydra, Alger",
    },
    {
      name: "Sofiane Bouzid",
      category: "Paysagiste",
      location: "Bab Ezzouar, Alger",
    },
  ] satisfies FavoriteProfessional[],
  favoriteClients: [
    { name: "Aline Mba", email: "aline.mba@example.com" },
    { name: "Paul Obame", email: "paul.obame@example.com" },
  ] satisfies FavoriteClient[],
}
