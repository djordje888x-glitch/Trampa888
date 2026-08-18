export type Karoserija = "Limuzina" | "Karavan" | "SUV" | "Hečbek"

export type Car = {
  id: string
  naziv: string
  marka: string
  model: string
  slika: string
  cena: number
  godiste: number
  kilometraza: number
  gorivo: string
  snaga: number // KS
  karoserija: Karoserija
  lokacija: string
}

export type MyCar = Car & {
  opis: string
  modifikacije: string[]
}

// Moj automobil
export const myCar: MyCar = {
  id: "my-e60",
  naziv: "BMW E60 525d",
  marka: "BMW",
  model: "E60 525d M57",
  slika: "/cars/bmw-e60.png",
  cena: 7800,
  godiste: 2007,
  kilometraza: 268000,
  gorivo: "Dizel",
  snaga: 197,
  karoserija: "Limuzina",
  lokacija: "Novi Sad",
  opis: "BMW E60 525d sa M57 motorom. Uredan, servisiran, spreman za trampu.",
  modifikacije: ["Stage 1 remap", "Zeder skinut", "DPF izbačen", "M-paket"],
}

// Feed automobila za trampu
export const carFeed: Car[] = [
  {
    id: "audi-a6",
    naziv: "Audi A6 Avant 3.0 TDI",
    marka: "Audi",
    model: "A6 Avant",
    slika: "/cars/audi-a6-avant.png",
    cena: 9500,
    godiste: 2012,
    kilometraza: 210000,
    gorivo: "Dizel",
    snaga: 245,
    karoserija: "Karavan",
    lokacija: "Beograd",
  },
  {
    id: "mercedes-glc",
    naziv: "Mercedes GLC 220d 4MATIC",
    marka: "Mercedes",
    model: "GLC 220d",
    slika: "/cars/mercedes-glc.png",
    cena: 21000,
    godiste: 2017,
    kilometraza: 145000,
    gorivo: "Dizel",
    snaga: 170,
    karoserija: "SUV",
    lokacija: "Beograd",
  },
  {
    id: "vw-passat",
    naziv: "VW Passat B8 2.0 TDI",
    marka: "Volkswagen",
    model: "Passat B8",
    slika: "/cars/vw-passat.png",
    cena: 8200,
    godiste: 2016,
    kilometraza: 232000,
    gorivo: "Dizel",
    snaga: 150,
    karoserija: "Limuzina",
    lokacija: "Novi Sad",
  },
  {
    id: "bmw-x5",
    naziv: "BMW X5 3.0d xDrive",
    marka: "BMW",
    model: "X5 E70",
    slika: "/cars/bmw-x5.png",
    cena: 12500,
    godiste: 2011,
    kilometraza: 255000,
    gorivo: "Dizel",
    snaga: 245,
    karoserija: "SUV",
    lokacija: "Subotica",
  },
  {
    id: "skoda-superb",
    naziv: "Škoda Superb 2.0 TDI",
    marka: "Škoda",
    model: "Superb III",
    slika: "/cars/skoda-superb.png",
    cena: 7400,
    godiste: 2015,
    kilometraza: 289000,
    gorivo: "Dizel",
    snaga: 150,
    karoserija: "Limuzina",
    lokacija: "Niš",
  },
  {
    id: "golf-gtd",
    naziv: "VW Golf 7 GTD",
    marka: "Volkswagen",
    model: "Golf 7 GTD",
    slika: "/cars/golf-gtd.png",
    cena: 8900,
    godiste: 2014,
    kilometraza: 198000,
    gorivo: "Dizel",
    snaga: 184,
    karoserija: "Hečbek",
    lokacija: "Novi Sad",
  },
]

export function formatEuro(iznos: number): string {
  return new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(iznos)
}

export function getCarById(id: string): Car | undefined {
  if (id === myCar.id) return myCar
  return carFeed.find((c) => c.id === id)
}
