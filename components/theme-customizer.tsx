"use client"

import { useSidebar } from "@/components/ui/sidebar"

import * as React from "react"
import { Paintbrush, RotateCcw } from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"

// Dedicated context so the trigger works regardless of nesting
const ThemeCustomizerContext = React.createContext<{
  toggle: () => void
} | null>(null)

function useThemeCustomizer() {
  const ctx = React.useContext(ThemeCustomizerContext)
  if (!ctx) throw new Error("useThemeCustomizer must be used within ThemeCustomizer")
  return ctx
}

// --- Color Control Config ---

interface ColorControl {
  name: string
  variable: string
  defaultLight: string
  defaultDark: string
  description: string
}

const colorControls: ColorControl[] = [
  {
    name: "Background",
    variable: "--background",
    defaultLight: "hsl(220, 20%, 97%)",
    defaultDark: "hsl(220, 15%, 8%)",
    description: "Main background color",
  },
  {
    name: "Foreground",
    variable: "--foreground",
    defaultLight: "hsl(220, 20%, 10%)",
    defaultDark: "hsl(220, 13%, 92%)",
    description: "Main text color",
  },
  {
    name: "Primary",
    variable: "--primary",
    defaultLight: "hsl(220, 20%, 10%)",
    defaultDark: "hsl(220, 13%, 92%)",
    description: "Primary brand color",
  },
  {
    name: "Primary Foreground",
    variable: "--primary-foreground",
    defaultLight: "hsl(220, 20%, 98%)",
    defaultDark: "hsl(220, 15%, 8%)",
    description: "Text on primary color",
  },
  {
    name: "Accent",
    variable: "--accent",
    defaultLight: "hsl(214, 100%, 50%)",
    defaultDark: "hsl(214, 100%, 60%)",
    description: "Accent / highlight color",
  },
  {
    name: "Accent Foreground",
    variable: "--accent-foreground",
    defaultLight: "hsl(0, 0%, 100%)",
    defaultDark: "hsl(220, 15%, 8%)",
    description: "Text on accent color",
  },
  {
    name: "Muted",
    variable: "--muted",
    defaultLight: "hsl(220, 14%, 94%)",
    defaultDark: "hsl(220, 12%, 20%)",
    description: "Muted background",
  },
  {
    name: "Muted Foreground",
    variable: "--muted-foreground",
    defaultLight: "hsl(220, 10%, 46%)",
    defaultDark: "hsl(220, 10%, 65%)",
    description: "Muted text color",
  },
  {
    name: "Border",
    variable: "--border",
    defaultLight: "hsl(220, 14%, 88%)",
    defaultDark: "hsl(220, 12%, 18%)",
    description: "Border color",
  },
  {
    name: "Ring",
    variable: "--ring",
    defaultLight: "hsl(214, 100%, 50%)",
    defaultDark: "hsl(214, 100%, 60%)",
    description: "Focus ring color",
  },
]

// --- Color Helpers ---

function hslToHex(hsl: string): string {
  const match = hsl.match(/hsl\((\d+),\s*(\d+)%,\s*(\d+)%\)/)
  if (!match) return "#000000"

  const h = parseInt(match[1])
  const s = parseInt(match[2]) / 100
  const l = parseInt(match[3]) / 100

  const c = (1 - Math.abs(2 * l - 1)) * s
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1))
  const m = l - c / 2

  let r = 0
  let g = 0
  let b = 0

  if (h < 60) {
    r = c; g = x; b = 0
  } else if (h < 120) {
    r = x; g = c; b = 0
  } else if (h < 180) {
    r = 0; g = c; b = x
  } else if (h < 240) {
    r = 0; g = x; b = c
  } else if (h < 300) {
    r = x; g = 0; b = c
  } else {
    r = c; g = 0; b = x
  }

  const toHex = (n: number) => {
    const hex = Math.round((n + m) * 255).toString(16)
    return hex.length === 1 ? "0" + hex : hex
  }

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`
}

function hexToHsl(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  if (!result) return "hsl(0, 0%, 0%)"

  const r = parseInt(result[1], 16) / 255
  const g = parseInt(result[2], 16) / 255
  const b = parseInt(result[3], 16) / 255

  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  let h = 0
  let s = 0
  const l = (max + min) / 2

  if (max !== min) {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    switch (max) {
      case r:
        h = ((g - b) / d + (g < b ? 6 : 0)) / 6
        break
      case g:
        h = ((b - r) / d + 2) / 6
        break
      case b:
        h = ((r - g) / d + 4) / 6
        break
    }
  }

  return `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`
}

// --- Sidebar Content ---

function ThemeCustomizerContent() {
  const [isDark, setIsDark] = React.useState(false)
  const [isMounted, setIsMounted] = React.useState(false)
  const [colorValues, setColorValues] = React.useState<Record<string, string>>(
    {}
  )

  React.useEffect(() => {
    setIsMounted(true)
    const checkTheme = () => {
      setIsDark(document.documentElement.classList.contains("dark"))
    }
    checkTheme()

    const observer = new MutationObserver(checkTheme)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    })
    return () => observer.disconnect()
  }, [])

  React.useEffect(() => {
    if (!isMounted) return

    const root = document.documentElement
    const newValues: Record<string, string> = {}

    colorControls.forEach((control) => {
      const value = getComputedStyle(root)
        .getPropertyValue(control.variable)
        .trim()

      if (value) {
        newValues[control.variable] = hslToHex(`hsl(${value})`)
      } else {
        newValues[control.variable] = hslToHex(
          isDark ? control.defaultDark : control.defaultLight
        )
      }
    })
    setColorValues(newValues)
  }, [isMounted, isDark])

  const updateCSSVariable = (variable: string, value: string) => {
    if (typeof window === "undefined") return
    const root = document.documentElement
    const hslString = hexToHsl(value)
    const hslValues = hslString.match(/\d+,?\s*\d+%,?\s*\d+%/)?.[0] || ""
    const cleanValues = hslValues.replace(/%/g, "%").replace(/,/g, "")
    root.style.setProperty(variable, cleanValues)
    setColorValues((prev) => ({ ...prev, [variable]: value }))
  }

  const resetColors = () => {
    if (typeof window === "undefined") return
    const root = document.documentElement
    const newValues: Record<string, string> = {}
    colorControls.forEach((control) => {
      root.style.removeProperty(control.variable)
      newValues[control.variable] = hslToHex(
        isDark ? control.defaultDark : control.defaultLight
      )
    })
    setColorValues(newValues)
  }

  const getCurrentColor = (control: ColorControl): string => {
    return colorValues[control.variable] || "#000000"
  }

  if (!isMounted) return null

  return (
    <>
      <SidebarHeader className="px-4 pt-4 pb-2">
        <div className="flex items-center gap-2">
          <Paintbrush className="h-4 w-4 text-accent" />
          <span className="text-sm font-semibold tracking-tight text-foreground">
            Customize Theme
          </span>
        </div>
        <p className="text-xs text-muted-foreground">
          Editing {isDark ? "dark" : "light"} mode colors.
        </p>
      </SidebarHeader>

      <Separator className="mx-4 w-auto" />

      <SidebarContent className="px-0">
        <SidebarGroup>
          <SidebarGroupLabel>Colors</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {colorControls.map((control) => (
                <SidebarMenuItem key={control.variable}>
                  <div className="flex flex-col gap-1.5 px-2 py-2">
                    <Label
                      htmlFor={control.variable}
                      className="text-xs font-medium text-sidebar-foreground"
                    >
                      {control.name}
                    </Label>
                    <p className="text-[11px] leading-tight text-muted-foreground">
                      {control.description}
                    </p>
                    <div className="flex items-center gap-2">
                      <label
                        className="relative flex h-8 w-10 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-md border border-sidebar-border"
                        style={{
                          backgroundColor: getCurrentColor(control),
                        }}
                      >
                        <input
                          id={control.variable}
                          type="color"
                          value={getCurrentColor(control)}
                          onChange={(e) =>
                            updateCSSVariable(control.variable, e.target.value)
                          }
                          className="absolute inset-0 cursor-pointer opacity-0"
                        />
                      </label>
                      <Input
                        type="text"
                        value={getCurrentColor(control)}
                        onChange={(e) => {
                          if (/^#[0-9A-F]{6}$/i.test(e.target.value)) {
                            updateCSSVariable(
                              control.variable,
                              e.target.value
                            )
                          }
                        }}
                        placeholder="#000000"
                        className="h-8 flex-1 font-mono text-xs"
                      />
                    </div>
                  </div>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <Separator className="mx-4 w-auto" />

      <SidebarFooter className="p-4">
        <Button
          variant="outline"
          size="sm"
          onClick={resetColors}
          className="w-full bg-transparent"
        >
          <RotateCcw className="mr-2 h-3.5 w-3.5" />
          Reset to Default
        </Button>
      </SidebarFooter>
    </>
  )
}

// --- Exported Component ---

export function ThemeCustomizer({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false)

  const toggle = React.useCallback(() => setOpen((prev) => !prev), [])

  const ctxValue = React.useMemo(() => ({ toggle }), [toggle])

  return (
    <ThemeCustomizerContext.Provider value={ctxValue}>
      <SidebarProvider
        open={open}
        onOpenChange={setOpen}
        style={
          {
            "--sidebar-width": "18rem",
            "--sidebar-width-icon": "0rem",
          } as React.CSSProperties
        }
      >
        {children}
        <Sidebar side="right" variant="sidebar" collapsible="offcanvas">
          <ThemeCustomizerContent />
        </Sidebar>
      </SidebarProvider>
    </ThemeCustomizerContext.Provider>
  )
}

export function ThemeCustomizerTrigger() {
  const { toggle } = useThemeCustomizer()

  return (
    <Button
      variant="ghost"
      size="icon"
      className="h-9 w-9"
      aria-label="Customize theme"
      onClick={toggle}
    >
      <Paintbrush className="h-4 w-4" />
    </Button>
  )
}
