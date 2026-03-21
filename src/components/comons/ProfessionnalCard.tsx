import { useId } from "react"
import { ImagesSlider } from "@/components/ui/images-slider"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { MapPin, Phone } from "lucide-react"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionPanel,
} from "@/components/ui/accordion"
import type { PropsComons } from "@/components/comons/props-comons"

export function ProfessionnalCard({ data }: { data: PropsComons }) {
  const cardId = useId()

  return (
    <div className="w-full rounded-xl bg-card">
      <Accordion>
        <AccordionItem value={`profil-${cardId}`}>
          {/* header de la card */}
          <div className="flex gap-3 p-3">
            <Avatar className="h-11 w-11 shrink-0">
              <AvatarImage src={data.photo} alt={data.name} />
              <AvatarFallback>{data.name?.charAt(0)}</AvatarFallback>
            </Avatar>

            <div className="flex w-full min-w-0 flex-col gap-1">
              {/* ligne 1 — nom + prix */}
              <div className="flex items-center justify-between gap-1">
                <p className="font-semibold truncate text-sm">{data.name}</p>
                <p className="text-xs font-medium text-muted-foreground whitespace-nowrap">
                  {data.price} FCFA
                </p>
              </div>

              {/* ligne 2 — métier · localisation */}
              <div className="flex w-full items-center justify-between text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <span className="capitalize">{data.category}</span>
                  <span className="flex items-center text-[10px]">⭐ {data.rating}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin size={11} className="shrink-0" />
                  <span>{data.city}</span>
                </div>
              </div>

              {/* ligne 3 — dispo + boutons */}
              <div className="flex items-center justify-between gap-1 mt-1">
                <p className="text-[10px] text-muted-foreground whitespace-nowrap">
                  {data.disponibility}
                </p>
                <div className="flex gap-1">
                  <a
                    href={`tel:${data.telephone}`}
                    className="flex h-6 w-8 items-center justify-center rounded-md border bg-black text-white hover:bg-black/80"
                  >
                    <Phone size={12} />
                  </a>
                  <AccordionTrigger className="flex h-6 w-19 cursor-pointer items-center justify-center rounded-md border bg-black px-1 py-1 text-[10px] text-white hover:bg-black/80 [&>svg]:hidden">
                    voir profil
                  </AccordionTrigger>
                </div>
              </div>
            </div>
          </div>

          <AccordionPanel className="px-3 pb-3">
            <div className="mt-2 border-t pt-2 text-xs text-foreground">
              <p>{data.description}</p>
              
              {data.portfolio && data.portfolio.length > 0 && (
                <div className="mt-4 flex flex-col gap-2">
                  <p className="font-medium text-muted-foreground">Réalisations :</p>
                  <ImagesSlider
                    images={data.portfolio}
                    className="h-40 w-full rounded-lg"
                    overlay={false}
                  >
                    <div />
                  </ImagesSlider>
                </div>
              )}
            </div>
          </AccordionPanel>
        </AccordionItem>
      </Accordion>
    </div>
  )
}
