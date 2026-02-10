import React from "react"
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'

import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { ThemeCustomizer } from '@/components/theme-customizer'

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
})
const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
})

export const metadata: Metadata = {
  title: 'Glass UI - Shadcn Component Archive',
  description:
    'A curated archive and interactive playground for Shadcn UI components, built with an iOS-inspired glass aesthetic.',
}

export const viewport: Viewport = {
  themeColor: '#f5f6f8',
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased min-h-screen bg-background">
        <ThemeProvider>
          <ThemeCustomizer>
            {children}
          </ThemeCustomizer>
        </ThemeProvider>
      </body>
    </html>
  )
}
