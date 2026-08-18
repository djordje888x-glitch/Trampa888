"use client"

import { Search as SearchIcon } from "lucide-react"
import { useMemo, useState } from "react"
import { carFeed, type Karoserija } from "@/lib/cars"
import { CarCard } from "@/components/CarCard"
import { cn } from "@/lib/utils"

const filteri: Karoserija[] = ["SUV", "Karavan", "Limuzina"]

export default function SearchPage() {
  const [query, setQuery] = useState("")
  const [aktivni, setAktivni] = useState<Karoserija | null>(null)

  const rezultati = useMemo(() => {
    const q = query.trim().toLowerCase()
    return carFeed.filter((car) => {
      const matchTekst =
        q === "" ||
        car.naziv.toLowerCase().includes(q) ||
        car.lokacija.toLowerCase().includes(q)
      const matchKaroserija = aktivni === null || car.karoserija === aktivni
      return matchTekst && matchKaroserija
    })
  }, [query, aktivni])

  return (
    <main className="min-h-dvh">
      <header className="sticky top-0 z-30 space-y-3 border-b border-border bg-background/90 px-4 py-4 backdrop-blur">
        <h1 className="text-xl font-bold tracking-tight">Pretraga</h1>

        <div className="relative">
          <SearchIcon
            className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Pretraži po nazivu ili gradu…"
            aria-label="Pretraga vozila"
            className="w-full rounded-full border border-border bg-card py-2.5 pl-10 pr-4 text-sm outline-none ring-primary/40 focus:ring-2"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {filteri.map((f) => {
            const active = aktivni === f
            return (
              <button
                key={f}
                type="button"
                aria-pressed={active}
                onClick={() => setAktivni(active ? null : f)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:text-foreground",
                )}
              >
                {f}
              </button>
            )
          })}
        </div>
      </header>

      <section className="px-4 py-5">
        <p className="mb-3 text-sm text-muted-foreground">{rezultati.length} rezultata</p>
        {rezultati.length === 0 ? (
          <p className="mt-16 text-center text-sm text-muted-foreground">
            Nema vozila za zadate kriterijume.
          </p>
        ) : (
          <div className="space-y-4">
            {rezultati.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        )}
      </section>
    </main>
  )
}
