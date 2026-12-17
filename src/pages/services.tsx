import { Fragment, useEffect, useLayoutEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import { gsap } from "gsap"
import { services } from "@/data/data-services"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { apiEndpoints } from "@/config/api"
import { toast } from "sonner"
import {
  Command,
  CommandCollection,
  CommandDialog,
  CommandDialogPopup,
  CommandEmpty,
  CommandFooter,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandList,
  CommandPanel,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { groupedItems } from "#data/data-service-plus.tsx"
import {
  ArrowDownIcon,
  ArrowUpIcon,
  CornerDownLeftIcon,
  SearchIcon,
} from "lucide-react"

interface Item {
  value: string
  label: string
  shortcut?: string
}

interface Group {
  value: string
  items: Item[]
}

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
  const [newProfession, setNewProfession] = useState("")
  const [professionSubmitting, setProfessionSubmitting] = useState(false)
  const [professionFeedback, setProfessionFeedback] = useState<{
    type: "error"
    message: string
  } | null>(null)
  const [commandOpen, setCommandOpen] = useState(false)
  const professionSubmitInProgress = useRef(false)

  const handleItemClick = () => {
    setCommandOpen(false)
  }

  const handleSubmitProfession = async (e: React.FormEvent) => {
    e.preventDefault()
    if (professionSubmitInProgress.current) return

    const profession = newProfession.trim()
    if (profession.length < 2) {
      setProfessionFeedback({
        type: "error",
        message: "Saisissez un nom de métier d’au moins 2 caractères.",
      })
      return
    }

    professionSubmitInProgress.current = true
    setProfessionSubmitting(true)
    setProfessionFeedback(null)

    try {
      const response = await fetch(apiEndpoints.contact.suggestProfession, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profession }),
      })
      let payload: unknown
      try {
        payload = await response.json()
      } catch {
        throw new Error(
          "Le serveur a renvoyé une réponse invalide. Réessayez plus tard."
        )
      }
      const responseMessage =
        payload &&
        typeof payload === "object" &&
        "message" in payload &&
        typeof payload.message === "string"
          ? payload.message
          : null

      if (!response.ok) {
        throw new Error(
          responseMessage ?? "Impossible d’envoyer votre suggestion."
        )
      }
      if (!responseMessage) {
        throw new Error(
          "Le serveur n’a pas confirmé l’envoi de votre suggestion."
        )
      }

      setNewProfession("")
      toast.success("Merci ! Votre suggestion de métier a été envoyée.")
    } catch (requestError) {
      setProfessionFeedback({
        type: "error",
        message:
          requestError instanceof Error
            ? requestError.message
            : "Impossible d’envoyer votre suggestion.",
      })
    } finally {
      professionSubmitInProgress.current = false
      setProfessionSubmitting(false)
    }
  }

  useEffect(() => {
    Promise.all(services.map((s) =>
          new Promise<void>((resolve) => {
            const img = new Image()
            img.src = s.img
            img.onload = img.onerror = () => resolve()
          })
      )
    ).then(() => setImagesReady(true))
  }, [])

  useLayoutEffect(() => {
    if (!imagesReady) return
    services.forEach((s, i) => {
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
  }, [imagesReady, animateFrom, blurToFocus, duration, ease, stagger])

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
        className={`${className} relative cursor-pointer overflow-hidden rounded-2xl`}
        onClick={() => window.open(s.url, "_blank", "noopener")}
        onMouseEnter={() => handleEnter(id)}
        onMouseLeave={() => handleLeave(id)}
      >
        <img
          src={s.img}
          alt={s.title}
          className="h-full w-full rounded-2xl border object-cover dark:border-card"
        />
        <span className="absolute bottom-4 left-4 text-sm font-medium text-white drop-shadow">
          {s.title}
        </span>
      </div>
    )
  }

  return (
    <div className="mb-10 flex flex-col gap-8 overflow-x-hidden px-4 py-2 sm:mb-16 sm:gap-10">
      {/* ── Desktop grid : hauteur plein écran, 4 colonnes ── */}
      <div className="hidden h-[calc(100vh-4rem)] grid-cols-4 gap-3 md:grid">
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

      <CommandDialog open={commandOpen} onOpenChange={setCommandOpen}>
        <CommandDialogPopup>
          <Command items={groupedItems}>
            <CommandInput placeholder="Rechercher un service au Gabon..." />
            <CommandPanel>
              <CommandEmpty>Aucun résultat trouvé.</CommandEmpty>
              <CommandList>
                {(group: Group) => (
                  <Fragment key={group.value}>
                    <CommandGroup items={group.items}>
                      <CommandGroupLabel>{group.value}</CommandGroupLabel>
                      <CommandCollection>
                        {(item: Item) => (
                          <CommandItem
                            key={item.value}
                            value={item.value}
                            onClick={() => handleItemClick()}
                          >
                            <span className="flex-1">{item.label}</span>
                            {item.shortcut && (
                              <CommandShortcut>{item.shortcut}</CommandShortcut>
                            )}
                          </CommandItem>
                        )}
                      </CommandCollection>
                    </CommandGroup>
                    <CommandSeparator />
                  </Fragment>
                )}
              </CommandList>
            </CommandPanel>
            <CommandFooter>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <KbdGroup>
                    <Kbd>
                      <ArrowUpIcon />
                    </Kbd>
                    <Kbd>
                      <ArrowDownIcon />
                    </Kbd>
                  </KbdGroup>
                  <span>Navigation</span>
                </div>
                <div className="flex items-center gap-2">
                  <Kbd>
                    <CornerDownLeftIcon />
                  </Kbd>
                  <span>Ouvrir</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Kbd>Esc</Kbd>
                <span>Fermer</span>
              </div>
            </CommandFooter>
          </Command>
        </CommandDialogPopup>
      </CommandDialog>

      <div className="mx-auto mt-64 flex w-full max-w-3xl justify-center px-2 sm:px-0">
        <div className="flex w-full max-w-2xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-center sm:gap-4">
          <Button
            className="w-full sm:w-auto"
            variant="outline"
            onClick={() => setCommandOpen(true)}
          >
            <SearchIcon className="mr-2 h-4 w-4" />
            Recherche rapide
          </Button>
          <Link to="/serviceplus" className="w-full sm:w-auto">
            <Button className="w-full sm:w-auto" variant="outline">
              Aller à Service Plus
            </Button>
          </Link>
        </div>
      </div>

      {/* ── Demande de nouvelle profession ── */}
      <div className="mx-auto flex justify-center rounded-2xl border border-border bg-gray-50 p-2 dark:bg-card sm:w-md md:p-8">
        <form
          onSubmit={handleSubmitProfession}
          className="flex w-full max-w-xl flex-col gap-3"
        >
          <div className="flex flex-col gap-3">
            <h2 className="text-center text-sm sm:text-base">
              Vous ne trouvez pas votre métier ? Ajoutez-le
            </h2>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Input
                id="profession"
                name="profession"
                type="text"
                aria-label="Nom du métier à suggérer"
                placeholder="Ex. : Menuisier, jardinier..."
                value={newProfession}
                onChange={(e) => {
                  setNewProfession(e.target.value)
                  setProfessionFeedback(null)
                }}
                minLength={2}
                maxLength={100}
                autoComplete="off"
                required
                disabled={professionSubmitting}
              />
              <Button
                type="submit"
                className="sm:w-auto"
                disabled={professionSubmitting || newProfession.trim().length < 2}
              >
                {professionSubmitting ? "Envoi..." : "Envoyer"}
              </Button>
            </div>
            {professionFeedback && (
              <p
                role="alert"
                className="text-sm text-destructive"
              >
                {professionFeedback.message}
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}
