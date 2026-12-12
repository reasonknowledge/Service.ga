import { images } from "@/data/data-images-utility"
import type { PropsComons } from "@/components/comons/props-comons"

export interface WorkingHours {
  day: string
  hours: string
}

export interface ProfessionalProfile extends PropsComons {
  schedule: WorkingHours[]
}

export const defaultProfessional: ProfessionalProfile & {
  price: number
  category: NonNullable<ProfessionalProfile["category"]>
} = {
  id: 1,
  name: "Karim Benali",
  email: "karim.benali@example.com",
  gender: "M",
  category: "electrician",
  description:
    "Électricien expérimenté à Libreville. Installation, dépannage et mise aux normes pour particuliers et professionnels.",
  photo: images.electrician,
  price: 15000,
  disponibility: "Lundi au samedi",
  city: "Libreville",
  wilaya: "Estuaire",
  neighborhood: "Nzeng-Ayong",
  rating: "4.8",
  telephone: "+241 074 12 34 56",
  portfolio: [images.electrician, images.plomber, images.pinter],
  schedule: [
    { day: "Lundi – Vendredi", hours: "08:00 – 18:00" },
    { day: "Samedi", hours: "09:00 – 13:00" },
    { day: "Dimanche", hours: "Fermé" },
  ],
}
