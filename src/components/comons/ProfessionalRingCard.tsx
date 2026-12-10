import { Link } from "react-router-dom"
import { MapPin, Phone } from "lucide-react"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import type { PropsComons } from "@/components/comons/props-comons"

export function ProfessionalRingCard({ data }: { data: PropsComons }) {
  const profilePath = `/professional/${data.id ?? "default"}`
  const location = [data.neighborhood, data.city].filter(Boolean).join(", ")
  const price =
    data.price !== undefined
      ? `${data.price.toLocaleString("fr-FR")} FCFA`
      : "Tarif sur devis"

  return (
    <article
      className="relative isolate flex h-full w-full flex-col overflow-hidden rounded-xl bg-neutral-900 bg-cover bg-center text-white shadow-lg"
      style={{
        backgroundImage: data.photo ? `url("${data.photo}")` : undefined,
      }}
    >
      <div className="absolute inset-0 bg-linear-to-t from-black/95 via-black/60 to-black/25" />
      <div className="relative z-10 flex h-full flex-1 flex-col p-4">
        <div className="flex min-w-0 items-center gap-3">
          <Avatar className="h-12 w-12 shrink-0 border border-white/40">
            <AvatarImage src={data.photo} alt={data.name ?? "Professionnel"} />
            <AvatarFallback>{data.name?.charAt(0) ?? "P"}</AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <h3 className="truncate text-sm font-semibold">
              {data.name ?? "Professionnel"}
            </h3>
            <p className="truncate text-xs text-white/80">
              <span className="capitalize">{data.category ?? "Service"}</span>
              {data.rating && <span> · ⭐ {data.rating}</span>}
            </p>
          </div>
        </div>

        <p className="mt-3 text-sm font-medium">{price}</p>
        <div className="mt-auto flex flex-col gap-2 pt-4">
          <div className="min-w-0 text-[11px] text-white/85">
            <p className="flex items-center gap-1">
              <MapPin size={12} className="shrink-0" />
              <span className="truncate">
                {location || "Localisation non renseignée"}
              </span>
            </p>
            <p className="mt-1 truncate">
              {data.disponibility || "Disponibilité non renseignée"}
            </p>
          </div>

          <p className="flex items-center gap-2 text-xs text-white/90">
            <Phone size={14} className="shrink-0" />
            {data.telephone ? (
              <a href={`tel:${data.telephone}`} className="truncate hover:underline">
                {data.telephone}
              </a>
            ) : (
              <span className="text-white/60">Numéro indisponible</span>
            )}
          </p>

          {data.description && (
            <p className="line-clamp-2 text-xs leading-relaxed text-white/80">
              {data.description}
            </p>
          )}

          <Link
            to={profilePath}
            state={{ professional: data }}
            className="flex h-9 items-center justify-center rounded-md bg-white px-3 text-sm font-semibold text-black transition-colors hover:bg-white/85"
          >
            Voir le profil
          </Link>

        </div>
      </div>
    </article>
  )
}
