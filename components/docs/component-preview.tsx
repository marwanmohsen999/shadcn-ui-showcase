"use client"

import React from "react"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface ComponentPreviewProps {
  title?: string
  description?: string
  children: React.ReactNode
  code: string
}

export function ComponentPreview({
  title,
  description,
  children,
  code,
}: ComponentPreviewProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="mb-8">
      {title && (
        <h3 className="mb-1 text-lg font-semibold text-foreground">{title}</h3>
      )}
      {description && (
        <p className="mb-4 text-sm text-muted-foreground">{description}</p>
      )}

      <Tabs defaultValue="preview" className="w-full">
        <div className="flex items-center justify-between">
          <TabsList className="glass-subtle rounded-xl h-9">
            <TabsTrigger value="preview" className="rounded-lg text-xs px-4">
              Preview
            </TabsTrigger>
            <TabsTrigger value="code" className="rounded-lg text-xs px-4">
              Code
            </TabsTrigger>
          </TabsList>

          <button
            type="button"
            onClick={handleCopy}
            className={cn(
              "rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
              copied
                ? "bg-accent/10 text-accent"
                : "text-muted-foreground hover:text-foreground hover:bg-foreground/[0.04]"
            )}
          >
            {copied ? "Copied" : "Copy"}
          </button>
        </div>

        <TabsContent value="preview" className="mt-3">
          <div className="glass flex min-h-[140px] items-center justify-center rounded-2xl p-8">
            {children}
          </div>
        </TabsContent>

        <TabsContent value="code" className="mt-3">
          <div className="overflow-hidden rounded-2xl border border-border bg-foreground/[0.03]">
            <pre className="overflow-x-auto p-6 text-sm leading-relaxed">
              <code className="font-mono text-foreground/80">{code}</code>
            </pre>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
