import { NextResponse } from "next/server"
import { getCartServer } from "@/lib/cart"

export async function GET() {
  try {
    const items = await getCartServer()
    return NextResponse.json({ items })
  } catch (e: any) {
    if (e.message === "Unauthorized") return NextResponse.json({ error: "unauthenticated" }, { status: 401 })
    return NextResponse.json({ error: e.message || "Failed" }, { status: 500 })
  }
}
