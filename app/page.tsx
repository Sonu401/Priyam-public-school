import { SiteNavbar } from "@/components/site-navbar"
import { HeroSlider } from "@/components/hero-slider"
import { AboutSection } from "@/components/sections/about-section"
import { StatsCounters } from "@/components/stats-counters"
import { EventsCarousel } from "@/components/sections/events-carousel"
import { CoursesPreview } from "@/components/sections/courses-preview"
import { TeachersPreview } from "@/components/sections/teachers-preview"
import { BlogPreview } from "@/components/sections/blog-preview"
import { Testimonials } from "@/components/sections/testimonials"
import { CtaBanner } from "@/components/sections/cta-banner"
import { SiteFooter } from "@/components/site-footer"

export default function HomePage() {
  return (
    <main>
      <SiteNavbar />
      <HeroSlider />
      <AboutSection />
      <StatsCounters />
      <EventsCarousel />
      <CoursesPreview />
      <TeachersPreview />
      <BlogPreview />
      <Testimonials />
      <CtaBanner />
      <SiteFooter />
    </main>
  )
}
