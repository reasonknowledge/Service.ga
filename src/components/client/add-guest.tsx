import { useState, type FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  getGuestAppointments,
  GUEST_APPOINTMENTS_STORAGE_KEY,
  type GuestAppointment,
} from "@/lib/guest-appointments"

function getLocalDateValue(date: Date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}

export function AddGuest({
  onCreated,
  onCancel,
}: {
  onCreated: (appointment: GuestAppointment) => void
  onCancel: () => void
}) {
  const [clientName, setClientName] = useState("")
  const [phone, setPhone] = useState("")
  const [service, setService] = useState("")
  const [location, setLocation] = useState("")
  const [date, setDate] = useState("")
  const [time, setTime] = useState("")
  const [notes, setNotes] = useState("")
  const [error, setError] = useState<string | null>(null)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)

    if (!date || date < getLocalDateValue(new Date())) {
      setError("Choisissez une date à venir.")
      return
    }

    try {
      const appointments = getGuestAppointments()
      const [year, month, day] = date.split("-").map(Number)
      const appointment: GuestAppointment = {
        id: `${Date.now()}`,
        clientName: clientName.trim(),
        phone: phone.trim(),
        service: service.trim(),
        location: location.trim(),
        date: new Date(year, month - 1, day).toLocaleDateString("fr-FR", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }),
        time,
        notes: notes.trim(),
        status: "À venir" as const,
      }

      localStorage.setItem(
        GUEST_APPOINTMENTS_STORAGE_KEY,
        JSON.stringify([...appointments, appointment]),
      )
      onCreated(appointment)
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "Impossible d'enregistrer ce rendez-vous.",
      )
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <p
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300"
        >
          {error}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block space-y-2 text-sm font-medium text-neutral-700 dark:text-neutral-200">
          Nom du client
          <Input
            required
            autoComplete="name"
            value={clientName}
            onChange={(event) => setClientName(event.target.value)}
            placeholder="Ex. Amine Benali"
          />
        </label>

        <label className="block space-y-2 text-sm font-medium text-neutral-700 dark:text-neutral-200">
          Téléphone
          <Input
            required
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder="Ex. 0550 00 00 00"
          />
        </label>

        <label className="block space-y-2 text-sm font-medium text-neutral-700 dark:text-neutral-200">
          Prestation
          <Input
            required
            value={service}
            onChange={(event) => setService(event.target.value)}
            placeholder="Ex. Installation électrique"
          />
        </label>

        <label className="block space-y-2 text-sm font-medium text-neutral-700 dark:text-neutral-200">
          Adresse du rendez-vous
          <Input
            required
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            placeholder="Ex. Hydra, Alger"
          />
        </label>

        <label className="block space-y-2 text-sm font-medium text-neutral-700 dark:text-neutral-200">
          Date
          <Input
            required
            type="date"
            min={getLocalDateValue(new Date())}
            value={date}
            onChange={(event) => setDate(event.target.value)}
          />
        </label>

        <label className="block space-y-2 text-sm font-medium text-neutral-700 dark:text-neutral-200">
          Heure
          <Input
            required
            type="time"
            value={time}
            onChange={(event) => setTime(event.target.value)}
          />
        </label>
      </div>

      <label className="block space-y-2 text-sm font-medium text-neutral-700 dark:text-neutral-200">
        Notes (facultatif)
        <Textarea
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          placeholder="Informations complémentaires sur le rendez-vous"
          rows={3}
        />
      </label>

      <div className="flex flex-col-reverse gap-3 border-t border-neutral-100 pt-5 sm:flex-row sm:justify-end dark:border-neutral-800">
        <Button type="button" variant="outline" onClick={onCancel}>
          Annuler
        </Button>
        <Button type="submit">Enregistrer le rendez-vous</Button>
      </div>
    </form>
  )
}
