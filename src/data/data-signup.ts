import type { PropsComons } from "@/components/comons/props-comons"

export const DAYS = [
  { id: "lundi", label: "Lun" },
  { id: "mardi", label: "Mar" },
  { id: "mercredi", label: "Mer" },
  { id: "jeudi", label: "Jeu" },
  { id: "vendredi", label: "Ven" },
  { id: "samedi", label: "Sam" },
  { id: "dimanche", label: "Dim" },
] as const

export const GENDERS = [
  { value: "M", label: "Homme" },
  { value: "F", label: "Femme" },
] as const

export const WILAYAS = [
  "Libreville",
  "Port-Gentil",
  "Franceville",
  "Oyem",
  "Moanda",
  "Lambaréné",
  "Mouila",
  "Koulamoutou",
  "Bitam",
  "Makokou",
  "Tchibanga",
  "Gamba",
  "Okondja",
  "Ndendé",
  "Lastoursville",
  "Bongoville",
  "Lékoni",
  "Mékambo",
  "Cocobeach",
  "Mayumba",
  "Fougamou",
] as const

export const QUARTIERS: Record<string, string[]> = {
  Libreville: [
    "Charbonnages",
    "Lalala",
    "Nkembo",
    "Sotéga",
    "Mont-Bouët",
    "Akébé",
    "Awendjé",
    "PK8",
    "PK12",
    "Ntchengue",
  ],
  "Port-Gentil": [
    "Négo",
    "Centre-ville",
    "Cap Estérias",
    "Aéroport",
    "PK12",
    "Oloumi",
    "Diba-Diba",
  ],
  Franceville: ["Centre-ville", "Batterie IV", "Batterie III", "Mveng"],
  Oyem: ["Centre-ville", "Aéroport", "Ngom"],
  Lambaréné: ["Centre-ville", "Sindara", "Okondja"],
  Moanda: ["Centre-ville", "Mounana", "Bangombé"],
} as const

export const CATEGORIES: {
  value: NonNullable<PropsComons["category"]>
  label: string
}[] = [
  { value: "electrician", label: "Électricien" },
  { value: "plumber", label: "Plombier" },
  { value: "painter", label: "Peintre" },
  { value: "gardener", label: "Jardinier" },
  { value: "cleaner", label: "Agent de nettoyage" },
  { value: "driver", label: "Chauffeur" },
  { value: "nanny", label: "Nounou" },
  { value: "other", label: "Autre" },
]
