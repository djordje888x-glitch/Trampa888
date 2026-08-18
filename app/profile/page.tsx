import {
  User,
  Video,
  MapPin,
  Bell,
  Moon,
  ShieldCheck,
  HelpCircle,
  LogOut,
  ChevronRight,
} from "lucide-react"

const podesavanja = [
  { icon: Bell, label: "Obaveštenja" },
  { icon: Moon, label: "Tamna tema" },
  { icon: ShieldCheck, label: "Privatnost i sigurnost" },
  { icon: HelpCircle, label: "Pomoć i podrška" },
]

export default function ProfilePage() {
  return (
    <main className="min-h-dvh">
      <header className="sticky top-0 z-30 border-b border-border bg-background/90 px-4 py-4 backdrop-blur">
        <h1 className="text-xl font-bold tracking-tight">Profil</h1>
      </header>

      <section className="px-4 py-5">
        {/* Korisnik */}
        <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-sm">
          <div className="grid size-16 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
            <User className="size-8" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h2 className="truncate text-lg font-bold">Marko Marković</h2>
            <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Video className="size-4" aria-hidden="true" /> Video editor
            </p>
            <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="size-4" aria-hidden="true" /> Novi Sad
            </p>
          </div>
        </div>

        {/* Statistika */}
        <div className="mt-4 grid grid-cols-3 gap-3">
          {[
            { broj: "1", labela: "Vozilo" },
            { broj: "12", labela: "Trampe" },
            { broj: "4,9", labela: "Ocena" },
          ].map((s) => (
            <div key={s.labela} className="rounded-2xl border border-border bg-card p-3 text-center shadow-sm">
              <p className="font-mono text-xl font-bold text-primary">{s.broj}</p>
              <p className="text-xs text-muted-foreground">{s.labela}</p>
            </div>
          ))}
        </div>

        {/* Podešavanja */}
        <h3 className="mb-2 mt-6 text-sm font-semibold text-muted-foreground">Podešavanja</h3>
        <ul className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          {podesavanja.map(({ icon: Icon, label }) => (
            <li key={label}>
              <button
                type="button"
                className="flex w-full items-center gap-3 border-b border-border px-4 py-3.5 text-left last:border-b-0 transition-colors hover:bg-muted"
              >
                <Icon className="size-5 text-muted-foreground" aria-hidden="true" />
                <span className="flex-1 text-sm font-medium">{label}</span>
                <ChevronRight className="size-4 text-muted-foreground" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border border-border bg-card px-4 py-3.5 text-sm font-semibold text-destructive shadow-sm transition-colors hover:bg-muted"
        >
          <LogOut className="size-5" aria-hidden="true" /> Odjava
        </button>
      </section>
    </main>
  )
}
