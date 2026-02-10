import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

export default function DocsPage() {
  return (
    <article className="max-w-3xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight text-foreground">
          Introduction
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          Glass UI is an open collection of accessible, composable UI
          components. Each component is built on Radix primitives, styled with
          Tailwind CSS, and presented with an iOS-inspired glass aesthetic.
        </p>
      </div>

      <Separator className="my-8" />

      <section className="mb-8">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">
          Philosophy
        </h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          This project is not a component library you install via npm. It is an
          archive of copy-pasteable components that live in your project. You own
          the code, you customize it, and you ship it. No abstractions to fight,
          no version conflicts, no lock-in.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">
          How to Use
        </h2>
        <ol className="mt-3 flex flex-col gap-3 text-muted-foreground">
          <li className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-foreground/[0.06] text-xs font-semibold text-foreground">
              1
            </span>
            <span className="leading-relaxed">
              Browse the component documentation in the sidebar.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-foreground/[0.06] text-xs font-semibold text-foreground">
              2
            </span>
            <span className="leading-relaxed">
              Try different variants and states in the interactive playground.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-foreground/[0.06] text-xs font-semibold text-foreground">
              3
            </span>
            <span className="leading-relaxed">
              Copy the source code directly into your project.
            </span>
          </li>
        </ol>
      </section>

      <div className="mt-12">
        <Button asChild className="rounded-xl">
          <Link href="/docs/components/button">
            Start with Button
          </Link>
        </Button>
      </div>
    </article>
  )
}
