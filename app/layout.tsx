import type { ReactNode } from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

import { ThemeProvider } from "@/components/theme-provider"
import { SiteHeader } from "@/components/site-header"
import { Suspense } from "react"

export const metadata: Metadata = {
  title: "From MY Kitchen",
  description: "Discover trusted home bakers & home cooks near you",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        {/* First mount the App Router by letting children render, then add providers */}
        <ThemeProvider
          attribute="class"
          enableSystem
          defaultTheme="light"
          disableTransitionOnChange
          storageKey="fm_kitchen_theme"
          themes={["light", "dark"]}
        >
          {/* App shell UI elements */}
          <div className="relative flex min-h-screen flex-col">
            <Suspense fallback={<div className="h-16 w-full" />}>
              <SiteHeader />
            </Suspense>
            <main className="min-h-[calc(100dvh-64px)]">
              {children}
            </main>
          </div>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
