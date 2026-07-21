import type { Group, Item } from "#pages/serviceplus.tsx";

export const serviceSuggestions: Item[] = [
  { label: "Électricité", value: "electricity", shortcut: "⌘E" },
  { label: "Plomberie", value: "plumbing", shortcut: "⌘P" },
  { label: "Ménage", value: "cleaning", shortcut: "⌘M" },
  { label: "Jardinage", value: "gardening", shortcut: "⌘J" },
  { label: "Livraison", value: "delivery", shortcut: "⌘L" },
]

export const serviceCommands: Item[] = [
  { label: "Coiffure à domicile", value: "home-hairdresser", shortcut: "⌘H" },
  { label: "Cours particulier", value: "private-tutor", shortcut: "⌘C" },
  { label: "Réparation mobile", value: "phone-repair", shortcut: "⌘R" },
  { label: "Transport de colis", value: "parcel-transport", shortcut: "⌘T" },
  {
    label: "Photographie événementielle",
    value: "event-photography",
    shortcut: "⌘V",
  },
]

export const groupedItems: Group[] = [
  { value: "Catégories", items: serviceSuggestions },
  { value: "Services disponibles", items: serviceCommands },
]

export const serviceCatalog: string[] = [
  "Électricien",
  "Plombier",
  "Ménage",
  "Jardinier",
  "Chauffeur",
  "Coiffeur",
  "Menuisier",
  "Peintre",
  "Informaticien",
  "Réparateur mobile",
  "Cours particulier",
  "Photographe",
  "Déménageur",
  "Décorateur",
  "Traducteur",
  "Serrurier",
  "Carrosserie",
  "Gestion événementielle",
]
