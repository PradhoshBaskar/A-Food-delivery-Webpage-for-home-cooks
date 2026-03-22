import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import { requireSession } from "@/lib/session"

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const q = searchParams.get("q") || undefined
  const items = await db.allFoods(q || undefined)
  return NextResponse.json({ items })
}

export async function POST(req: Request) {
  try {
    const s = requireSession(["cook", "admin"])
    const payload = await req.json()
    const { name, price, category, imageUrl, description } = payload || {}
    if (!name || !price || !category) return NextResponse.json({ error: "Missing fields" }, { status: 400 })
    const item = await db.addFood({ name, price: Number(price), category, imageUrl, description, cookId: s.userId })
    return NextResponse.json({ item })
  } catch (e: any) {
    const msg = e?.message === "Unauthorized" ? "Unauthorized" : e?.message
    return NextResponse.json({ error: msg || "Failed" }, { status: e?.message === "Unauthorized" ? 401 : 400 })
  }
}
