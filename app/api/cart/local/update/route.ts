import { NextResponse } from "next/server"
import { changeQuantityServer } from "@/lib/cart"

export async function POST(req: Request) {
  try {
    const { foodId, qty } = (await req.json()) as { foodId: string; qty: number }
    if (!foodId) return NextResponse.json({ error: "Missing foodId" }, { status: 400 })
    if (typeof qty !== 'number') return NextResponse.json({ error: "Missing qty" }, { status: 400 })
    await changeQuantityServer(foodId, qty)
    return NextResponse.json({ ok: true })
  } catch (e: any) {
    if (e.message === "Unauthorized") return NextResponse.json({ error: "unauthenticated" }, { status: 401 })
    return NextResponse.json({ error: e.message || "Failed" }, { status: 500 })
  }
}
