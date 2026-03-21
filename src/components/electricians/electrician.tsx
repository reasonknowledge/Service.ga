import type { PropsComons } from "../comons/props-comons"
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar"

export interface PropsElectrician extends PropsComons {}

export default function Electrician({
  electrician,
}: {
  electrician: PropsElectrician
}) {
  return (
    <div className="relative bg-gray-300 h-64 border bg-[url(coiffeuse.png)] bg-cover p-2">
      <div className="flex w-full items-center justify-end gap-1">
        <span className="h-2 w-2 animate-pulse rounded-full bg-green-500"></span>
        <span className="text-sm">{electrician.disponibility}</span>
      </div>
      <div className="flex items-end justify-between">
        <div>
          <Avatar className="h-12 w-12">
            <AvatarImage src={electrician.photo} alt={electrician.name} />
            <AvatarFallback className="text-lg font-bold">N</AvatarFallback>
          </Avatar>
          <div>
            <div className="text-lg italic font-roboto text-white">{electrician.name}</div>
            <div className="ml-2">{electrician.category}</div>
          </div>
        </div>
        <div>
          <span>{electrician.price}</span>
        </div>
      </div>
    </div>
  )
}
