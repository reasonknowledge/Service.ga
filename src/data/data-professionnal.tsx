import type { PropsComons } from "@/components/comons/props-comons"
import { images } from "./data-images-utility"

const categories = [
  "electrician",
  "plumber",
  "painter",
  "gardener",
  "cleaner",
  "driver",
  "nanny",
  "other",
] as const

const firstNamesM = [
  "Thomas",
  "Alexandre",
  "Marc",
  "Julien",
  "Antoine",
  "Mamadou",
  "Karim",
  "Jean",
]
const firstNamesF = [
  "Sophie",
  "Aline",
  "Fatima",
  "Emilie",
  "Claire",
  "Marie",
  "Chloé",
  "Sarah",
]
const lastNames = [
  "Leblanc",
  "Morel",
  "Durand",
  "Riviere",
  "Leroy",
  "Michel",
  "Sow",
  "Ndong",
]
const cities = ["Libreville", "Port-Gentil", "Franceville", "Oyem", "Moanda"]
const wilayas = [
  "Estuaire",
  "Ogooué-Maritime",
  "Haut-Ogooué",
  "Woleu-Ntem",
  "Haut-Ogooué",
]

const descriptions: Record<string, string> = {
  electrician:
    "Spécialiste en installations électriques, dépannages rapides et mise aux normes sécurisées.",
  plumber:
    "Plombier chauffagiste expérimenté pour toutes vos fuites, installations sanitaires et urgences.",
  painter:
    "Artisan peintre décorateur. Rénovation d'intérieur, peinture soignée et finitions impeccables.",
  gardener:
    "Paysagiste pour l'entretien de vos espaces verts, taille de haies, tonte et création de jardins.",
  cleaner:
    "Service de nettoyage professionnel pour particuliers et bureaux. Ménage, repassage et grand nettoyage.",
  driver:
    "Chauffeur privé disponible pour vos courses, transferts aéroport et accompagnements. Conduite sûre.",
  nanny:
    "Nounou de confiance et expérimentée pour la garde de vos enfants, aide aux devoirs et jeux d'éveil.",
  other:
    "Artisan polyvalent : petit bricolage, montage de meubles, coiffure à domicile, ou soutien scolaire.",
}

const getRandom = <T,>(arr: readonly T[]): T =>
  arr[Math.floor(Math.random() * arr.length)]

export const DataProfessionnals: PropsComons[] = []

categories.forEach((cat) => {
  for (let i = 0; i < 12; i++) {
    const isMale = Math.random() > 0.5
    const gender = isMale ? "M" : "F"
    const firstName = isMale ? getRandom(firstNamesM) : getRandom(firstNamesF)
    const lastName = getRandom(lastNames)

    const photoId = Math.floor(Math.random() * 70) + 1
    const altPhoto = `https://i.pravatar.cc/400?img=${photoId}`

    const price = (Math.floor(Math.random() * 15) + 5) * 1000
    const rating = (Math.random() * 1.5 + 3.5).toFixed(1)
    const cityIdx = Math.floor(Math.random() * cities.length)

    DataProfessionnals.push({
      name: `${firstName} ${lastName}`,
      gender: gender,
      description: descriptions[cat],
      photo: altPhoto,
      price: price,
      disponibility: Math.random() > 0.5 ? "Dispo 24/7" : "Lun-Ven",
      city: cities[cityIdx],
      wilaya: wilayas[cityIdx],
      rating: rating,
      telephone:
        "+241 " + Math.floor(Math.random() * 90000000 + 10000000).toString(),
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@example.com`,
      category: cat,
      portfolio:
        cat === "other"
          ? [images.coiffeuse, images.pinter, images.cleaner]
          : undefined,
    })
  }
})
