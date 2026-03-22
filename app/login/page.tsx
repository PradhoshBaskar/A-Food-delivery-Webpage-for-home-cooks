"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

type Role = "customer" | "cook" | "admin"

export default function LoginPage() {
  const router = useRouter()
  const [role, setRole] = useState<Role>("customer")
  const [mode, setMode] = useState<"login" | "register">("login")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

  async function submit() {
    setLoading(true)
    const res = await fetch(`/api/auth/${mode}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, role }),
    })
    setLoading(false)
    if (res.ok) {
      if (role === "cook" || role === "admin") router.push("/cook")
      else router.push("/customer")
    } else {
      const { error } = await res.json().catch(() => ({ error: "Failed" }))
      alert(error || "Something went wrong")
    }
  }

  return (
    <div className="mx-auto grid max-w-md gap-4 px-4 py-10">
      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle className="text-balance">Sign in to From MY Kitchen</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3">
          <Input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <Input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button onClick={submit} disabled={loading} className="rounded-full">
            {loading ? "Please wait..." : mode === "login" ? "Sign in" : "Create account"}
          </Button>
          <button
            className="text-xs text-muted-foreground underline"
            onClick={() => setMode(mode === "login" ? "register" : "login")}
          >
            {mode === "login" ? "New here? Create an account" : "Already have an account? Sign in"}
          </button>
        </CardContent>
      </Card>

      <div className="flex items-center justify-center gap-2">
        <Button
          variant={role === "customer" ? "default" : "outline"}
          className="rounded-full"
          onClick={() => setRole("customer")}
        >
          I’m a Customer
        </Button>
        <Button
          variant={role === "cook" ? "default" : "outline"}
          className="rounded-full"
          onClick={() => setRole("cook")}
        >
          I’m a Home Cook
        </Button>
        <Button
          variant={role === "admin" ? "default" : "outline"}
          className="rounded-full"
          onClick={() => setRole("admin")}
        >
          Admin
        </Button>
      </div>

      {role === "cook" && (
        <p className="text-center text-sm font-medium text-accent-foreground">
          {"make sure it is not your coustomer account"}
        </p>
      )}

      <p className="text-center text-xs text-muted-foreground">
        Admin works like customer as well as home cook for local testing.
      </p>
    </div>
  )
}
