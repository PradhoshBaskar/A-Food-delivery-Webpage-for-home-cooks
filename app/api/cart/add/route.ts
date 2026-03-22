import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const foodId = String(body.foodId)
    const qty = String(body.qty ?? 1)

    const cookie = req.headers.get('cookie') || ''
    const backendUrl = process.env.BACKEND_URL || 'http://localhost:8080'
    const backendRes = await fetch(`${backendUrl}/cart/add`, {
      method: 'POST',
      headers: {
        'content-type': 'application/x-www-form-urlencoded',
        cookie,
      },
      body: new URLSearchParams({ foodId, qty }),
      redirect: 'manual',
    })

    // If backend redirected to login (unauthenticated), inform client
    if (backendRes.status === 302) {
      const location = backendRes.headers.get('location') || ''
      return NextResponse.json({ authRequired: true, redirectTo: location }, { status: 401 })
    }

    if (!backendRes.ok && backendRes.status !== 200) {
      const text = await backendRes.text()
      return NextResponse.json({ error: text }, { status: 502 })
    }

    return NextResponse.json({ ok: true })
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 })
  }
}
