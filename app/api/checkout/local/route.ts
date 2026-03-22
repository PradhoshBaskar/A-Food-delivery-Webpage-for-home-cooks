import { NextResponse } from "next/server"
import { clearCartServer } from "@/lib/cart"

export async function POST(req: Request) {
  try {
    // Simple demo: clear cart and return success
    await clearCartServer()
    return NextResponse.json({ ok: true, message: "Order placed successfully" })
  } catch (e: any) {
    if (e.message === "Unauthorized") return NextResponse.json({ error: "unauthenticated" }, { status: 401 })
    return NextResponse.json({ error: e.message || "Failed" }, { status: 500 })
  }
}
