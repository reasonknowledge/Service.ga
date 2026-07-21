"use client"

import { ArrowDownIcon, ArrowUpIcon, CornerDownLeftIcon } from "lucide-react"
import { Fragment, useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandCollection,
  CommandDialog,
  CommandDialogPopup,
  CommandDialogTrigger,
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
import { groupedItems, serviceCatalog } from "#data/data-service-plus.tsx"

export interface Item {
  value: string
  label: string
  shortcut?: string
}

export interface Group {
  value: string
  items: Item[]
}

export function ServicePlus() {
  const [open, setOpen] = useState(false)
  const [selectedService, setSelectedService] = useState<Item | null>(null)

  function handleItemClick(item: Item) {
    setSelectedService(item)
    setOpen(false)
  }

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "j" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((current) => !current)
      }
    }

    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-10 rounded-3xl border border-border bg-card p-8 shadow-sm">
        <div className="space-y-3">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">
            Service&apos;Plus
          </h1>
          <p className="max-w-2xl text-muted-foreground sm:text-lg">
            Découvrez les services disponibles au Gabon et utilisez la palette
            de commande pour rechercher rapidement ce dont vous avez besoin.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button variant="outline" onClick={() => setOpen(true)}>
              Ouvrir la palette de commande
            </Button>
            <div className="rounded-2xl border border-input bg-secondary/10 px-4 py-3 text-sm text-foreground">
              Raccourci clavier :{" "}
              <span className="font-semibold">Ctrl + J</span> ou{" "}
              <span className="font-semibold">⌘ + J</span>
            </div>
          </div>
          {selectedService ? (
            <div className="rounded-2xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-foreground">
              Service sélectionné : <strong>{selectedService.label}</strong>
            </div>
          ) : null}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {serviceCatalog.map((service) => (
          <div
            key={service}
            className="rounded-3xl border border-border bg-background p-5 shadow-sm dark:bg-card"
          >
            <h2 className="text-base font-semibold text-foreground">
              {service}
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Service disponible dans tout le Gabon. Cliquez sur la commande
              pour le sélectionner rapidement.
            </p>
          </div>
        ))}
      </div>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandDialogTrigger
          className="my-2"
          render={<Button variant="outline" />}
        >
          Ouvrir Command Palette
          <KbdGroup>
            <Kbd>⌘</Kbd>
            <Kbd>J</Kbd>
          </KbdGroup>
        </CommandDialogTrigger>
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
                            onClick={() => handleItemClick(item)}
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
    </div>
  )
}
