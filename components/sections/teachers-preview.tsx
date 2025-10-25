"use client";

import Image from "next/image";
import Link from "next/link";

const teachers = [
  {
    name: "Mr. Naveen Kumar",
    subject: " Science & Social Science",
    image: "/teacher pic 1.jpeg",
  },
  {
    name: "Mr.Jitendra Kr Gupta",
    subject: "Science",
    image: "/teacher pic 2.jpeg",
  },
  {
    name: "Mr.Ajay Kumar",
    subject: "Maths",
    image: "/teacher pic 3.jpeg",
  },
  {
    name: "Mr.Sushil Singh",
    subject: "Maths & Social Science",
    image: "/teacher pic 6.jpeg",
  },
  // {
  //   name: "Mr. Rajesh Kumar",
  //   subject: "Social Studies",
  //   image: "/teacher pic 1.jpeg",
  // },
  // {
  //   name: "Ms. Neha Sharma",
  //   subject: "Hindi",
  //   image: "/teacher pic 2.jpeg",
  // },
];

export function TeachersPreview() {
  return (
    <section
      className="relative py-20 bg-gray-50 text-gray-800"
      aria-labelledby="teachers-heading"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        {/* 🧑‍🏫 Header Section */}
        <div className="flex items-end justify-between flex-wrap gap-4 text-center md:text-left">
          <div>
            <h2
              id="teachers-heading"
              className="text-4xl md:text-5xl font-extrabold tracking-tight text-indigo-700"
            >
              Our Expert Teachers
            </h2>
            <p className="mt-2 text-gray-600 text-lg max-w-2xl">
              Meet our dedicated educators who inspire, mentor, and nurture every child’s potential.
            </p>
          </div>
          <Link
            href="/teachers"
            className="hidden md:inline-flex rounded-full bg-indigo-600 text-white px-6 py-2.5 font-semibold shadow-md hover:bg-indigo-700 hover:scale-105 transition-all"
          >
            View All
          </Link>
        </div>

        {/* 👩‍🏫 Teacher Cards */}
        <div className="mt-12 grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {teachers.map((t) => (
            <article
              key={t.name}
              className="group bg-white rounded-2xl border border-gray-200 shadow-sm p-6 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              {/* 🖼️ Teacher Image */}
              <div className="relative w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-indigo-100 shadow-sm">
                <Image
                  src={t.image}
                  alt={`${t.name} portrait`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 25vw"
                />
              </div>

              {/* 🧾 Info */}
              <h3 className="mt-5 text-xl font-bold text-indigo-700 group-hover:text-indigo-800 transition">
                {t.name}
              </h3>
              <p className="text-gray-600 text-sm">{t.subject}</p>

              <div className="mt-4">
                <Link
                  href="/teachers"
                  className="inline-block bg-indigo-600 text-white font-semibold rounded-full px-5 py-2 shadow-md hover:bg-indigo-700 hover:scale-105 transition-all"
                >
                  View Profile →
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* 📱 Mobile Button */}
        <div className="mt-10 text-center md:hidden">
          <Link
            href="/teachers"
            className="inline-flex rounded-full bg-indigo-600 text-white px-6 py-3 font-semibold shadow-md hover:bg-indigo-700 hover:scale-105 transition-all"
          >
            View All
          </Link>
        </div>
      </div>

      {/* Subtle Background for Depth */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-indigo-100 rounded-full blur-3xl opacity-40 pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-pink-100 rounded-full blur-3xl opacity-40 pointer-events-none"></div>
    </section>
  );
}
