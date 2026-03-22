"use client"
import Link from "next/link"
import { ModeToggle } from "./theme-toggle"
import { Button } from "@/components/ui/button"
import { BrandLogo } from "@/components/brand-logo"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { useCart } from "@/hooks/use-cart"
import { ShoppingCart } from "lucide-react"

export function SiteHeader() {
  const { totalItems, isLoading } = useCart()
  
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-3">
          <BrandLogo className="h-10 w-auto text-primary" />
          <span className="sr-only">From MY Kitchen</span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          <Link href="/customer" className="text-sm hover:opacity-80">
            Catalogue
          </Link>
          <Link href="/cook" className="text-sm hover:opacity-80">
            For Home Cooks
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          <Link href="/cart" className="relative">
            <ShoppingCart className="h-6 w-6" />
            {isLoading ? (
              <Skeleton className="absolute -right-2 -top-2 h-5 w-5 rounded-full" />
            ) : totalItems > 0 ? (
              <Badge 
                variant="secondary" 
                className="absolute -right-2 -top-2 h-5 min-w-[1.25rem] rounded-full p-0 text-center text-xs"
              >
                {totalItems}
              </Badge>
            ) : null}
          </Link>
          <ModeToggle />
          <Link href="/login">
            <Button variant="default" className="rounded-full">
              Sign in
            </Button>
          </Link>
        </div>
      </div>
    </header>
  )
}
