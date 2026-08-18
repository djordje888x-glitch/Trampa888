"use client"

import Image from "next/image"
import { Car as CarIcon, ChevronDown } from "lucide-react"
import { carFeed, myCar, formatEuro } from "@/lib/cars"
import { CarCard } from "@/components/CarCard"

export default function HomePage() {
  return (
    <main className="min-h-dvh">
      <header className="sticky top-0 z-30 border-b border-border bg-background/90 px-4 py-3 backdrop-blur">
        <div className="flex items-center gap-2">
          <div className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">
            <CarIcon className="size-5" aria-hidden="true" />
          </div>
          <h1 className="text-lg font-bold tracking-tight">Auto Trampa</h1>
        </div>
      </header>

      {/* Selektor vozila */}
      <section className="px-4 pt-4" aria-label="Izabrano vozilo za trampu">
        <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Trampiš sa
        </p>
        <button
          type="button"
          className="flex w-full items-center gap-3 rounded-2xl border border-border bg-card p-3 text-left shadow-sm"
        >
          <div className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-muted">
            <Image src={myCar.slika || "/placeholder.svg"} alt={myCar.naziv} fill className="object-cover" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate font-semibold">{myCar.naziv}</p>
            <p className="text-sm text-muted-foreground">
              {myCar.godiste}. · {myCar.snaga} KS · {formatEuro(myCar.cena)}
            </p>
          </div>
          <ChevronDown className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
        </button>
      </section>

      {/* Match feed */}
      <section className="px-4 py-5" aria-label="Predlozi za trampu">
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="text-base font-semibold">Predlozi za trampu</h2>
          <span className="text-sm text-muted-foreground">{carFeed.length} oglasa</span>
        </div>
        <div className="space-y-4">
          {carFeed.map((car) => (
            <CarCard key={car.id} car={car} showDoplata />
          ))}
        </div>
      </section>
    </main>
  )
}
