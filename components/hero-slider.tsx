"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"

const slides = [
  {
    title: "Inspiring Education for All",
    subtitle: "Join a community of learners and mentors.",
    ctaPrimary: { href: "/admission", label: "Apply Now" },
    ctaSecondary: { href: "/courses", label: "Browse Courses" },
    bg: "/students.jpeg",
  },
  {
    title: "Empowering the Future",
    subtitle: "Quality education that transforms lives.",
    ctaPrimary: { href: "/admission", label: "Get Started" },
    ctaSecondary: { href: "/courses", label: "Explore Courses" },
    bg: "/student2.jpeg",
  },
  {
    title: "Nurturing Curiosity and Innovation",
    subtitle: "Discover your potential with expert guidance.",
    ctaPrimary: { href: "/admission", label: "Join Us" },
    ctaSecondary: { href: "/courses", label: "View Programs" },
    bg: "/student4.jpeg",
  },
  {
    title: "Learn. Grow. Succeed.",
    subtitle: "Education for excellence and empowerment.",
    ctaPrimary: { href: "/admission", label: "Enroll Today" },
    ctaSecondary: { href: "/courses", label: "Browse Now" },
    bg: "/student5.jpeg",
  },
]

export function HeroSlider() {
  const listRef = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)

  // Auto-slide logic
  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(id)
  }, [])

  // Scroll to current slide when index changes (without page scroll)
  useEffect(() => {
    const el = listRef.current
    if (!el) return
    const slide = el.querySelectorAll("[data-slide]")[index] as HTMLElement
    if (slide) {
      const offsetLeft = slide.offsetLeft
      el.scrollTo({
        left: offsetLeft,
        behavior: "smooth",
      })
    }
  }, [index])

  return (
    <section aria-label="Hero slider" className="relative overflow-hidden">
      {/* Slides container */}
      <div
        ref={listRef}
        className="flex w-full overflow-x-auto snap-x snap-mandatory scroll-smooth"
      >
        {slides.map((s, i) => (
          <div
            key={i}
            data-slide
            className="relative min-w-full snap-center flex-shrink-0"
            aria-roledescription="slide"
          >
            {/* Background image */}
            <div
              className="h-[60vh] md:h-[80vh] bg-center bg-cover"
              style={{ backgroundImage: `url(${s.bg})` }}
            />

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/50" />

            {/* Slide content */}
            <div className="absolute inset-0 flex flex-col items-start justify-center px-4 md:px-10 max-w-7xl mx-auto">
              <h1 className="text-3xl md:text-5xl font-semibold text-white drop-shadow-md">
                {s.title}
              </h1>
              <p className="mt-3 md:mt-4 text-white/90 max-w-xl">{s.subtitle}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={s.ctaPrimary.href}
                  className="inline-flex items-center rounded-md bg-primary text-primary-foreground px-5 py-2.5 font-medium shadow-sm hover:shadow-md transition"
                >
                  {s.ctaPrimary.label}
                </Link>
                <Link
                  href={s.ctaSecondary.href}
                  className="inline-flex items-center rounded-md bg-white text-black px-5 py-2.5 font-medium shadow-sm hover:shadow-md transition"
                >
                  {s.ctaSecondary.label}
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Dots navigation */}
      <div className="absolute inset-x-0 bottom-4 mx-auto flex justify-center">
        <div className="inline-flex gap-2 rounded-full bg-white/70 backdrop-blur px-3 py-1">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2.5 w-2.5 rounded-full transition ${
                i === index ? "bg-primary scale-110" : "bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}