"use client";

import Image from "next/image";
import Link from "next/link";

export function AboutSection() {
  return (
    <section
      className="relative py-20 bg-gradient-to-br from-blue-50 via-white to-indigo-50 text-gray-800"
      aria-labelledby="about-heading"
    >
      {/* 🌈 Decorative Soft Shapes */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-200/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-200/30 rounded-full blur-3xl"></div>

      {/* 🏫 Main Content */}
      <div className="relative mx-auto max-w-7xl px-4 md:px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* 📸 Image Section */}
        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl group">
          <Image
            src="/principal director.jpeg"
            alt="Principal and Director of Priyam Public School"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
          <div className="absolute bottom-5 left-5">
            <p className="text-sm text-white/90 tracking-wide">Leadership of Excellence</p>
            <h3 className="text-2xl font-bold text-white">Principal & Director</h3>
          </div>
        </div>

        {/* 📘 Text Section */}
        <div className="space-y-6">
          <h2
            id="about-heading"
            className="text-4xl md:text-5xl font-extrabold leading-tight text-indigo-800"
          >
            About <span className="text-blue-600">Priyam Public School</span>
          </h2>

          <p className="text-base leading-relaxed text-gray-700">
            <strong>Priyam Public School</strong> in{" "}
            <em>Tamkuhi Raj, Kushinagar (U.P.)</em> is a center of learning
            excellence. Affiliated with the{" "}
            <span className="font-semibold text-indigo-700">
              Central Board of Secondary Education (CBSE)
            </span>
            , we provide holistic education from <strong>Nursery to Class 8</strong>.
          </p>

          <p className="text-base leading-relaxed text-gray-700">
            Guided by <strong>Principal Mrs. Aarti Singh</strong> and{" "}
            <strong>Director Mr. Sunderlal Singh Patel</strong>, our mission is to
            create confident, compassionate, and creative individuals who are ready
            to lead tomorrow.
          </p>

          <p className="text-base leading-relaxed text-gray-700">
            Students grow through{" "}
            <span className="font-medium text-blue-700">
              academics, sports, arts, cultural events, and leadership programs
            </span>
            — learning beyond textbooks while building strong character and values.
          </p>

          {/* 🎓 Buttons */}
          <div className="pt-4 flex flex-wrap gap-4">
            <Link
              href="/about"
              className="inline-flex items-center justify-center rounded-full bg-blue-600 text-white px-6 py-3 font-semibold shadow-md hover:bg-blue-700 hover:scale-105 transition-all"
            >
              Learn More 
            </Link>
            <Link
              href="/admission"
              className="inline-flex items-center justify-center rounded-full bg-white text-blue-700 border border-blue-400 px-6 py-3 font-semibold shadow-md hover:bg-blue-50 hover:scale-105 transition-all"
            >
              Apply Now 
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
