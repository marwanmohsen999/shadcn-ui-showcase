import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export function HeroSection() {
  return (
    <section className="relative flex flex-col items-center px-6 pt-24 pb-20 text-center">
      <Badge
        variant="secondary"
        className="mb-6 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium text-muted-foreground shadow-none"
      >
        Built with Shadcn UI + Radix
      </Badge>

      <h1 className="max-w-3xl text-balance text-5xl font-bold tracking-tight text-foreground md:text-6xl lg:text-7xl">
        Beautifully crafted components
      </h1>

      <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
        An open archive of accessible, composable UI components built on Radix
        primitives and styled with Tailwind CSS. Copy, paste, and customize.
      </p>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <Button asChild size="lg" className="rounded-xl px-8 text-sm">
          <Link href="/docs/components/button">Browse Components</Link>
        </Button>
        <Button
          asChild
          variant="outline"
          size="lg"
          className="rounded-xl px-8 text-sm bg-transparent"
        >
          <Link href="/docs/components/button">Documentation</Link>
        </Button>
      </div>
    </section>
  )
}
