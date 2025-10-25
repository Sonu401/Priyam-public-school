"use client";

import { useRef } from "react";

const testimonials = [
  {
    name: "Arpita Sharma",
    text: "The teachers here truly care about every student’s growth. I gained so much confidence and knowledge!",
    role: "Class 10 – Computer Science",
  },
  {
    name: "Ankit Verma",
    text: "Amazing school! The labs, workshops, and extracurricular activities made learning fun and practical.",
    role: "Class 9 – Science Stream",
  },
  {
    name: "Anuj Mehra",
    text: "I loved the interactive teaching style. It prepared me for both exams and real-world skills.",
    role: "Class 10 – Mathematics",
  },
  {
    name: "Riya Patel",
    text: "A place full of inspiration and motivation! Every teacher is supportive and friendly.",
    role: "Class 8 – Humanities",
  },
];

export function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <section
      className="relative py-20 bg-gray-50 text-gray-800"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        {/* Header Section */}
        <div className="flex items-end justify-between gap-4 flex-wrap text-center md:text-left">
          <div>
            <h2
              id="testimonials-heading"
              className="text-4xl md:text-5xl font-extrabold text-indigo-700"
            >
              What Our Students Say 💬
            </h2>
            <p className="mt-2 text-gray-600 text-lg max-w-2xl">
              Hear from our bright learners about their journey with{" "}
              <span className="font-semibold text-indigo-700">
                Priyam Public School
              </span>
              .
            </p>
          </div>

          {/* Scroll Buttons (Desktop) */}
          <div className="hidden md:flex gap-3">
            <button
              className="rounded-full bg-indigo-100 hover:bg-indigo-200 text-indigo-700 px-4 py-2 shadow-sm hover:shadow-md transition-all"
              onClick={() => ref.current?.scrollBy({ left: -320, behavior: 'smooth' })}
            >
              ◀
            </button>
            <button
              className="rounded-full bg-indigo-100 hover:bg-indigo-200 text-indigo-700 px-4 py-2 shadow-sm hover:shadow-md transition-all"
              onClick={() => ref.current?.scrollBy({ left: 320, behavior: 'smooth' })}
            >
              ▶
            </button>
          </div>
        </div>

        {/* Testimonials Carousel */}
        <div
          ref={ref}
          className="mt-10 flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 scrollbar-hide"
        >
          {testimonials.map((t, i) => (
            <figure
              key={i}
              className="group relative min-w-[280px] md:min-w-[380px] snap-start bg-white rounded-2xl p-6 border border-gray-200 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <blockquote className="text-lg italic leading-relaxed text-gray-700">
                “{t.text}”
              </blockquote>
              <figcaption className="mt-5">
                <p className="font-bold text-indigo-700 text-lg">{t.name}</p>
                <p className="text-gray-500 text-sm">{t.role}</p>
              </figcaption>

              {/* Soft Highlight on Hover */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-indigo-50 via-white to-indigo-50 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
            </figure>
          ))}
        </div>

        {/* Mobile Scroll Buttons */}
        <div className="mt-8 flex justify-center gap-3 md:hidden">
          <button
            className="rounded-full bg-indigo-100 hover:bg-indigo-200 text-indigo-700 px-4 py-2 shadow-sm hover:shadow-md transition-all"
            onClick={() => ref.current?.scrollBy({ left: -320, behavior: 'smooth' })}
          >
            ◀
          </button>
          <button
            className="rounded-full bg-indigo-100 hover:bg-indigo-200 text-indigo-700 px-4 py-2 shadow-sm hover:shadow-md transition-all"
            onClick={() => ref.current?.scrollBy({ left: 320, behavior: 'smooth' })}
          >
            ▶
          </button>
        </div>
      </div>

      {/* Soft Background Circles */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-indigo-100 rounded-full blur-3xl opacity-30 pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-pink-100 rounded-full blur-3xl opacity-30 pointer-events-none"></div>
    </section>
  );
}
