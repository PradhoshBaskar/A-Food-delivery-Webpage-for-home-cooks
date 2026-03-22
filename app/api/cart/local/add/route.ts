import { NextResponse } from "next/server"
import { addToCartServer } from "@/lib/cart"
import { db } from "@/lib/db"
import type { FoodItem } from "@/lib/types"

export async function POST(req: Request) {
  try {
    const { foodId, qty } = (await req.json()) as { foodId: string; qty?: number }
    if (!foodId) return NextResponse.json({ error: "Missing foodId" }, { status: 400 })
    
    // Load food details to ensure we have them
    const all = await db.allFoods()
    const food = all.find(f => f.id === foodId)
    if (!food) return NextResponse.json({ error: "Food not found" }, { status: 404 })
    
    await addToCartServer(foodId, qty ?? 1)
    return NextResponse.json({ ok: true })
  } catch (e: any) {
    if (e.message === "Unauthorized") return NextResponse.json({ error: "unauthenticated" }, { status: 401 })
    return NextResponse.json({ error: e.message || "Failed" }, { status: 500 })
  }
}
