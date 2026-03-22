"use client"
import { cn } from "@/lib/utils"

export function BrandLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 72" role="img" aria-label="From MY Kitchen" className={cn("block", className)}>
      <defs>
        <linearGradient id="fm-accent" x1="0" x2="1">
          <stop offset="0%" stopColor="currentColor" />
          <stop offset="100%" stopColor="currentColor" />
        </linearGradient>
      </defs>
      {/* Icon: chef hat + heart-spoon */}
      <g transform="translate(6,8)">
        <path
          fill="currentColor"
          d="M32 10c0-5.523-4.477-10-10-10-3.29 0-6.208 1.59-8 4C12.208 1.59 9.29 0 6 0 2.686 0 0 2.686 0 6c0 3.31 2.686 6 6 6h20c3.314 0 6-2.69 6-6z"
        />
        <rect x="4" y="14" width="24" height="12" rx="6" fill="currentColor" />
        <path d="M16 26v18" stroke="white" strokeWidth="4" strokeLinecap="round" />
        <path d="M24 26v18" stroke="white" strokeWidth="4" strokeLinecap="round" />
        <path d="M40 26c6 0 10 4 10 9.5S46 46 40 50c-6-4-10-8.5-10-14S34 26 40 26z" fill="currentColor" />
        <path d="M40 31c2 0 3 1.6 3 3.2 0 3-2.4 5.8-3 6.6-.6-.8-3-3.6-3-6.6 0-1.6 1-3.2 3-3.2z" fill="white" />
      </g>
      {/* Wordmark */}
      <text x="82" y="30" fontFamily="ui-sans-serif, system-ui" fontWeight="800" fontSize="24" fill="currentColor">
        From <tspan fontWeight="900">MY</tspan> Kitchen
      </text>
    </svg>
  )
}
