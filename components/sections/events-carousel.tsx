"use client"

import Link from "next/link"
import { useRef } from "react"

const events = [
  { date: "Nov 12", title: "STEM Workshop", desc: "Hands-on experiments and demos." },
  { date: "Nov 20", title: "Design Meetup", desc: "Creative tools and portfolio tips." },
  { date: "Dec 02", title: "Career Fair", desc: "Meet companies and network." },
  { date: "Dec 10", title: "Alumni Talk", desc: "Inspiring journeys beyond campus." },
]

export function EventsCarousel() {
  const ref = useRef<HTMLDivElement>(null)
  return (
    <section className="py-16" aria-labelledby="events-heading">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 id="events-heading" className="text-3xl md:text-4xl font-semibold">
              Upcoming Events
            </h2>
            <p className="mt-2 text-muted-foreground">Stay engaged with campus activities and workshops.</p>
          </div>
          <div className="hidden md:flex gap-2">
            <button
              className="rounded-md border px-3 py-1.5"
              onClick={() => {
                const el = ref.current
                if (!el) return
                el.scrollBy({ left: -320, behavior: "smooth" })
              }}
            >
              ◀
            </button>
            <button
              className="rounded-md border px-3 py-1.5"
              onClick={() => {
                const el = ref.current
                if (!el) return
                el.scrollBy({ left: 320, behavior: "smooth" })
              }}
            >
              ▶
            </button>
          </div>
        </div>
        <div ref={ref} className="mt-6 flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2">
          {events.map((e) => (
            <article
              key={e.title}
              className="min-w-[280px] md:min-w-[360px] snap-start rounded-lg border bg-card p-5 hover:shadow-md transition"
            >
              <div className="text-accent font-semibold">{e.date}</div>
              <h3 className="mt-2 text-xl font-semibold">{e.title}</h3>
              <p className="mt-1 text-muted-foreground">{e.desc}</p>
              <div className="mt-4">
                <Link href="/events" className="text-primary font-medium">
                  Learn more →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
