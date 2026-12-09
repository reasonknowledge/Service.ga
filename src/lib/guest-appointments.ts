export interface GuestAppointment {
  id: string
  clientName: string
  phone: string
  service: string
  location: string
  date: string
  time: string
  notes: string
  status: "À venir"
}

export const GUEST_APPOINTMENTS_STORAGE_KEY = "guestAppointments"

function isGuestAppointment(value: unknown): value is GuestAppointment {
  if (typeof value !== "object" || value === null) return false

  const appointment = value as Record<string, unknown>
  return (
    typeof appointment.id === "string" &&
    typeof appointment.clientName === "string" &&
    typeof appointment.phone === "string" &&
    typeof appointment.service === "string" &&
    typeof appointment.location === "string" &&
    typeof appointment.date === "string" &&
    typeof appointment.time === "string" &&
    typeof appointment.notes === "string" &&
    appointment.status === "À venir"
  )
}

export function getGuestAppointments(): GuestAppointment[] {
  const storedAppointments = localStorage.getItem(
    GUEST_APPOINTMENTS_STORAGE_KEY,
  )

  if (!storedAppointments) return []

  const parsedAppointments: unknown = JSON.parse(storedAppointments)
  if (!Array.isArray(parsedAppointments)) {
    throw new Error("Les rendez-vous enregistrés sont invalides.")
  }

  if (!parsedAppointments.every(isGuestAppointment)) {
    throw new Error("Les rendez-vous enregistrés sont invalides.")
  }

  return parsedAppointments
}
