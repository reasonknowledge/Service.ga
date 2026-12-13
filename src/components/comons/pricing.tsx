import { motion } from "framer-motion"
import { Check, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface BenefitProps {
  text: string
  checked: boolean
}

const Benefit = ({ text, checked }: BenefitProps) => {
  return (
    <div className="flex items-center gap-3">
      {checked ? (
        <span className="grid size-4 place-content-center rounded-full bg-primary text-sm text-primary-foreground">
          <Check className="size-3" />
        </span>
      ) : (
        <span className="grid size-4 place-content-center rounded-full bg-zinc-200 text-sm text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
          <X className="size-3" />
        </span>
      )}
      <span className="text-sm text-zinc-600 dark:text-zinc-300">{text}</span>
    </div>
  )
}

interface PricingCardProps {
  tier: string
  price: string
  priceValue?: number
  bestFor: string
  CTA: string
  benefits: Array<{ text: string; checked: boolean }>
  className?: string
  featured?: boolean
  buttonTextClassName?: string
  onSubscribe?: (plan: {
    tier: string
    price: string
    priceValue: number
  }) => void
}

export const PricingCard = ({
  tier,
  price,
  priceValue = 0,
  bestFor,
  CTA,
  benefits,
  className,
  featured = false,
  buttonTextClassName,
  onSubscribe,
}: PricingCardProps) => {
  return (
    <motion.div
      initial={{ filter: "blur(2px)" }}
      whileInView={{ filter: "blur(0px)" }}
      transition={{ duration: 0.5, ease: "easeInOut", delay: 0.25 }}
    >
      <Card
        className={cn(
          "relative h-full w-full overflow-hidden border",
          "dark:border-zinc-700 dark:bg-linear-to-br dark:from-zinc-950/50 dark:to-zinc-900/80",
          "border-zinc-200 bg-linear-to-br from-zinc-50/50 to-zinc-100/80",
          "p-6",
          className
        )}
      >
        <div className="flex flex-col items-center border-b border-zinc-200 pb-6 dark:border-zinc-700">
          {featured && (
            <span className="mb-4 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              Formule mise en avant
            </span>
          )}
          <span className="mb-6 inline-block text-zinc-900 dark:text-black">
            {tier}
          </span>
          <span className="mb-3 inline-block text-4xl font-medium">
            {price}
          </span>
          <span className="bg-linear-to-br from-zinc-700 to-zinc-900 bg-clip-text text-center text-transparent dark:bg-linear-to-br dark:from-zinc-200 dark:to-zinc-500">
            {bestFor}
          </span>
        </div>
        <div className="space-y-4 py-9">
          {benefits.map((benefit, index) => (
            <Benefit key={index} {...benefit} />
          ))}
        </div>
        <Button
          style={{ borderRadius: "12px" }}
          className={cn(
            "w-full rounded-xl border-none dark:bg-white",
            buttonTextClassName
          )}
          variant={featured ? "default" : "ghost"}
          onClick={() => onSubscribe?.({ tier, price, priceValue })}
        >
          {CTA}
        </Button>
      </Card>
    </motion.div>
  )
}
