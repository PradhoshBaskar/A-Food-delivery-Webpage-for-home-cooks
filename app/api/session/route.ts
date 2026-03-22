import { NextResponse } from "next/server"
import { getSession } from "@/lib/session"

export async function GET() {
  try {
    const s = await getSession()
    if (!s) return NextResponse.json({ error: "unauthenticated" }, { status: 401 })
    return NextResponse.json({ ok: true, userId: s.userId, role: s.role })
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || 'Failed' }, { status: 500 })
  }
}
