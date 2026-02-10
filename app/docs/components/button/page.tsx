import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ComponentPreview } from "@/components/docs/component-preview"
import { ButtonPlayground } from "@/components/docs/button-playground"
import { PropsTable } from "@/components/docs/props-table"

export default function ButtonDocsPage() {
  return (
    <article className="max-w-3xl pb-16">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3">
          <h1 className="text-4xl font-bold tracking-tight text-foreground">
            Button
          </h1>
          <Badge
            variant="secondary"
            className="bg-accent/10 text-accent border-0 text-xs"
          >
            Component
          </Badge>
        </div>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          Displays a button or a component that looks like a button. Built on
          Radix UI Slot primitive for composition.
        </p>
      </div>

      <Separator className="my-8" />

      {/* Installation */}
      <section className="mb-12">
        <h2 className="mb-4 text-2xl font-semibold tracking-tight text-foreground">
          Installation
        </h2>
        <div className="overflow-hidden rounded-2xl border border-border bg-foreground/[0.03]">
          <pre className="overflow-x-auto p-6 text-sm leading-relaxed">
            <code className="font-mono text-foreground/80">
              npx shadcn@latest add button
            </code>
          </pre>
        </div>
      </section>

      {/* Usage */}
      <section className="mb-12">
        <h2 className="mb-4 text-2xl font-semibold tracking-tight text-foreground">
          Usage
        </h2>
        <div className="overflow-hidden rounded-2xl border border-border bg-foreground/[0.03]">
          <pre className="overflow-x-auto p-6 text-sm leading-relaxed">
            <code className="font-mono text-foreground/80">{`import { Button } from "@/components/ui/button"

export default function Example() {
  return <Button>Click me</Button>
}`}</code>
          </pre>
        </div>
      </section>

      {/* Examples */}
      <section className="mb-12">
        <h2 className="mb-6 text-2xl font-semibold tracking-tight text-foreground">
          Examples
        </h2>

        <ComponentPreview
          title="Default"
          description="The primary button style for main actions."
          code={'<Button>Button</Button>'}
        >
          <Button>Button</Button>
        </ComponentPreview>

        <ComponentPreview
          title="Secondary"
          description="A muted alternative for secondary actions."
          code={'<Button variant="secondary">Secondary</Button>'}
        >
          <Button variant="secondary">Secondary</Button>
        </ComponentPreview>

        <ComponentPreview
          title="Destructive"
          description="For actions that are destructive or irreversible."
          code={'<Button variant="destructive">Delete</Button>'}
        >
          <Button variant="destructive">Delete</Button>
        </ComponentPreview>

        <ComponentPreview
          title="Outline"
          description="A bordered variant with transparent background."
          code={'<Button variant="outline">Outline</Button>'}
        >
          <Button variant="outline">Outline</Button>
        </ComponentPreview>

        <ComponentPreview
          title="Ghost"
          description="Minimal style with no background until hovered."
          code={'<Button variant="ghost">Ghost</Button>'}
        >
          <Button variant="ghost">Ghost</Button>
        </ComponentPreview>

        <ComponentPreview
          title="Link"
          description="Renders as a text link with underline on hover."
          code={'<Button variant="link">Link</Button>'}
        >
          <Button variant="link">Link</Button>
        </ComponentPreview>

        <ComponentPreview
          title="Icon"
          description="A square button for icon-only actions."
          code={`<Button variant="outline" size="icon">
  <ChevronRight className="h-4 w-4" />
</Button>`}
        >
          <Button variant="outline" size="icon">
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 3l5 5-5 5" />
            </svg>
            <span className="sr-only">Next</span>
          </Button>
        </ComponentPreview>

        <ComponentPreview
          title="Sizes"
          description="Buttons come in small, default, and large sizes."
          code={`<Button size="sm">Small</Button>
<Button size="default">Default</Button>
<Button size="lg">Large</Button>`}
        >
          <div className="flex flex-wrap items-center gap-4">
            <Button size="sm">Small</Button>
            <Button size="default">Default</Button>
            <Button size="lg">Large</Button>
          </div>
        </ComponentPreview>

        <ComponentPreview
          title="Disabled"
          description="Disabled buttons are non-interactive with reduced opacity."
          code={'<Button disabled>Disabled</Button>'}
        >
          <Button disabled>Disabled</Button>
        </ComponentPreview>
      </section>

      {/* Playground */}
      <section className="mb-12">
        <h2 className="mb-6 text-2xl font-semibold tracking-tight text-foreground">
          Playground
        </h2>
        <ButtonPlayground />
      </section>

      {/* API Reference */}
      <section className="mb-12">
        <h2 className="mb-6 text-2xl font-semibold tracking-tight text-foreground">
          API Reference
        </h2>
        <PropsTable
          props={[
            {
              name: "variant",
              type: '"default" | "destructive" | "outline" | "secondary" | "ghost" | "link"',
              defaultValue: '"default"',
              description: "The visual style of the button.",
            },
            {
              name: "size",
              type: '"default" | "sm" | "lg" | "icon"',
              defaultValue: '"default"',
              description: "The size of the button.",
            },
            {
              name: "asChild",
              type: "boolean",
              defaultValue: "false",
              description:
                "When true, the button renders its child as the root element using Radix Slot.",
            },
            {
              name: "disabled",
              type: "boolean",
              defaultValue: "false",
              description:
                "When true, prevents interaction and applies reduced opacity.",
            },
          ]}
        />
      </section>

      {/* Accessibility */}
      <section>
        <h2 className="mb-4 text-2xl font-semibold tracking-tight text-foreground">
          Accessibility
        </h2>
        <ul className="flex flex-col gap-3 text-muted-foreground">
          <li className="flex gap-3">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            <span className="leading-relaxed">
              Uses native <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">{"<button>"}</code> element by default for proper semantics.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            <span className="leading-relaxed">
              Supports keyboard activation with <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">Enter</code> and <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">Space</code> keys.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            <span className="leading-relaxed">
              Focus ring is visible on keyboard navigation via{" "}
              <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">focus-visible</code>.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            <span className="leading-relaxed">
              The <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">asChild</code> prop allows rendering as a link while keeping button semantics where appropriate.
            </span>
          </li>
        </ul>
      </section>
    </article>
  )
}
