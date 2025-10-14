"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"

const slides = [
  {
    title: "Inspiring Education for All",
    subtitle: "Join a community of learners and mentors.",
    ctaPrimary: { href: "/admission", label: "Apply Now" },
    ctaSecondary: { href: "/courses", label: "Browse Courses" },
    bg: "/hero-slide-campus-daylight.jpg",
  },
  {
    title: "Discover Our Courses",
    subtitle: "From STEM to Arts, learn from the best.",
    ctaPrimary: { href: "/courses", label: "See Courses" },
    ctaSecondary: { href: "/about", label: "About Us" },
    bg: "/hero-slide-students-learning.jpg",
  },
  {
    title: "Events That Engage",
    subtitle: "Explore workshops, talks, and campus activities.",
    ctaPrimary: { href: "/events", label: "Upcoming Events" },
    ctaSecondary: { href: "/blog", label: "Latest News" },
    bg: "/hero-slide-event-auditorium.jpg",
  },
]

export function HeroSlider() {
  const listRef = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      const next = (index + 1) % slides.length
      setIndex(next)
      const el = listRef.current
      const slide = el?.querySelectorAll("[data-slide]")?.[next] as HTMLElement | undefined
     // slide?.scrollIntoView({ behavior: "smooth", inline: "center" })
    }, 5000)
    return () => clearInterval(id)
  }, [index])

  return (
    <section aria-label="Hero slider" className="relative">
      <div ref={listRef} className="scroll-smooth snap-x snap-mandatory overflow-x-auto flex w-full">
        {slides.map((s, i) => (
          <div key={i} data-slide className="relative min-w-[100%] snap-center" aria-roledescription="slide">
            <div
              className="h-[60vh] md:h-[80vh] bg-center bg-cover"
              style={{ backgroundImage: `url(${s.bg})` }}
              role="img"
              aria-label={`${s.title} - ${s.subtitle}`}
            />
            <div className="absolute inset-0 bg-black/40" aria-hidden="true" />
            <div className="absolute inset-0 mx-auto max-w-7xl px-4 md:px-6 flex flex-col items-start justify-center">
              <h1 className="text-balance text-3xl md:text-5xl font-semibold text-background">{s.title}</h1>
              <p className="mt-3 md:mt-4 text-background/90 max-w-xl">{s.subtitle}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={s.ctaPrimary.href}
                  className="inline-flex items-center rounded-md bg-accent text-accent-foreground px-5 py-2.5 font-medium shadow-sm hover:shadow-md transition"
                >
                  {s.ctaPrimary.label}
                </Link>
                <Link
                  href={s.ctaSecondary.href}
                  className="inline-flex items-center rounded-md bg-background text-foreground px-5 py-2.5 font-medium shadow-sm hover:shadow-md transition"
                >
                  {s.ctaSecondary.label}
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-3 mx-auto max-w-7xl px-4 md:px-6">
        <div className="inline-flex gap-2 rounded-full bg-background/80 backdrop-blur px-3 py-1">
          {slides.map((_, i) => (
            <button
              key={i}
              className={`h-2 w-2 rounded-full ${i === index ? "bg-primary" : "bg-muted"}`}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
