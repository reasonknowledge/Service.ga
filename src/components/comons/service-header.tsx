import { CardStack } from "@/components/ruixen/card-stack"
import { cardStackItems } from "@/data/data-images-utility"

export default function Service() {
  return (
    <div className="mx-auto flex w-full flex-col items-center justify-center">
      <CardStack autoAdvance pauseOnHover items={cardStackItems} />
    </div>
  )
}