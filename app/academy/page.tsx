"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

// ✅ Import Navbar and Footer
import { SiteNavbar } from "@/components/site-navbar";
import { SiteFooter } from "@/components/site-footer";

export default function AcademyPage() {
  return (
    <>
      {/* Navbar */}
      <SiteNavbar />

      <main>
        {/* ===== HERO / INTRO SECTION ===== */}
        <section className="relative py-20 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50" id="academy">
          <div className="mx-auto max-w-7xl px-4 md:px-8 grid md:grid-cols-2 gap-12 items-center">
            {/* Left: Image */}
            <div className="relative w-full h-[380px] md:h-[440px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/pps gate.jpeg"
                alt="Students learning at Priyam Public School"
                fill
                className="object-cover object-center hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            </div>

            {/* Right: Text */}
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
                Welcome to Priyam Public School Academy
              </h1>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                At <span className="font-semibold text-purple-700">Priyam Public School</span>,
                our Academy focuses on nurturing intellectual curiosity, creativity, and holistic growth.
                We provide a balanced education that blends academics, technology, and values.
              </p>

              <ul className="space-y-3 text-gray-700 mb-8">
                <li>🌱 <strong>Interactive Learning:</strong> Concept-based and student-centered teaching.</li>
                <li>💻 <strong>Modern Facilities:</strong> Smart classrooms and advanced computer & science labs.</li>
                <li>🎨 <strong>Co-Curricular Focus:</strong> Sports, music, and arts for complete development.</li>
                <li>🚀 <strong>Skill Development:</strong> Encouraging teamwork, leadership, and innovation.</li>
              </ul>

              <div className="flex gap-4">
                <Link
                  href="/admission"
                  className="inline-flex items-center px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-pink-500 text-white font-semibold shadow-lg hover:scale-105 hover:shadow-xl transition-all"
                >
                  Apply for Admission
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center px-6 py-3 rounded-xl border-2 border-purple-600 text-purple-700 font-semibold hover:bg-purple-50 transition-all"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>

          {/* Decorative Blurs */}
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
            <div className="absolute top-10 right-10 w-72 h-72 bg-purple-300 rounded-full blur-3xl opacity-30 animate-pulse"></div>
            <div className="absolute bottom-10 left-10 w-72 h-72 bg-pink-300 rounded-full blur-3xl opacity-30 animate-pulse"></div>
          </div>
        </section>

        {/* ===== CURRICULUM SECTION ===== */}
        <section className="py-20 bg-gradient-to-r from-cyan-50 via-blue-50 to-purple-50 border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Our Curriculum
            </h2>
            <p className="max-w-3xl mx-auto text-gray-600 mb-12">
              The Priyam Public School curriculum combines traditional academic excellence with 21st-century learning skills.
            </p>

            <div className="grid md:grid-cols-3 gap-10">
              <div className="bg-gradient-to-br from-indigo-100 to-purple-100 p-6 rounded-2xl shadow-lg hover:shadow-xl transition">
                <h3 className="text-xl font-semibold text-indigo-700 mb-3">Primary Wing</h3>
                <p className="text-gray-700">
                  Focused on foundational literacy, numeracy, and joyful learning from Nursery to Class 5.
                </p>
              </div>
              <div className="bg-gradient-to-br from-pink-100 to-yellow-100 p-6 rounded-2xl shadow-lg hover:shadow-xl transition">
                <h3 className="text-xl font-semibold text-pink-700 mb-3">Middle Wing</h3>
                <p className="text-gray-700">
                  Encourages analytical thinking, curiosity, and balanced academics from Class 6 to 8.
                </p>
              </div>
              <div className="bg-gradient-to-br from-green-100 to-teal-100 p-6 rounded-2xl shadow-lg hover:shadow-xl transition">
                <h3 className="text-xl font-semibold text-green-700 mb-3">class 9 to 10</h3>
                <p className="text-gray-700">
                  Prepares students for board exams and future careers with personalized mentorship.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ===== FEE STRUCTURE SECTION ===== */}
        <section className="py-20 bg-gradient-to-br from-yellow-50 via-orange-50 to-pink-50">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-10">
              Fee Structure
            </h2>

            <div className="overflow-x-auto shadow-xl rounded-2xl border border-yellow-200">
              <table className="min-w-full text-left text-gray-800 bg-white rounded-2xl">
                <thead className="bg-gradient-to-r from-yellow-400 to-pink-400 text-white">
                  <tr>
                    <th className="py-4 px-6 font-semibold">Class</th>
                    <th className="py-4 px-6 font-semibold">Tuition Fee (Annual)</th>
                    <th className="py-4 px-6 font-semibold">Activity Fee</th>
                    <th className="py-4 px-6 font-semibold">Total</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="hover:bg-yellow-50">
                    <td className="py-3 px-6 font-medium">Nursery - UKG</td>
                    <td className="py-3 px-6">₹18,000</td>
                    <td className="py-3 px-6">₹2,000</td>
                    <td className="py-3 px-6 font-semibold text-yellow-700">₹20,000</td>
                  </tr>
                  <tr className="hover:bg-yellow-50">
                    <td className="py-3 px-6 font-medium">Class 1 - 5</td>
                    <td className="py-3 px-6">₹6,000</td>
                    <td className="py-3 px-6">₹1,000</td>
                    <td className="py-3 px-6 font-semibold text-yellow-700">₹7,000</td>
                  </tr>
                  <tr className="hover:bg-yellow-50">
                    <td className="py-3 px-6 font-medium">Class 6 - 8</td>
                    <td className="py-3 px-6">₹7,000</td>
                    <td className="py-3 px-6">₹1,000</td>
                    <td className="py-3 px-6 font-semibold text-yellow-700">₹8,000</td>
                  </tr>
                  <tr className="hover:bg-yellow-50">
                    <td className="py-3 px-6 font-medium">Class 9 - 10</td>
                    <td className="py-3 px-6">₹8,000</td>
                    <td className="py-3 px-6">₹1,000</td>
                    <td className="py-3 px-6 font-semibold text-yellow-700">₹9,000</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-center text-gray-600 mt-6">
              *Fees are subject to annual revision based on school policy.
            </p>
          </div>
        </section>

        {/* ===== SCHOOL TIME TABLE SECTION ===== */}
        <section className="py-20 bg-gradient-to-br from-blue-50 via-indigo-50 to-cyan-50">
          <div className="max-w-6xl mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-10">
              School Time Table
            </h2>

            <div className="overflow-x-auto rounded-2xl shadow-xl border border-blue-200">
              <table className="min-w-full bg-white text-gray-800 rounded-2xl">
                <thead className="bg-gradient-to-r from-indigo-400 to-blue-400 text-white">
                  <tr>
                    <th className="py-4 px-6 font-semibold">Period</th>
                    <th className="py-4 px-6 font-semibold">Time</th>
                    <th className="py-4 px-6 font-semibold">Activity</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="hover:bg-blue-50">
                    <td className="py-3 px-6">1st</td>
                    <td className="py-3 px-6">8:00 AM - 8:45 AM</td>
                    <td className="py-3 px-6">Morning Assembly & English</td>
                  </tr>
                  <tr className="hover:bg-blue-50">
                    <td className="py-3 px-6">2nd</td>
                    <td className="py-3 px-6">8:50 AM - 9:35 AM</td>
                    <td className="py-3 px-6">Mathematics</td>
                  </tr>
                  <tr className="hover:bg-blue-50">
                    <td className="py-3 px-6">3rd</td>
                    <td className="py-3 px-6">9:40 AM - 10:25 AM</td>
                    <td className="py-3 px-6">Science</td>
                  </tr>
                  <tr className="hover:bg-blue-50">
                    <td className="py-3 px-6">4th</td>
                    <td className="py-3 px-6">10:30 AM - 11:15 AM</td>
                    <td className="py-3 px-6">Social Studies</td>
                  </tr>
                  <tr className="hover:bg-blue-50">
                    <td className="py-3 px-6">Break</td>
                    <td className="py-3 px-6">11:15 AM - 11:45 AM</td>
                    <td className="py-3 px-6">Recess / Lunch</td>
                  </tr>
                  <tr className="hover:bg-blue-50">
                    <td className="py-3 px-6">5th</td>
                    <td className="py-3 px-6">11:50 AM - 12:35 PM</td>
                    <td className="py-3 px-6">Computer / Art</td>
                  </tr>
                  <tr className="hover:bg-blue-50">
                    <td className="py-3 px-6">6th</td>
                    <td className="py-3 px-6">12:40 PM - 1:30 PM</td>
                    <td className="py-3 px-6">Games / Yoga / Activities</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-gray-600 mt-6">
              *The timetable is flexible and updated as per academic sessions.
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <SiteFooter />
    </>
  );
}
