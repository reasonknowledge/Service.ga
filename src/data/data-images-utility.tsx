import coiffeuse from "/coiffeuse.png"
import electrician from "/electrician.jpeg"
import pinter from "/pinter.png"
import plomber from "/plomber.png"
import cleaner from "/cleaner.jpeg"
import driver from "/driver.jpeg"
import profesor from "/profesor.png"
import maçon from "/maçon.jpeg"
import type { CardStackItem } from "@/components/ruixen/card-stack"

export const images: Record<string, string> = {
  coiffeuse,
  electrician,
  pinter,
  plomber,
  cleaner,
  driver,
  profesor,
  maçon,
}

export const cardStackItems: CardStackItem[] = [
  { id: "electrician", title: "Électricien", imageSrc: electrician, href: "/services/electrician" },
  { id: "plumber", title: "Plombier", imageSrc: plomber, href: "/services/plumber" },
  { id: "pinter", title: "Peintre", imageSrc: pinter, href: "/services/pinter" },
  { id: "dresser", title: "Coiffeur", imageSrc: coiffeuse, href: "/services/other" },
  { id: "macon", title: "Maçon", imageSrc: maçon, href: "/services/painter" },
  { id: "driver", title: "Chauffeur", imageSrc: driver, href: "/services/driver" },
  { id: "profesor", title: "Répétiteur", imageSrc: profesor, href: "/services/gardener" },
  { id: "cleaner", title: "Déserbeur", imageSrc: cleaner, href: "/services/cleaner" },
]
