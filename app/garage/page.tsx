import Image from "next/image"
import { Wrench, Calendar, Gauge, Fuel, MapPin, Zap } from "lucide-react"
import { myCar, formatEuro } from "@/lib/cars"

const specs = [
  { icon: Calendar, label: "Godište", value: `${myCar.godiste}.` },
  { icon: Gauge, label: "Kilometraža", value: `${myCar.kilometraza.toLocaleString("sr-RS")} km` },
  { icon: Fuel, label: "Gorivo", value: myCar.gorivo },
  { icon: Zap, label: "Snaga", value: `${myCar.snaga} KS` },
  { icon: MapPin, label: "Lokacija", value: myCar.lokacija },
]

export default function GaragePage() {
  return (
    <main className="min-h-dvh">
      <header className="sticky top-0 z-30 border-b border-border bg-background/90 px-4 py-4 backdrop-blur">
        <h1 className="text-xl font-bold tracking-tight">Garaža</h1>
        <p className="text-sm text-muted-foreground">Tvoje vozilo za trampu</p>
      </header>

      <section className="px-4 py-5">
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          <div className="relative aspect-[16/10] w-full bg-muted">
            <Image
              src={myCar.slika || "/placeholder.svg"}
              alt={myCar.naziv}
              fill
              sizes="(max-width: 448px) 100vw, 448px"
              className="object-cover"
              priority
            />
          </div>

          <div className="space-y-4 p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold">{myCar.naziv}</h2>
                <p className="text-sm text-muted-foreground">{myCar.model}</p>
              </div>
              <p className="shrink-0 font-mono text-xl font-bold text-primary">{formatEuro(myCar.cena)}</p>
            </div>

            <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{myCar.opis}</p>

            <dl className="grid grid-cols-2 gap-3 border-t border-border pt-4">
              {specs.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-2.5">
                  <div className="grid size-9 shrink-0 place-items-center rounded-lg bg-muted">
                    <Icon className="size-4 text-muted-foreground" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <dt className="text-xs text-muted-foreground">{label}</dt>
                    <dd className="truncate text-sm font-medium">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Modifikacije */}
        <div className="mt-5 rounded-2xl border border-border bg-card p-4 shadow-sm">
          <div className="mb-3 flex items-center gap-2">
            <Wrench className="size-5 text-primary" aria-hidden="true" />
            <h3 className="font-semibold">Modifikacije</h3>
          </div>
          <ul className="flex flex-wrap gap-2">
            {myCar.modifikacije.map((mod) => (
              <li
                key={mod}
                className="rounded-full bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary"
              >
                {mod}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  )
}
