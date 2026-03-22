import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import { createSession } from "@/lib/session"
import type { Role } from "@/lib/types"

export async function POST(req: Request) {
  const { email, password, role } = (await req.json()) as { email: string; password: string; role: Role }
  if (!email || !password || !role) return NextResponse.json({ error: "Missing fields" }, { status: 400 })
  const user = await db.findUserByEmail(email)
  if (!user || user.password !== password || user.role !== role) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
  }
  await createSession(user.id, user.role)
  return NextResponse.json({ ok: true })
}
