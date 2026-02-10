import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { HeroSection } from "@/components/home/hero-section"
import { FeaturesSection } from "@/components/home/features-section"
import { ComponentPreviewSection } from "@/components/home/component-preview-section"

export default function HomePage() {
  return (
    <div className="relative min-h-screen">
      <div
        className="pointer-events-none fixed inset-0 -z-10"
        aria-hidden="true"
      >
        <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-accent/[0.06] blur-3xl" />
        <div className="absolute top-1/3 right-1/4 h-80 w-80 rounded-full bg-accent/[0.04] blur-3xl" />
      </div>

      <SiteHeader />

      <main>
        <HeroSection />
        <FeaturesSection />
        <ComponentPreviewSection />
      </main>

      <SiteFooter />
    </div>
  )
}
