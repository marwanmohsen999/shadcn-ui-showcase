import { Separator } from "@/components/ui/separator"

export function SiteFooter() {
  return (
    <footer className="mx-auto max-w-6xl px-6 pb-12">
      <Separator className="mb-8" />
      <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
        <p className="text-sm text-muted-foreground">
          Built with Shadcn UI, Radix Primitives, and Tailwind CSS.
        </p>
        <p className="text-sm text-muted-foreground">
          Glass UI Component Archive
        </p>
      </div>
    </footer>
  )
}
