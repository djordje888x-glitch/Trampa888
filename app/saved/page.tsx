"use client"

import Link from "next/link"
import { Heart } from "lucide-react"
import { useEffect, useState } from "react"
import { carFeed } from "@/lib/cars"
import { getSavedIds } from "@/lib/saved"
import { CarCard } from "@/components/CarCard"

export default function SavedPage() {
  const [ids, setIds] = useState<string[]>([])

  useEffect(() => {
    setIds(getSavedIds())
    const sync = () => setIds(getSavedIds())
    window.addEventListener("auto-trampa:saved-changed", sync)
    return () => window.removeEventListener("auto-trampa:saved-changed", sync)
  }, [])

  const savedCars = carFeed.filter((c) => ids.includes(c.id))

  return (
    <main className="min-h-dvh">
      <header className="sticky top-0 z-30 border-b border-border bg-background/90 px-4 py-4 backdrop-blur">
        <h1 className="text-xl font-bold tracking-tight">Sačuvano</h1>
        <p className="text-sm text-muted-foreground">{savedCars.length} sačuvanih oglasa</p>
      </header>

      <section className="px-4 py-5">
        {savedCars.length === 0 ? (
          <div className="mt-16 flex flex-col items-center text-center">
            <div className="grid size-16 place-items-center rounded-full bg-muted">
              <Heart className="size-7 text-muted-foreground" aria-hidden="true" />
            </div>
            <h2 className="mt-4 font-semibold">Još nema sačuvanih oglasa</h2>
            <p className="mt-1 max-w-xs text-sm text-muted-foreground">
              Tapni na srce na oglasu da ga sačuvaš ovde za kasnije.
            </p>
            <Link
              href="/"
              className="mt-5 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
            >
              Pogledaj predloge
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {savedCars.map((car) => (
              <CarCard
                key={car.id}
                car={car}
                showDoplata
                variant="removable"
                onRemove={(id) => setIds((prev) => prev.filter((x) => x !== id))}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  )
}
