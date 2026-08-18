"use client"

import Image from "next/image"
import { Heart, MapPin, Calendar, Gauge, Fuel, X } from "lucide-react"
import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import { type Car, myCar, formatEuro } from "@/lib/cars"
import { getSavedIds, toggleSaved, removeSaved } from "@/lib/saved"

function DoplataBadge({ car }: { car: Car }) {
  const razlika = car.cena - myCar.cena
  const prag = 200

  let label: string
  let tone: string
  if (razlika > prag) {
    label = `Doplaćuješ ${formatEuro(razlika)}`
    tone = "bg-destructive/10 text-destructive"
  } else if (razlika < -prag) {
    label = `Vlasnik doplaćuje ${formatEuro(-razlika)}`
    tone = "bg-emerald-500/15 text-emerald-700"
  } else {
    label = "Direktna zamena"
    tone = "bg-primary/10 text-primary"
  }

  return (
    <span className={cn("rounded-full px-3 py-1 text-xs font-semibold", tone)}>{label}</span>
  )
}

export function CarCard({
  car,
  showDoplata = false,
  variant = "default",
  onRemove,
}: {
  car: Car
  showDoplata?: boolean
  variant?: "default" | "removable"
  onRemove?: (id: string) => void
}) {
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    setSaved(getSavedIds().includes(car.id))
    const sync = () => setSaved(getSavedIds().includes(car.id))
    window.addEventListener("auto-trampa:saved-changed", sync)
    return () => window.removeEventListener("auto-trampa:saved-changed", sync)
  }, [car.id])

  return (
    <article className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <div className="relative aspect-[16/10] w-full bg-muted">
        <Image
          src={car.slika || "/placeholder.svg"}
          alt={`${car.naziv}, ${car.godiste}. godište`}
          fill
          sizes="(max-width: 448px) 100vw, 448px"
          className="object-cover"
        />
        <span className="absolute left-3 top-3 rounded-full bg-card/90 px-2.5 py-1 text-xs font-medium text-card-foreground backdrop-blur">
          {car.karoserija}
        </span>

        {variant === "removable" ? (
          <button
            type="button"
            aria-label="Ukloni iz sačuvanih"
            onClick={() => {
              removeSaved(car.id)
              onRemove?.(car.id)
            }}
            className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-card/90 text-muted-foreground backdrop-blur transition-colors hover:text-destructive"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            aria-pressed={saved}
            aria-label={saved ? "Ukloni iz sačuvanih" : "Sačuvaj oglas"}
            onClick={() => setSaved(toggleSaved(car.id).includes(car.id))}
            className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-card/90 backdrop-blur transition-transform active:scale-90"
          >
            <Heart
              className={cn("size-5", saved ? "fill-destructive text-destructive" : "text-muted-foreground")}
              aria-hidden="true"
            />
          </button>
        )}
      </div>

      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-pretty font-semibold leading-tight">{car.naziv}</h3>
          <p className="shrink-0 font-mono text-lg font-bold text-primary">{formatEuro(car.cena)}</p>
        </div>

        <ul className="grid grid-cols-2 gap-y-1.5 text-sm text-muted-foreground">
          <li className="flex items-center gap-1.5">
            <Calendar className="size-4" aria-hidden="true" /> {car.godiste}.
          </li>
          <li className="flex items-center gap-1.5">
            <Gauge className="size-4" aria-hidden="true" /> {car.kilometraza.toLocaleString("sr-RS")} km
          </li>
          <li className="flex items-center gap-1.5">
            <Fuel className="size-4" aria-hidden="true" /> {car.gorivo} · {car.snaga} KS
          </li>
          <li className="flex items-center gap-1.5">
            <MapPin className="size-4" aria-hidden="true" /> {car.lokacija}
          </li>
        </ul>

        {showDoplata && (
          <div className="flex items-center justify-between border-t border-border pt-3">
            <span className="text-xs text-muted-foreground">Za trampu sa tvojim BMW-om</span>
            <DoplataBadge car={car} />
          </div>
        )}
      </div>
    </article>
  )
}
