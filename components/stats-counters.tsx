"use client"

import { useEffect, useRef, useState } from "react"

type Stat = { label: string; value: number; suffix?: string }
const stats: Stat[] = [
  { label: "Students", value: 1200 },
  { label: "Teachers", value: 85 },
  { label: "Courses", value: 140 },
  { label: "Years of Experience", value: 20 },
]

export function StatsCounters() {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisible(true)
            obs.disconnect()
          }
        })
      },
      { threshold: 0.3 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <section ref={ref} className="bg-secondary" aria-label="School statistics">
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map((s) => (
          <div key={s.label}>
            <p className="text-3xl md:text-4xl font-semibold text-primary">
              {visible ? <CountTo end={s.value} duration={1200} /> : 0}
              {s.suffix}
            </p>
            <p className="mt-1 text-sm md:text-base">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function CountTo({ end, duration = 1000 }: { end: number; duration?: number }) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    const start = performance.now()
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration)
      setVal(Math.floor(p * end))
      if (p < 1) requestAnimationFrame(tick)
    }
    const id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [end, duration])
  return <>{val}</>
}
