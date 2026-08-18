"use client"

const KEY = "auto-trampa:saved"

export function getSavedIds(): string[] {
  if (typeof window === "undefined") return []
  try {
    const raw = window.localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as string[]) : []
  } catch {
    return []
  }
}

export function setSavedIds(ids: string[]): void {
  if (typeof window === "undefined") return
  window.localStorage.setItem(KEY, JSON.stringify(ids))
  window.dispatchEvent(new Event("auto-trampa:saved-changed"))
}

export function toggleSaved(id: string): string[] {
  const ids = getSavedIds()
  const next = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]
  setSavedIds(next)
  return next
}

export function removeSaved(id: string): string[] {
  const next = getSavedIds().filter((x) => x !== id)
  setSavedIds(next)
  return next
}
