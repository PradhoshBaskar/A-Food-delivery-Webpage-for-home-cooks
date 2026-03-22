import { db } from "./db"
import { getSession } from "./session"

type CartItem = { foodId: string; qty: number }

const store = new Map<string, Map<string, number>>()

export async function addToCartServer(foodId: string, qty = 1) {
  const s = await getSession()
  if (!s) throw new Error("Unauthorized")
  const sid = s.userId
  let m = store.get(sid)
  if (!m) {
    m = new Map()
    store.set(sid, m)
  }
  
  // Load food details
  const all = await db.allFoods()
  const food = all.find(f => f.id === foodId)
  if (!food) throw new Error("Food not found")
  
  const cur = m.get(foodId) || 0
  m.set(foodId, qty) // Set exact quantity instead of adding
  return true
}

export async function changeQuantityServer(foodId: string, qty: number) {
  const s = await getSession()
  if (!s) throw new Error("Unauthorized")
  const sid = s.userId
  const m = store.get(sid)
  if (!m) throw new Error("Not found")
  if (qty <= 0) {
    m.delete(foodId)
  } else {
    m.set(foodId, qty)
  }
  return true
}

export async function removeFromCartServer(foodId: string) {
  const s = await getSession()
  if (!s) throw new Error("Unauthorized")
  const sid = s.userId
  const m = store.get(sid)
  if (!m) return true
  m.delete(foodId)
  return true
}

export async function getCartServer() {
  const s = await getSession()
  if (!s) throw new Error("Unauthorized")
  const sid = s.userId
  const m = store.get(sid) || new Map()
  const items: Array<CartItem & { food?: any }> = []
  const all = await db.allFoods()
  for (const [foodId, qty] of m.entries()) {
    const food = all.find((f) => f.id === foodId)
    items.push({ foodId, qty, food })
  }
  return items
}

export async function clearCartServer() {
  const s = await getSession()
  if (!s) throw new Error("Unauthorized")
  const sid = s.userId
  store.delete(sid)
}
