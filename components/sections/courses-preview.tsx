"use client";

import Image from "next/image";
import Link from "next/link";

const courses = [
  {
    title: "Computer Science",
    duration: "10 months",
    teacher: "Mr. Soshil Singh",
    image: "/computer.jpeg",
  },
  {
    title: "Mathematics",
    duration: "10 months",
    teacher: "Mr. Nguyen",
    image: "/maths.jpeg",
  },
  {
    title: "Science",
    duration: "10 months",
    teacher: "Mr. Kumar",
    image: "/science.jpeg",
  },
  {
    title: "Social Studies",
    duration: "10 months",
    teacher: "Mr. Patel",
    image: "/social studies.jpeg",
  },
];

export function CoursesPreview() {
  return (
    <section
      className="relative py-20 bg-gray-50 text-gray-800"
      aria-labelledby="courses-heading"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        {/* Header */}
        <div className="flex items-end justify-between flex-wrap gap-4 text-center md:text-left">
          <div>
            <h2
              id="courses-heading"
              className="text-4xl md:text-5xl font-extrabold tracking-tight text-indigo-700"
            >
              Our Subjects
            </h2>
            <p className="mt-2 text-gray-600 text-lg max-w-2xl">
              Explore a range of subjects taught by passionate and skilled teachers,
              designed to spark curiosity and lifelong learning.
            </p>
          </div>
          <Link
            href="/courses"
            className="hidden md:inline-flex rounded-full bg-indigo-600 text-white px-6 py-2.5 font-semibold shadow-md hover:bg-indigo-700 hover:scale-105 transition-all"
          >
            View All Subjects
          </Link>
        </div>

        {/* Course Cards */}
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {courses.map((c) => (
            <article
              key={c.title}
              className="group bg-white rounded-2xl shadow-md border border-gray-100 p-6 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              {/* 🖼️ Image */}
              <div className="relative w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-indigo-100 shadow-sm">
                <Image
                  src={c.image}
                  alt={`${c.title} subject`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 25vw"
                />
              </div>

              {/* 📚 Info */}
              <h3 className="mt-5 text-2xl font-bold text-indigo-700 group-hover:text-indigo-800 transition">
                {c.title}
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                Duration: <span className="font-medium">{c.duration}</span>
              </p>
              <p className="text-sm text-gray-600">
                Teacher: <span className="font-medium">{c.teacher}</span>
              </p>

              {/* 🌟 Button */}
              <div className="mt-6">
                <Link
                  href="/courses"
                  className="inline-block bg-indigo-600 text-white font-semibold rounded-full px-5 py-2 shadow hover:bg-indigo-700 hover:scale-105 transition-all"
                >
                  Learn More →
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Mobile Button */}
        <div className="mt-10 text-center md:hidden">
          <Link
            href="/courses"
            className="inline-flex rounded-full bg-indigo-600 text-white px-6 py-3 font-semibold shadow-md hover:bg-indigo-700 hover:scale-105 transition-all"
          >
            View All Subjects
          </Link>
        </div>
      </div>

      {/* Soft Background Circles for Depth */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-indigo-100 rounded-full blur-3xl opacity-40 pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-pink-100 rounded-full blur-3xl opacity-40 pointer-events-none"></div>
    </section>
  );
}
