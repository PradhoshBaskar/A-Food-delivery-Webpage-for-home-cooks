"use client"
import { useTheme } from "next-themes"
import { Switch } from "@/components/ui/switch"
import { useEffect, useState } from "react"

export function ModeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  if (!mounted) return <div className="h-6 w-10 rounded-full bg-muted" aria-hidden />
  return (
    <div className="flex items-center gap-2">
      <span className="sr-only">Toggle dark mode</span>
      <Switch
        checked={resolvedTheme === "dark"}
        onCheckedChange={(v) => setTheme(v ? "dark" : "light")}
        aria-label="Toggle dark mode"
      />
    </div>
  )
}
