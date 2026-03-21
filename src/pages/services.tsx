import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { images } from "@/data/data-images-utility"

const services = [
  {
    id: "electrician",
    title: "Électricien",
    img: images.electrician,
    url: "/services/category/electrician",
  },
  {
    id: "plumber",
    title: "Plombier",
    img: images.plomber,
    url: "/services/category/plumber",
  },
  {
    id: "pinter",
    title: "Peintre",
    img: images.pinter,
    url: "/services/category/painter",
  },
  {
    id: "dresser",
    title: "Coiffeur",
    img: images.coiffeuse,
    url: "/services/category/other",
  },
  {
    id: "maçon",
    title: "Maçon",
    img: images.maçon,
    url: "/services/category/other",
  },
  {
    id: "driver",
    title: "Chauffeur",
    img: images.driver,
    url: "/services/category/driver",
  },
  {
    id: "profesor",
    title: "Répétiteur",
    img: images.profesor,
    url: "/services/category/other",
  },
  {
    id: "cleaner",
    title: "Déserbeur",
    img: images.cleaner,
    url: "/services/category/cleaner",
  },
]

interface ServicesBentoProps {
  ease?: string
  duration?: number
  stagger?: number
  animateFrom?: "bottom" | "top" | "left" | "right" | "random"
  scaleOnHover?: boolean
  hoverScale?: number
  blurToFocus?: boolean
}

export function Services({
  ease = "power3.out",
  duration = 0.6,
  stagger = 0.07,
  animateFrom = "bottom",
  scaleOnHover = true,
  hoverScale = 0.97,
  blurToFocus = true,
}: ServicesBentoProps) {
  const desktopRefs = useRef<Record<string, HTMLDivElement | null>>({})
  const mobileRefs = useRef<Record<string, HTMLDivElement | null>>({})
  const [imagesReady, setImagesReady] = useState(false)

  useEffect(() => {
    Promise.all(
      services.map(
        (s) =>
          new Promise<void>((resolve) => {
            const img = new Image()
            img.src = s.img
            img.onload = img.onerror = () => resolve()
          })
      )
    ).then(() => setImagesReady(true))
  }, [])

  const getInitialOffset = (from: typeof animateFrom) => {
    const dirs = ["top", "bottom", "left", "right"]
    const resolved =
      from === "random" ? dirs[Math.floor(Math.random() * dirs.length)] : from
    switch (resolved) {
      case "top":
        return { y: -120, x: 0 }
      case "left":
        return { y: 0, x: -120 }
      case "right":
        return { y: 0, x: 120 }
      default:
        return { y: 120, x: 0 }
    }
  }

  useLayoutEffect(() => {
    if (!imagesReady) return
    services.forEach((s, i) => {
      const from = getInitialOffset(animateFrom)
      const init = {
        opacity: 0,
        x: from.x,
        y: from.y,
        ...(blurToFocus && { filter: "blur(8px)" }),
      }
      const to = {
        opacity: 1,
        x: 0,
        y: 0,
        ...(blurToFocus && { filter: "blur(0px)" }),
        duration,
        ease,
        delay: i * stagger,
      }
      // Anime les deux maps : desktop et mobile
      const targets = [
        desktopRefs.current[s.id],
        mobileRefs.current[s.id],
      ].filter(Boolean)
      targets.forEach((el) => gsap.fromTo(el!, init, to))
    })
  }, [imagesReady])

  const handleEnter = (id: string) => {
    if (!scaleOnHover) return
    const targets = [desktopRefs.current[id], mobileRefs.current[id]].filter(
      Boolean
    )
    targets.forEach((el) =>
      gsap.to(el!, { scale: hoverScale, duration: 0.3, ease: "power2.out" })
    )
  }

  const handleLeave = (id: string) => {
    if (!scaleOnHover) return
    const targets = [desktopRefs.current[id], mobileRefs.current[id]].filter(
      Boolean
    )
    targets.forEach((el) =>
      gsap.to(el!, { scale: 1, duration: 0.3, ease: "power2.out" })
    )
  }

  const cell = (id: string, className: string, refMap: typeof desktopRefs) => {
    const s = services.find((x) => x.id === id)!
    return (
      <div
        key={id}
        ref={(el) => {
          refMap.current[id] = el
        }}
        className={`${className} relative cursor-pointer overflow-hidden rounded-2xl border`}
        onClick={() => window.open(s.url, "_blank", "noopener")}
        onMouseEnter={() => handleEnter(id)}
        onMouseLeave={() => handleLeave(id)}
      >
        <img src={s.img} alt={s.title} className="h-full w-full object-cover" />
        <span className="absolute bottom-4 left-4 text-sm font-medium text-white drop-shadow">
          {s.title}
        </span>
      </div>
    )
  }

  return (
    <div className="px-4 py-6">
      {/* ── Desktop grid : hauteur plein écran, 4 colonnes ── */}
      <div className="hidden h-screen grid-cols-4 gap-3 md:grid">
        <div className="flex flex-col gap-3">
          {cell("electrician", "flex-3", desktopRefs)}
          {cell("cleaner", "flex-2", desktopRefs)}
        </div>
        <div className="flex flex-col gap-3">
          {cell("plumber", "flex-2", desktopRefs)}
          {cell("dresser", "flex-3", desktopRefs)}
        </div>
        <div className="flex flex-col gap-3">
          {cell("pinter", "flex-3", desktopRefs)}
          {cell("maçon", "flex-2", desktopRefs)}
        </div>
        <div className="flex flex-col gap-3">
          {cell("driver", "flex-1", desktopRefs)}
          {cell("profesor", "flex-2", desktopRefs)}
          {cell("cleaner", "flex-1", desktopRefs)}
        </div>
      </div>

      {/* ── Mobile bento : hauteur auto, scroll naturel ── */}
      <div className="grid grid-cols-2 gap-2.5 md:hidden">
        {cell("electrician", "h-44", mobileRefs)}
        {cell("plumber", "h-44", mobileRefs)}
        {cell("pinter", "col-span-2 h-36", mobileRefs)}
        {cell("dresser", "h-36", mobileRefs)}
        {cell("maçon", "h-36", mobileRefs)}
        {cell("driver", "h-28", mobileRefs)}
        {cell("profesor", "h-28", mobileRefs)}
        {cell("cleaner", "col-span-2 h-28", mobileRefs)}
      </div>
    </div>
  )
}
