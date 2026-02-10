"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { ThemeToggle } from "@/components/theme-toggle"
import { ThemeCustomizerTrigger } from "@/components/theme-customizer"

const navItems = [
  { label: "Home", href: "/" },
  { label: "Docs", href: "/docs/components/button" },
]

export function SiteHeader() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="glass-strong">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-foreground">
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                className="text-background"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="5" height="5" rx="1" fill="currentColor" />
                <rect x="9" y="2" width="5" height="5" rx="1" fill="currentColor" opacity="0.6" />
                <rect x="2" y="9" width="5" height="5" rx="1" fill="currentColor" opacity="0.6" />
                <rect x="9" y="9" width="5" height="5" rx="1" fill="currentColor" opacity="0.3" />
              </svg>
            </div>
            <span className="text-lg font-semibold tracking-tight text-foreground">
              Glass UI
            </span>
          </Link>

          <div className="flex items-center gap-4">
            <nav className="flex items-center gap-1" aria-label="Main navigation">
              {navItems.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith("/docs")

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-foreground/[0.06] text-foreground"
                        : "text-muted-foreground hover:text-foreground hover:bg-foreground/[0.04]"
                    )}
                  >
                    {item.label}
                  </Link>
                )
              })}
            </nav>
            <div className="flex items-center gap-1">
              <ThemeToggle />
              <ThemeCustomizerTrigger />
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
