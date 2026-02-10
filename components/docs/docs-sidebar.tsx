"use client"

import React from "react"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { BookOpen, Component, Layers } from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"

interface NavItem {
  title: string
  href: string
  available: boolean
  icon?: React.ReactNode
}

interface NavGroup {
  title: string
  icon: React.ReactNode
  items: NavItem[]
}

const sidebarNav: NavGroup[] = [
  {
    title: "Getting Started",
    icon: <BookOpen className="h-4 w-4" />,
    items: [
      { title: "Introduction", href: "/docs", available: true },
    ],
  },
  {
    title: "Components",
    icon: <Component className="h-4 w-4" />,
    items: [
      { title: "Button", href: "/docs/components/button", available: true },
      { title: "Input", href: "#", available: false },
      { title: "Card", href: "#", available: false },
      { title: "Dialog", href: "#", available: false },
      { title: "Dropdown Menu", href: "#", available: false },
      { title: "Tabs", href: "#", available: false },
      { title: "Toast", href: "#", available: false },
      { title: "Tooltip", href: "#", available: false },
    ],
  },
]

export function DocsSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar collapsible="icon" className="border-r-0">
      <SidebarHeader className="p-4">
        <Link
          href="/docs"
          className="flex items-center gap-2 group-data-[collapsible=icon]:justify-center"
        >
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
            <Layers className="h-4 w-4" />
          </div>
          <span className="text-sm font-semibold tracking-tight text-foreground group-data-[collapsible=icon]:hidden">
            Documentation
          </span>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        {sidebarNav.map((group) => (
          <SidebarGroup key={group.title}>
            <SidebarGroupLabel>
              {group.icon}
              <span className="ml-1">{group.title}</span>
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => {
                  const isActive = pathname === item.href
                  return (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        asChild
                        isActive={isActive}
                        tooltip={item.title}
                        disabled={!item.available}
                        className={
                          !item.available
                            ? "pointer-events-none opacity-40"
                            : ""
                        }
                      >
                        <Link
                          href={item.available ? item.href : "#"}
                          aria-disabled={!item.available}
                        >
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                      {!item.available && (
                        <SidebarMenuBadge className="text-[10px] text-muted-foreground">
                          Soon
                        </SidebarMenuBadge>
                      )}
                    </SidebarMenuItem>
                  )
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarRail />
    </Sidebar>
  )
}
