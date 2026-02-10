import React from "react"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { SiteHeader } from "@/components/site-header"
import { DocsSidebar } from "@/components/docs/docs-sidebar"

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider>
      <DocsSidebar />

      <SidebarInset className="bg-background">
        {/* Ambient accent glow */}
        <div
          className="pointer-events-none fixed inset-0 -z-10"
          aria-hidden="true"
        >
          <div className="absolute top-0 left-1/3 h-72 w-72 rounded-full bg-accent/[0.05] blur-3xl" />
        </div>

        <SiteHeader />

        {/* Breadcrumb bar with sidebar trigger */}
        <div className="flex items-center gap-2 border-b px-6 py-2">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <span className="text-sm text-muted-foreground">Documentation</span>
        </div>

        <main className="mx-auto w-full max-w-4xl px-6 py-8">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
