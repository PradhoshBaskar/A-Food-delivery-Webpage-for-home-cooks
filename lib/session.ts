import { cookies } from "next/headers"
import { randomUUID } from "crypto"

type Session = { userId: string; role: "customer" | "cook" | "admin" }
const store = new Map<string, Session>()
const COOKIE = "hb_sid"

export async function getSession(): Promise<Session | null> {
  const c = await cookies()
  const sid = c.get(COOKIE)?.value
  if (!sid) return null
  return store.get(sid) || null
}

export async function requireSession(roles?: Session["role"][]): Promise<Session> {
  const s = await getSession()
  if (!s) throw new Error("Unauthorized")
  if (roles && !roles.includes(s.role)) throw new Error("Forbidden")
  return s
}

export async function createSession(userId: string, role: Session["role"]) {
  const sid = randomUUID()
  store.set(sid, { userId, role })
  // 7-day expiry
  const c = await cookies()
  c.set(COOKIE, sid, { httpOnly: true, sameSite: "lax", maxAge: 60 * 60 * 24 * 7, path: "/" })
}

export async function clearSession() {
  const c = await cookies()
  const sid = c.get(COOKIE)?.value
  if (sid) store.delete(sid)
  c.set(COOKIE, "", { maxAge: 0, path: "/" })
}
