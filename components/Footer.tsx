"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Search, Heart, Warehouse, User } from "lucide-react"
import { cn } from "@/lib/utils"

const links = [
  { href: "/", label: "Početna", icon: Home },
  { href: "/search", label: "Pretraga", icon: Search },
  { href: "/saved", label: "Sačuvano", icon: Heart },
  { href: "/garage", label: "Garaža", icon: Warehouse },
  { href: "/profile", label: "Profil", icon: User },
]

export function Footer() {
  const pathname = usePathname()

  return (
    <nav
      aria-label="Glavna navigacija"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-card/95 backdrop-blur"
    >
      <ul className="mx-auto flex max-w-md items-stretch justify-between px-2">
        {links.map(({ href, label, icon: Icon }) => {
          const active = href === "/" ? pathname === "/" : pathname.startsWith(href)
          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium transition-colors",
                  active ? "text-primary" : "text-muted-foreground hover:text-foreground",
                )}
              >
                <Icon
                  className={cn("size-5", active && "fill-primary/15")}
                  strokeWidth={active ? 2.4 : 1.8}
                  aria-hidden="true"
                />
                {label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
