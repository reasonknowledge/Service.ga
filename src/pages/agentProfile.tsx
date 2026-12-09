import { Link, useLocation, useParams } from "react-router-dom"
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  Mail,
  MapPin,
  Phone,
  Star,
} from "lucide-react"
import { ImagesSlider } from "@/components/ui/images-slider"
import type { PropsComons } from "@/components/comons/props-comons"
import {
  defaultProfessional,
  type ProfessionalProfile,
} from "@/data/default-professional"

const categoryLabels: Record<
  NonNullable<PropsComons["category"]>,
  string
> = {
  electrician: "Électricien",
  plumber: "Plombier",
  painter: "Peintre",
  gardener: "Jardinier",
  cleaner: "Nettoyeur",
  driver: "Chauffeur",
  nanny: "Nounou",
  other: "Prestataire",
}

function isProfessionalCategory(
  value: unknown,
): value is NonNullable<PropsComons["category"]> {
  return (
    typeof value === "string" &&
    Object.prototype.hasOwnProperty.call(categoryLabels, value)
  )
}

function isProfessionalCardData(value: unknown): value is PropsComons {
  return (
    typeof value === "object" &&
    value !== null &&
    "name" in value &&
    typeof value.name === "string" &&
    "category" in value &&
    isProfessionalCategory(value.category)
  )
}

function getProfessionalFromState(state: unknown): PropsComons | undefined {
  if (
    typeof state !== "object" ||
    state === null ||
    !("professional" in state)
  ) {
    return undefined
  }

  return isProfessionalCardData(state.professional)
    ? state.professional
    : undefined
}

export function AgentProfile() {
  const { id } = useParams()
  const location = useLocation()
  const cardData = getProfessionalFromState(location.state)
  const professional: ProfessionalProfile = {
    ...defaultProfessional,
    ...cardData,
    schedule: cardData
      ? [
          {
            day: cardData.disponibility || "Disponibilité",
            hours: "Horaires à confirmer",
          },
        ]
      : defaultProfessional.schedule,
  }
  const category = professional.category ?? defaultProfessional.category
  const profileId = cardData?.id ?? id ?? defaultProfessional.id
  const price = professional.price ?? defaultProfessional.price
  const email = professional.email ?? defaultProfessional.email
  const phone = professional.telephone ?? defaultProfessional.telephone
  const name = professional.name ?? defaultProfessional.name
  const disponibility =
    professional.disponibility ?? defaultProfessional.disponibility

  return (
    <div className="min-h-screen bg-neutral-50 px-4 py-8 pb-24 dark:bg-neutral-950">
      <div className="mx-auto max-w-6xl">
        <Link
          to={`/services/category/${category}`}
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-neutral-600 hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour aux professionnels
        </Link>

        <section className="overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
          <div className="h-40 bg-gradient-to-r from-neutral-900 via-neutral-700 to-emerald-800 sm:h-56" />
          <div className="flex flex-col gap-5 px-5 pb-6 sm:flex-row sm:items-end sm:justify-between sm:px-8">
            <div className="-mt-14 flex items-end gap-4 sm:-mt-16">
              <img
                src={professional.photo ?? defaultProfessional.photo}
                alt={name}
                className="h-24 w-24 rounded-2xl border-4 border-white bg-neutral-100 object-cover shadow-md sm:h-32 sm:w-32 dark:border-neutral-900"
              />
              <div className="pb-1">
                <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
                  {categoryLabels[category]}
                </p>
                <h1 className="mt-1 text-2xl font-bold text-neutral-950 sm:text-3xl dark:text-white">
                  {name}
                </h1>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-neutral-500">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {[professional.neighborhood, professional.city]
                      .filter(Boolean)
                      .join(", ") || "Localisation non renseignée"}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                    {professional.rating ?? defaultProfessional.rating}
                  </span>
                </div>
              </div>
            </div>
            <Link
              to={`/booking/${profileId}`}
              className="inline-flex items-center justify-center rounded-xl bg-neutral-950 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
            >
              Réserver une prestation
            </Link>
          </div>
        </section>

        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="space-y-6">
            <section className="rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-7 dark:border-neutral-800 dark:bg-neutral-900">
              <h2 className="text-lg font-bold text-neutral-950 dark:text-white">
                À propos
              </h2>
              <p className="mt-3 leading-relaxed text-neutral-600 dark:text-neutral-300">
                {professional.description ??
                  defaultProfessional.description}
              </p>
            </section>

            <section className="rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-7 dark:border-neutral-800 dark:bg-neutral-900">
              <div className="flex items-center gap-2">
                <CalendarDays className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                <h2 className="text-lg font-bold text-neutral-950 dark:text-white">
                  Horaires et disponibilités
                </h2>
              </div>
              <div className="mt-4 divide-y divide-neutral-100 dark:divide-neutral-800">
                {professional.schedule.map((schedule) => (
                  <div
                    key={schedule.day}
                    className="flex items-center justify-between gap-4 py-3 text-sm"
                  >
                    <span className="text-neutral-600 dark:text-neutral-300">
                      {schedule.day}
                    </span>
                    <span className="inline-flex items-center gap-2 font-medium text-neutral-950 dark:text-white">
                      <Clock3 className="h-4 w-4 text-neutral-400" />
                      {schedule.hours}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {professional.portfolio && professional.portfolio.length > 0 && (
              <section className="rounded-3xl border border-neutral-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                <h2 className="p-2 pl-2 text-lg font-bold text-neutral-950 dark:text-white">
                  Réalisations
                </h2>
                <ImagesSlider
                  images={professional.portfolio}
                  className="h-96 w-full rounded-2xl"
                  overlay={false}
                >
                  <div />
                </ImagesSlider>
              </section>
            )}
          </div>

          <aside className="h-fit rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
            <h2 className="text-lg font-bold text-neutral-950 dark:text-white">
              Tarif et contact
            </h2>
            <p className="mt-4 text-3xl font-bold text-neutral-950 dark:text-white">
              {price.toLocaleString("fr-FR")} FCFA
            </p>
            <p className="text-sm text-neutral-500">Tarif indicatif</p>

            <div className="mt-5 space-y-3 border-t border-neutral-100 pt-5 dark:border-neutral-800">
              <a
                href={`tel:${phone}`}
                className="flex items-center gap-3 text-sm text-neutral-700 hover:text-emerald-700 dark:text-neutral-300 dark:hover:text-emerald-400"
              >
                <Phone className="h-4 w-4" />
                {phone}
              </a>
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-3 break-all text-sm text-neutral-700 hover:text-emerald-700 dark:text-neutral-300 dark:hover:text-emerald-400"
              >
                <Mail className="h-4 w-4 shrink-0" />
                {email}
              </a>
            </div>

            <p className="mt-5 rounded-xl bg-neutral-50 p-3 text-sm text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300">
              Disponible : {disponibility}
            </p>
          </aside>
        </div>
      </div>
    </div>
  )
}
