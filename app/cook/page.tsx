"use client"
import useSWR from "swr"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

type FoodItem = {
  id: string
  name: string
  price: number
  category: string
  imageUrl?: string
  description?: string
}

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export default function CookDashboard() {
  const { data, mutate } = useSWR<{ items: FoodItem[] }>("/api/my/foods", fetcher)
  const [form, setForm] = useState<Partial<FoodItem>>({ category: "Cakes" })

  async function addItem() {
    const res = await fetch("/api/foods", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
    if (res.ok) {
      setForm({ category: "Cakes" })
      mutate()
    } else {
      const { error } = await res.json().catch(() => ({ error: "Failed" }))
      alert(error)
    }
  }

  async function remove(id: string) {
    const res = await fetch(`/api/my/foods?id=${encodeURIComponent(id)}`, { method: "DELETE" })
    if (res.ok) mutate()
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="mb-4 text-2xl font-semibold">Your Catalogue</h1>

      <Card className="mb-6 rounded-2xl">
        <CardHeader>
          <CardTitle>Add food item</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-2">
          <Input
            placeholder="Name e.g., Chocolate Truffle Cake"
            value={form.name || ""}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <Input
            type="number"
            placeholder="Price"
            value={(form.price as number | undefined) ?? ""}
            onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
          />
          <Input
            placeholder="Category e.g., Cakes, Curries"
            value={form.category || ""}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          />
          <Input
            placeholder="Image URL (optional)"
            value={form.imageUrl || ""}
            onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
          />
          <div className="md:col-span-2">
            <Textarea
              placeholder="Description (ingredients, portion size)"
              value={form.description || ""}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>
          <div className="md:col-span-2">
            <Button onClick={addItem} className="rounded-full">
              Add Item
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
        {data?.items?.map((item) => (
          <Card key={item.id} className="overflow-hidden rounded-2xl">
            <img
              src={item.imageUrl || "/placeholder.svg?height=200&width=320&query=homemade%20food"}
              alt={item.name}
              className="h-40 w-full object-cover"
            />
            <CardContent className="p-4">
              <h3 className="line-clamp-1 text-lg font-semibold">{item.name}</h3>
              <p className="line-clamp-2 text-sm text-muted-foreground">{item.description}</p>
              <div className="mt-3 flex items-center justify-between">
                <span className="font-medium">₹ {item.price}</span>
                <Button variant="destructive" className="rounded-full" onClick={() => remove(item.id)}>
                  Remove
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
