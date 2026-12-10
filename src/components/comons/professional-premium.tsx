import { useEffect, useRef, useState, type PointerEvent } from "react"
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
  useVelocity,
  type AnimationPlaybackControls,
  type MotionValue,
} from "motion/react"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { ProfessionalRingCard } from "@/components/comons/ProfessionalRingCard"
import { DataProfessionnals } from "@/data/data-professionnal"

const FEATURED_PROFESSIONALS = DataProfessionnals
  .map((professional, index) => ({ ...professional, id: index + 1 }))
  .filter(
    (professional, index, professionals) =>
      professionals.findIndex(
        (candidate) => candidate.category === professional.category
      ) === index
  )
  .slice(0, 5)

const PATH = {
  x: [0, 0.56, 1.02, 1.36, 1.62, 1.78],
  z: [0, -0.28, -0.62, -1.0, -1.35, -1.6],
  turn: [0, 34, 56, 72, 82, 88],
  fade: [1, 1, 1, 0.97, 0.85, 0],
  stretch: [1, 1, 1, 1.06, 1.18, 1.3],
}

function along(points: number[], a: number) {
  const u = Math.max(0, Math.min(points.length - 1, a * 2))
  const i = Math.min(points.length - 2, Math.floor(u))
  const t = u - i
  const p0 = points[Math.max(0, i - 1)]
  const p1 = points[i]
  const p2 = points[i + 1]
  const p3 = points[Math.min(points.length - 1, i + 2)]
  const t2 = t * t
  const t3 = t2 * t
  return (
    0.5 *
    (2 * p1 +
      (-p0 + p2) * t +
      (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
      (-p0 + 3 * p1 - 3 * p2 + p3) * t3)
  )
}

const wrap = (value: number, count: number) =>
  ((value % count) + count) % count
const SPIN = [0.08, 0.82, 0.17, 1] as const

export function SpinRingStats() {
  const reduce = !!useReducedMotion()
  const count = FEATURED_PROFESSIONALS.length
  const stageRef = useRef<HTMLDivElement>(null)
  const inView = useInView(stageRef, { amount: 0.4 })
  const ring = useMotionValue(0)
  const speed = useVelocity(ring)
  const [front, setFront] = useState(0)
  const [cardW, setCardW] = useState(260)
  const [held, setHeld] = useState(false)
  const run = useRef<AnimationPlaybackControls | null>(null)
  const drag = useRef({ on: false, x: 0, start: 0, moved: false })

  useMotionValueEvent(ring, "change", (value) => {
    const index = wrap(Math.round(value), count)
    setFront((current) => (current === index ? current : index))
  })

  useEffect(() => {
    const element = stageRef.current
    if (!element) return
    const fit = () =>
      setCardW(Math.round(Math.max(176, Math.min(300, element.clientWidth * 0.28))))
    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const go = (to: number) => {
    run.current?.stop()
    if (reduce) {
      ring.set(to)
      return
    }
    run.current = animate(ring, to, { duration: 1.5, ease: SPIN })
  }
  const step = (direction: number) => go(Math.round(ring.get()) + direction)

  useEffect(() => {
    if (reduce || !inView || held) return
    const intervalId = window.setInterval(
      () => go(Math.round(ring.get()) + 1),
      3800
    )
    return () => window.clearInterval(intervalId)
    // go only reads refs and the motion value
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce, inView, held])

  useEffect(() => () => run.current?.stop(), [])

  const onDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return
    run.current?.stop()
    drag.current = {
      on: true,
      x: event.clientX,
      start: ring.get(),
      moved: false,
    }
    setHeld(true)
  }
  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    const currentDrag = drag.current
    if (!currentDrag.on) return
    const delta = event.clientX - currentDrag.x
    if (Math.abs(delta) > 5 && !currentDrag.moved) {
      currentDrag.moved = true
      try {
        event.currentTarget.setPointerCapture(event.pointerId)
      } catch {
        // Dragging works without pointer capture.
      }
    }
    if (currentDrag.moved) ring.set(currentDrag.start - delta / (cardW * 1.1))
  }
  const onUp = () => {
    const currentDrag = drag.current
    if (!currentDrag.on) return
    currentDrag.on = false
    setHeld(false)
    if (!currentDrag.moved) return
    const throwTo =
      ring.get() + Math.max(-2, Math.min(2, ring.getVelocity() * 0.18))
    run.current?.stop()
    const target = Math.round(throwTo)
    run.current = reduce
      ? null
      : animate(ring, target, {
          duration: 0.9,
          ease: [0.2, 0.8, 0.2, 1],
        })
    if (reduce) ring.set(target)
  }

  const pick = (index: number) => {
    if (drag.current.moved) return
    const current = ring.get()
    let distance = wrap(index - Math.round(current), count)
    if (distance > count / 2) distance -= count
    if (distance !== 0) go(Math.round(current) + distance)
  }

  const professional = FEATURED_PROFESSIONALS[front]
  const cardH = Math.round(cardW * 1.25)

  return (
    <section className="w-full overflow-hidden bg-neutral-50 px-5 py-16 text-foreground sm:px-8 md:py-24 dark:bg-neutral-950">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
          <div>
            <p className="text-sm text-muted-foreground">
              Découvrez nos profils
            </p>
            <h2 className="mt-4 max-w-[14ch] text-4xl leading-tight font-semibold tracking-tight sm:text-6xl">
              Des professionnels près de chez vous.
            </h2>
          </div>
          <p className="max-w-[40ch] text-base leading-relaxed text-muted-foreground md:justify-self-end">
            Faites défiler les profils et trouvez le professionnel qui
            correspond à votre besoin.
          </p>
        </div>
      </div>

      <div
        ref={stageRef}
        role="region"
        aria-roledescription="carrousel"
        aria-label="Professionnels à découvrir"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault()
            step(1)
          } else if (event.key === "ArrowLeft") {
            event.preventDefault()
            step(-1)
          }
        }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onPointerEnter={(event) =>
          event.pointerType === "mouse" && setHeld(true)
        }
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse" && !drag.current.on) {
            setHeld(false)
          }
        }}
        className="relative mx-auto mt-12 max-w-[1280px] cursor-grab select-none active:cursor-grabbing md:mt-16"
        style={{
          height: cardH + 140,
          touchAction: "pan-y",
          perspective: cardW * 3.4,
        }}
      >
        {[0, 1].map((position) => (
          <div
            key={position}
            aria-hidden
            className="pointer-events-none absolute left-1/2 h-24 w-[min(80%,820px)] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(74,114,82,0.2),transparent)]"
            style={{
              top: position === 0 ? -8 : undefined,
              bottom: position === 1 ? -8 : undefined,
            }}
          />
        ))}

        <div
          className="absolute left-1/2 top-1/2"
          style={{ transformStyle: "preserve-3d", width: 0, height: 0 }}
        >
          {FEATURED_PROFESSIONALS.map((item, index) => (
            <RingCard
              key={item.id}
              professional={item}
              index={index}
              count={count}
              ring={ring}
              speed={speed}
              width={cardW}
              height={cardH}
              onPick={() => pick(index)}
              isFront={index === front}
            />
          ))}
        </div>
      </div>

      <div className="mx-auto mt-8 flex max-w-[1200px] items-center justify-between gap-6 md:mt-10">
        <p className="text-sm" aria-live="polite">
          <span className="tabular-nums text-muted-foreground">
            {String(front + 1).padStart(2, "0")} /{" "}
            {String(count).padStart(2, "0")}
          </span>
          {professional && (
            <span className="ml-4">
              {professional.name} · {professional.category}
            </span>
          )}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            className="flex size-11 items-center justify-center rounded-lg border bg-background text-foreground transition-colors hover:bg-accent"
            aria-label="Professionnel précédent"
            onClick={() => step(-1)}
          >
            <ArrowLeft className="size-4" strokeWidth={1.8} />
          </button>
          <button
            type="button"
            className="flex size-11 items-center justify-center rounded-lg border bg-background text-foreground transition-colors hover:bg-accent"
            aria-label="Professionnel suivant"
            onClick={() => step(1)}
          >
            <ArrowRight className="size-4" strokeWidth={1.8} />
          </button>
        </div>
      </div>
    </section>
  )
}

function RingCard({
  professional,
  index,
  count,
  ring,
  speed,
  width,
  height,
  onPick,
  isFront,
}: {
  professional: (typeof FEATURED_PROFESSIONALS)[number]
  index: number
  count: number
  ring: MotionValue<number>
  speed: MotionValue<number>
  width: number
  height: number
  onPick: () => void
  isFront: boolean
}) {
  const offset = useTransform(
    ring,
    (value) => wrap(index - value + count / 2, count) - count / 2
  )
  const transform = useTransform(offset, (distance) => {
    const absoluteDistance = Math.abs(distance)
    const side = distance < 0 ? -1 : 1
    const x = side * along(PATH.x, absoluteDistance) * width
    const z = along(PATH.z, absoluteDistance) * width
    const turn = -side * along(PATH.turn, absoluteDistance)
    const stretch = along(PATH.stretch, absoluteDistance)
    return `translate(-50%, -50%) translate3d(${x.toFixed(2)}px, 0, ${z.toFixed(2)}px) rotateY(${turn.toFixed(2)}deg) scaleX(${stretch.toFixed(4)})`
  })
  const opacity = useTransform(offset, (distance) =>
    Math.max(0, Math.min(1, along(PATH.fade, Math.abs(distance))))
  )
  const filter = useTransform([offset, speed], ([distance, velocity]: number[]) => {
    const amount = Math.min(
      5,
      Math.abs(velocity) * (0.35 + Math.abs(distance)) * 1.1
    )
    return amount < 0.35 ? "none" : `blur(${amount.toFixed(2)}px)`
  })

  return (
    <motion.article
      onClick={onPick}
      aria-hidden={!isFront}
      inert={!isFront}
      className="absolute top-0 left-0 rounded-xl"
      style={{
        width,
        height,
        transform,
        opacity,
        filter,
        backfaceVisibility: "hidden",
        willChange: "transform",
      }}
    >
      <div className="h-full w-full [&>div]:h-full">
        <ProfessionalRingCard data={professional} />
      </div>
    </motion.article>
  )
}
