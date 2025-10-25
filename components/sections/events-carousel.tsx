"use client";

import Link from "next/link";
import { useRef } from "react";
import { CalendarDays, ArrowLeft, ArrowRight } from "lucide-react";

const events = [
  {
    date: "Oct 25",
    title: "Annual Science Exhibition",
    desc: "Explore innovations and creative models by our young scientists.",
  },
  {
    date: "Nov 10",
    title: "Cultural Fest 2025",
    desc: "A celebration of music, dance, drama, and artistic expression.",
  },
  {
    date: "Nov 28",
    title: "Sports Day",
    desc: "A day of healthy competition, teamwork, and sportsmanship.",
  },
  {
    date: "Dec 15",
    title: "Parents–Teachers Meet",
    desc: "Strengthening the bridge between school and home for better growth.",
  },
  {
    date: "Jan 26",
    title: "Republic Day Celebration",
    desc: "Honoring the spirit of India with pride, unity, and patriotism.",
  },
];

export function EventsCarousel() {
  const ref = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    ref.current?.scrollBy({ left: -320, behavior: "smooth" });
  };

  const scrollRight = () => {
    ref.current?.scrollBy({ left: 320, behavior: "smooth" });
  };

  return (
    <section
      className="relative py-20 bg-gray-50 text-gray-800"
      aria-labelledby="events-heading"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        {/* 🏫 Header */}
        <div className="flex items-end justify-between flex-wrap gap-4 text-center md:text-left">
          <div>
            <h2
              id="events-heading"
              className="text-4xl md:text-5xl font-extrabold text-indigo-700 flex items-center justify-center md:justify-start gap-2"
            >
              <CalendarDays className="h-8 w-8 text-indigo-600" />
              Upcoming Events
            </h2>
            <p className="mt-2 text-gray-600 text-lg max-w-2xl">
              Join our exciting school events and celebrate learning beyond classrooms.
            </p>
          </div>

          {/* 🔘 Scroll Buttons */}
          <div className="hidden md:flex gap-3">
            <button
              onClick={scrollLeft}
              className="p-3 rounded-full bg-indigo-100 hover:bg-indigo-200 text-indigo-700 transition-all shadow-sm hover:shadow-md"
              aria-label="Scroll left"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              onClick={scrollRight}
              className="p-3 rounded-full bg-indigo-100 hover:bg-indigo-200 text-indigo-700 transition-all shadow-sm hover:shadow-md"
              aria-label="Scroll right"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* 🎠 Events Carousel */}
        <div
          ref={ref}
          className="mt-10 flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 scrollbar-hide"
        >
          {events.map((e) => (
            <article
              key={e.title}
              className="min-w-[280px] md:min-w-[360px] snap-start bg-white rounded-2xl p-6 border border-gray-100 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div className="text-indigo-600 font-semibold text-lg">{e.date}</div>
              <h3 className="mt-2 text-2xl font-bold text-gray-900">{e.title}</h3>
              <p className="mt-2 text-gray-600 leading-relaxed">{e.desc}</p>
              <div className="mt-5">
                <Link
                  href="/events"
                  className="inline-block bg-indigo-600 text-white px-4 py-2 rounded-full font-semibold hover:bg-indigo-700 hover:scale-105 transition-all shadow-sm hover:shadow-md"
                >
                  Learn more →
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* 🌟 View All Events Button (Mobile) */}
        <div className="mt-10 text-center md:hidden">
          <Link
            href="/events"
            className="inline-block bg-indigo-600 text-white font-semibold px-6 py-3 rounded-full shadow-md hover:bg-indigo-700 hover:scale-105 transition-all"
          >
            View All Events
          </Link>
        </div>
      </div>

      {/* ✨ Subtle Background Circles */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-indigo-100 rounded-full blur-3xl opacity-30 pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-pink-100 rounded-full blur-3xl opacity-30 pointer-events-none"></div>
    </section>
  );
}
