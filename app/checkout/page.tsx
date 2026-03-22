"use client"
import { useRouter } from "next/navigation"
import useSWR from "swr"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Skeleton } from "@/components/ui/skeleton"
import { useState } from "react"
import { useCart } from "@/hooks/use-cart"

function formatPrice(price: number) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price)
}

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export default function CheckoutPage() {
  const router = useRouter()
  const { data, isLoading } = useSWR<{ items: any[] }>('/api/cart/items', fetcher)
  const { items: localItems } = useCart()
  const [isPlacing, setIsPlacing] = useState(false)

  async function placeOrder() {
    try {
      setIsPlacing(true)
      const res = await fetch('/api/checkout/local', { method: 'POST' })
      const j = await res.json()
      if (res.ok) {
        alert(j.message || 'Order placed successfully')
        router.push('/customer')
      } else if (res.status === 401) {
        router.push('/login')
      } else {
        alert(j.error || 'Failed to place order')
      }
    } finally {
      setIsPlacing(false)
    }
  }

  // Prefer server items when available; otherwise fall back to client-side persisted items
  const effectiveItems = (data && Array.isArray(data.items) && data.items.length > 0) ? data.items : (localItems || [])
  const total = (effectiveItems || []).reduce((s: number, it: any) => s + (Number(it.food?.price || 0) * Number(it.qty || 0)), 0)

  // Show loading skeleton while server is loading and there are no local items
  if (isLoading && (!localItems || localItems.length === 0)) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-8">
        <h1 className="text-2xl font-semibold mb-4">Checkout</h1>
        <Skeleton className="h-8 w-32 mb-6" />
        <div className="grid gap-4 max-w-md">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full mt-2" />
        </div>
      </div>
    )
  }

  // If there are no items at all (server + local), go back to cart
  if (!effectiveItems || effectiveItems.length === 0) {
    router.push('/cart')
    return null
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="text-2xl font-semibold mb-4">Checkout</h1>
      <div className="mb-6 text-lg">Total: {formatPrice(total)}</div>
      <div className="grid gap-4 max-w-md">
        <Input placeholder="Delivery address" id="address" className="text-foreground" disabled={isPlacing} />
        <select id="payment" className="rounded-md border px-3 py-2 text-foreground bg-transparent" disabled={isPlacing}>
          <option value="card">Card</option>
          <option value="cod">Cash on delivery</option>
        </select>
        <Button disabled={isPlacing} onClick={placeOrder} className="mt-2">
          {isPlacing ? "Placing order..." : `Place order (${formatPrice(total)})`}
        </Button>
      </div>
    </div>
  )
}
