import { NextResponse } from "next/server"
import { removeFromCartServer } from "@/lib/cart"

export async function POST(req: Request) {
  try {
    const { foodId } = (await req.json()) as { foodId: string }
    if (!foodId) return NextResponse.json({ error: "Missing foodId" }, { status: 400 })
    await removeFromCartServer(foodId)
    return NextResponse.json({ ok: true })
  } catch (e: any) {
    if (e.message === "Unauthorized") return NextResponse.json({ error: "unauthenticated" }, { status: 401 })
    return NextResponse.json({ error: e.message || "Failed" }, { status: 500 })
  }
}
