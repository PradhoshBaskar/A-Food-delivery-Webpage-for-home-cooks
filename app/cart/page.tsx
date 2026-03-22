"use client"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { Card } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { useCart } from "@/hooks/use-cart"

function formatPrice(price: number) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price)
}

async function updateQtyLocal(foodId: string, qty: number, mutateCart: any) {
  const saved = localStorage.getItem('cart_items')
  const items = saved ? JSON.parse(saved) : []
  const newItems = items
    .map((it: any) => (it.foodId === foodId ? { ...it, qty } : it))
    .filter((it: any) => it.qty > 0)
  localStorage.setItem('cart_items', JSON.stringify(newItems))
  mutateCart({ items: newItems }, false)
}

async function removeItemLocal(foodId: string, mutateCart: any) {
  const saved = localStorage.getItem('cart_items')
  const items = saved ? JSON.parse(saved) : []
  const newItems = items.filter((it: any) => it.foodId !== foodId)
  localStorage.setItem('cart_items', JSON.stringify(newItems))
  mutateCart({ items: newItems }, false)
}

export default function CartPage() {
  const router = useRouter()
  const { items, mutate: mutateCart, isLoading } = useCart()

  if (isLoading && (!items || items.length === 0)) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-8">
        <h1 className="text-2xl font-semibold mb-4">Your Cart</h1>
        <div className="grid gap-4">
          <Skeleton className="h-8 w-32" />
          {[1, 2, 3].map((i) => (
            <Card key={i} className="overflow-hidden">
              <div className="flex gap-4 p-4">
                <Skeleton className="h-24 w-24 shrink-0 rounded-lg" />
                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <Skeleton className="h-6 w-32 mb-2" />
                      <Skeleton className="h-4 w-24" />
                    </div>
                    <div className="flex items-center gap-3">
                      <Skeleton className="h-8 w-24" />
                    </div>
                  </div>
                  <div className="mt-auto pt-4 text-right">
                    <Skeleton className="h-6 w-24 ml-auto" />
                  </div>
                </div>
              </div>
            </Card>
          ))}
          <div className="flex justify-end">
            <Skeleton className="h-10 w-32" />
          </div>
        </div>
      </div>
    )
  }

  if (!items || items.length === 0) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-8">
        <h1 className="text-2xl font-semibold mb-4">Your Cart</h1>
        <div className="text-muted-foreground">Your cart is empty</div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="text-2xl font-semibold mb-4">Your Cart</h1>
      {items.length > 0 ? (
        <div className="grid gap-4">
          <div className="mb-4 text-lg">
            Total: {formatPrice(items.reduce((s, it) => s + ((it.food?.price || 0) * it.qty), 0))}
          </div>
          {items.map((it: any) => (
            <Card key={it.foodId} className="overflow-hidden">
              <div className="flex gap-4 p-4">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg">
                  <img
                    src={it.food?.imageUrl || "/placeholder.svg?height=200&width=200&query=homemade%20food"}
                    alt={it.food?.name || "Food item"}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="font-medium">{it.food?.name || "Unknown"}</div>
                      <div className="mt-1 text-sm text-muted-foreground">
                        {formatPrice(it.food?.price ?? 0)} each
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        className="inline-flex h-8 w-8 items-center justify-center rounded border hover:bg-muted"
                        onClick={async () => {
                          const newQty = Math.max(0, it.qty - 1)
                          await updateQtyLocal(it.foodId, newQty, mutateCart)
                        }}
                      >
                        -
                      </button>
                      <div className="min-w-[2rem] text-center">{it.qty}</div>
                      <button
                        className="inline-flex h-8 w-8 items-center justify-center rounded border hover:bg-muted"
                        onClick={async () => {
                          const newQty = it.qty + 1
                          await updateQtyLocal(it.foodId, newQty, mutateCart)
                        }}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="mt-auto pt-4 text-right font-medium">
                    {formatPrice((it.food?.price ?? 0) * it.qty)}
                  </div>
                </div>
              </div>
            </Card>
          ))}
          <div className="flex justify-end">
            <Button onClick={() => { router.push('/checkout') }} className="px-8">
              Proceed to Checkout
            </Button>
          </div>
        </div>
      ) : (
        <div>No items in cart. Browse the catalogue to add items.</div>
      )}
    </div>
  )
}
