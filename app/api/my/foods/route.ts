import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import { requireSession } from "@/lib/session"

export async function GET() {
  try {
    const s = requireSession(["cook", "admin"])
    const items = await db.foodsByCook(s.userId)
    return NextResponse.json({ items })
  } catch (e: any) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
}

export async function DELETE(req: Request) {
  try {
    const s = requireSession(["cook", "admin"])
    const { searchParams } = new URL(req.url)
    const id = searchParams.get("id")
    if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 })
    const ok = await db.deleteFood(id, s.userId)
    if (!ok) return NextResponse.json({ error: "Not found" }, { status: 404 })
    return NextResponse.json({ ok: true })
  } catch (e: any) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
}
