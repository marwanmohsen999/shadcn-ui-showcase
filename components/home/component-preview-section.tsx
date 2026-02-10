"use client"

import React from "react"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export function ComponentPreviewSection() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-20">
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          Component Archive
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          Explore, test, and copy production-ready components.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <ComponentCard
          name="Button"
          description="Displays a button or a component that looks like a button."
          href="/docs/components/button"
          available
        >
          <div className="flex flex-wrap items-center gap-3">
            <Button size="sm">Primary</Button>
            <Button size="sm" variant="secondary">
              Secondary
            </Button>
            <Button size="sm" variant="outline">
              Outline
            </Button>
            <Button size="sm" variant="ghost">
              Ghost
            </Button>
          </div>
        </ComponentCard>

        <ComponentCard
          name="Input"
          description="Displays a form input field for collecting user text data."
          href="#"
        >
          <div className="flex items-center gap-3">
            <div className="h-9 w-full rounded-lg border border-border bg-card px-3 text-sm text-muted-foreground flex items-center">
              Type something...
            </div>
          </div>
        </ComponentCard>

        <ComponentCard
          name="Card"
          description="Displays content within a contained, elevated surface."
          href="#"
        >
          <div className="rounded-lg border border-border bg-card p-4">
            <div className="h-2 w-16 rounded-full bg-foreground/10" />
            <div className="mt-2 h-2 w-24 rounded-full bg-foreground/[0.06]" />
          </div>
        </ComponentCard>
      </div>
    </section>
  )
}

function ComponentCard({
  name,
  description,
  href,
  available = false,
  children,
}: {
  name: string
  description: string
  href: string
  available?: boolean
  children: React.ReactNode
}) {
  return (
    <Link href={href} className="group block">
      <div className="glass flex h-full flex-col rounded-2xl p-6 transition-all hover:shadow-lg">
        <div className="flex items-center gap-3">
          <h3 className="font-semibold text-foreground">{name}</h3>
          {available ? (
            <Badge
              variant="secondary"
              className="bg-accent/10 text-accent border-0 text-[10px] px-2"
            >
              Live
            </Badge>
          ) : (
            <Badge
              variant="secondary"
              className="text-[10px] px-2 border-0"
            >
              Soon
            </Badge>
          )}
        </div>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
        <div className="mt-6 flex-1 flex items-end">{children}</div>
      </div>
    </Link>
  )
}
