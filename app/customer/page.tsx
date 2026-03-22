"use client"
import useSWR from "swr"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useCart } from "@/hooks/use-cart"

type FoodItem = {
  id: string
  name: string
  price: number
  category: string
  imageUrl?: string
  cookId: string
  description?: string
}

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export default function CustomerCatalogue() {
  const { data, mutate } = useSWR<{ items: FoodItem[] }>("/api/foods", fetcher)
  const { items: cartItems, mutate: mutateCart } = useCart()
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="mb-4 text-2xl font-semibold">Catalogue</h1>
      <div className="mb-6 flex items-center gap-2">
        <Input
          placeholder="Search items..."
          className="max-w-md"
          onChange={(e) => {
            const q = e.target.value
            mutate(fetcher(`/api/foods?q=${encodeURIComponent(q)}`), { revalidate: false })
          }}
        />
      </div>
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
              <p className="line-clamp-2 text-sm text-muted-foreground">
                {item.description || "Delicious homemade dish."}
              </p>
              <div className="mt-3 flex items-center justify-between">
                <span className="font-medium">₹ {item.price}</span>
                <Button
                  className="rounded-full"
                  variant="secondary"
                  onClick={() => {
                    try {
                      // Update local persisted cart (useCart handles localStorage sync)
                      const existing = cartItems || []
                      const found = existing.find((c: any) => c.foodId === item.id)
                      let newItems
                      if (found) {
                        newItems = existing.map((c: any) =>
                          c.foodId === item.id ? { ...c, qty: c.qty + 1 } : c
                        )
                      } else {
                        newItems = [
                          ...existing,
                          { foodId: item.id, qty: 1, food: item },
                        ]
                      }
                      // Persist to localStorage and update SWR cache via mutate
                      localStorage.setItem('cart_items', JSON.stringify(newItems))
                      mutateCart({ items: newItems }, false)
                      // Navigate to cart so user sees updated cart
                      window.location.href = '/cart'
                    } catch (err) {
                      console.error(err)
                      alert('Failed to add to cart')
                    }
                  }}
                >
                  Add to cart
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
