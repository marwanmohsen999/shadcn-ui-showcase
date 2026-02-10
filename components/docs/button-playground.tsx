"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"

type ButtonVariant =
  | "default"
  | "destructive"
  | "outline"
  | "secondary"
  | "ghost"
  | "link"
type ButtonSize = "default" | "sm" | "lg" | "icon"

export function ButtonPlayground() {
  const [variant, setVariant] = useState<ButtonVariant>("default")
  const [size, setSize] = useState<ButtonSize>("default")
  const [disabled, setDisabled] = useState(false)
  const [buttonText, setButtonText] = useState("Click me")

  const codeOutput = `<Button${variant !== "default" ? ` variant="${variant}"` : ""}${size !== "default" ? ` size="${size}"` : ""}${disabled ? " disabled" : ""}>
  ${size === "icon" ? "+" : buttonText}
</Button>`

  return (
    <div className="glass rounded-2xl overflow-hidden">
      <div className="p-6">
        <h3 className="text-lg font-semibold text-foreground">
          Interactive Playground
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Customize the button and see the result in real-time.
        </p>
      </div>

      <Separator />

      <div className="flex flex-col lg:flex-row">
        {/* Controls Panel */}
        <div className="flex-1 border-b border-border p-6 lg:border-b-0 lg:border-r">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <Label htmlFor="variant-select" className="text-sm font-medium text-foreground">
                Variant
              </Label>
              <Select
                value={variant}
                onValueChange={(v) => setVariant(v as ButtonVariant)}
              >
                <SelectTrigger id="variant-select" className="rounded-xl bg-card">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  <SelectItem value="default">Default</SelectItem>
                  <SelectItem value="destructive">Destructive</SelectItem>
                  <SelectItem value="outline">Outline</SelectItem>
                  <SelectItem value="secondary">Secondary</SelectItem>
                  <SelectItem value="ghost">Ghost</SelectItem>
                  <SelectItem value="link">Link</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="size-select" className="text-sm font-medium text-foreground">
                Size
              </Label>
              <Select
                value={size}
                onValueChange={(v) => setSize(v as ButtonSize)}
              >
                <SelectTrigger id="size-select" className="rounded-xl bg-card">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  <SelectItem value="default">Default</SelectItem>
                  <SelectItem value="sm">Small</SelectItem>
                  <SelectItem value="lg">Large</SelectItem>
                  <SelectItem value="icon">Icon</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="button-text" className="text-sm font-medium text-foreground">
                Label
              </Label>
              <input
                id="button-text"
                type="text"
                value={buttonText}
                onChange={(e) => setButtonText(e.target.value)}
                className="flex h-10 w-full rounded-xl border border-input bg-card px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="disabled-switch" className="text-sm font-medium text-foreground">
                Disabled
              </Label>
              <Switch
                id="disabled-switch"
                checked={disabled}
                onCheckedChange={setDisabled}
              />
            </div>
          </div>
        </div>

        {/* Preview Panel */}
        <div className="flex flex-1 flex-col">
          <div className="flex flex-1 items-center justify-center p-12">
            <Button variant={variant} size={size} disabled={disabled}>
              {size === "icon" ? (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M8 3v10M3 8h10" />
                </svg>
              ) : (
                buttonText
              )}
            </Button>
          </div>

          <Separator />

          <div className="p-4">
            <pre className="overflow-x-auto rounded-xl bg-foreground/[0.03] p-4 text-xs leading-relaxed">
              <code className="font-mono text-foreground/80">{codeOutput}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  )
}
