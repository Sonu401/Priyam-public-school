"use client"

import { useRef } from "react"

const testimonials = [
  { name: "Emily", text: "The courses and teachers exceeded my expectations." },
  { name: "Noah", text: "A supportive environment with great resources." },
  { name: "Ava", text: "I learned practical skills for my career." },
]

export function Testimonials() {
  const ref = useRef<HTMLDivElement>(null)
  return (
    <section className="py-16 bg-secondary" aria-labelledby="testimonials-heading">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex items-end justify-between gap-4">
          <h2 id="testimonials-heading" className="text-3xl md:text-4xl font-semibold">
            What Students Say
          </h2>
          <div className="hidden md:flex gap-2">
            <button
              className="rounded-md border px-3 py-1.5"
              onClick={() => ref.current?.scrollBy({ left: -320, behavior: "smooth" })}
            >
              ◀
            </button>
            <button
              className="rounded-md border px-3 py-1.5"
              onClick={() => ref.current?.scrollBy({ left: 320, behavior: "smooth" })}
            >
              ▶
            </button>
          </div>
        </div>
        <div ref={ref} className="mt-6 flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2">
          {testimonials.map((t, i) => (
            <figure key={i} className="min-w-[280px] md:min-w-[360px] snap-start rounded-lg border bg-card p-5">
              <blockquote className="text-pretty">“{t.text}”</blockquote>
              <figcaption className="mt-3 font-semibold text-primary">— {t.name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
