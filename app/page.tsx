"use client"
import Link from "next/link"
import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const categories = [
  { name: "Cakes", img: "/home-baked-cake.jpg" },
  { name: "Pancakes", img: "/fluffy-pancakes.jpg" },
  { name: "Muffins", img: "/chocolate-muffin.png" },
  { name: "Indian Curries", img: "/indian-curry-bowl.jpg" },
  { name: "Sweets", img: "/indian-sweets-laddu-jalebi.jpg" },
  { name: "Breads", img: "/homemade-bread.png" },
]

const samples: Record<string, { name: string; price: number; img: string; desc?: string }[]> = {
  Cakes: [
    { name: "Chocolate Truffle Cake", price: 799, img: "/home-baked-cake.jpg" },
    { name: "Red Velvet Jar Cake (2)", price: 249, img: "/jar-cake.jpg" },
    { name: "Vanilla Buttercream Cupcakes (6)", price: 299, img: "/chocolate-muffin.png" },
  ],
  Pancakes: [
    { name: "Fluffy Pancakes (6)", price: 199, img: "/fluffy-pancakes.jpg" },
    { name: "Banana Cinnamon Pancakes", price: 229, img: "/banana-pancakes.jpg" },
    { name: "Blueberry Drizzle Pancakes", price: 249, img: "/blueberry-pancakes.png" },
  ],
  Muffins: [
    { name: "Blueberry Muffins (6)", price: 299, img: "/chocolate-muffin.png" },
    { name: "Chocolate Chip Muffins (6)", price: 289, img: "/chocolate-muffins.jpg" },
    { name: "Banana Walnut Muffins (6)", price: 309, img: "/banana-muffins.jpg" },
  ],
  "Indian Curries": [
    { name: "Masala Paneer Curry", price: 249, img: "/indian-curry-bowl.jpg" },
    { name: "Butter Chicken (Boneless)", price: 349, img: "/butter-chicken.png" },
    { name: "Veg Kadai", price: 229, img: "/veg-kadai.jpg" },
  ],
  Sweets: [
    { name: "Laddu Box (10)", price: 199, img: "/indian-sweets-laddu-jalebi.jpg" },
    { name: "Jalebi (250g)", price: 159, img: "/indian-sweets-laddu-jalebi.jpg" },
    { name: "Kheer (500ml)", price: 149, img: "/creamy-kheer.png" },
  ],
  Breads: [
    { name: "Sourdough Loaf", price: 199, img: "/homemade-bread.png" },
    { name: "Butter Garlic Naan (6)", price: 149, img: "/garlic-naan.png" },
    { name: "Whole Wheat Bread", price: 119, img: "/whole-wheat-bread.png" },
  ],
}

export default function Home() {
  const [selected, setSelected] = useState<string | null>(null)
  return (
    <div className="mx-auto max-w-6xl px-4">
      {/* Hero */}
      <section className="grid gap-8 py-10 md:grid-cols-[1.2fr,1fr] md:py-14">
        <div className="flex flex-col justify-center gap-4">
          <h1 className="text-pretty text-4xl font-bold tracking-normal leading-10 mx-0 px-0 rounded-none md:text-4xl">
            {"Discover trusted home bakers and home cooks around your area. Fresh, local, and made with care."}
          </h1>
          <p className="text-muted-foreground">
            {"Order homemade cakes, pancakes, muffins & Indian curries near you"}
          </p>
          <div className="flex items-center gap-2">
            <Input placeholder="Search cakes, curries, sweets..." className="max-w-md" />
            <Link href="/customer">
              <Button className="rounded-full">Search</Button>
            </Link>
          </div>
          <div className="flex gap-3 pt-2">
            <Link href="/customer">
              <Button variant="secondary" className="rounded-full">
                Browse Catalogue
              </Button>
            </Link>
            <Link href="/cook">
              <Button variant="outline" className="rounded-full bg-transparent">
                Become a Home Cook
              </Button>
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <img
            src="/home-baked-cake.jpg"
            alt="Home baked cake"
            className="h-36 w-full rounded-xl object-cover md:h-48"
          />
          <img src="/fluffy-pancakes.jpg" alt="Pancakes" className="h-36 w-full rounded-xl object-cover md:h-48" />
          <img
            src="/indian-curry-bowl.jpg"
            alt="Indian curry"
            className="h-36 w-full rounded-xl object-cover md:h-48"
          />
          <img
            src="/indian-sweets-laddu-jalebi.jpg"
            alt="Indian sweets"
            className="h-36 w-full rounded-xl object-cover md:h-48"
          />
        </div>
      </section>

      {/* Categories */}
      <section className="py-6">
        <h2 className="mb-4 text-2xl font-semibold">Popular categories</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
          {categories.map((c) => (
            <button
              key={c.name}
              className="group flex items-center gap-3 rounded-xl border p-4 transition-colors hover:bg-accent/20 flex-row"
              onClick={() => setSelected(c.name)}
            >
              <img src={c.img || "/placeholder.svg"} alt={c.name} className="h-20 w-20 rounded-md object-cover" />
              <span className="text-sm font-medium">{c.name}</span>
            </button>
          ))}
        </div>

        {selected && (
          <div className="mt-6">
            <div className="mb-4 rounded-xl border bg-accent/20 p-4">
              <p className="text-pretty font-medium">
                Discover trusted home bakers and home cooks around your area. Fresh, local, and made with care.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
              {samples[selected].map((s) => (
                <Card key={s.name} className="overflow-hidden rounded-2xl transition-shadow hover:shadow-md">
                  <img src={s.img || "/placeholder.svg"} alt={s.name} className="h-40 w-full object-cover" />
                  <CardContent className="p-4">
                    <h3 className="line-clamp-1 text-lg font-semibold">{s.name}</h3>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="font-medium">₹ {s.price}</span>
                      <Link href="/customer">
                        <Button size="sm" className="rounded-full">
                          View
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  )
}
