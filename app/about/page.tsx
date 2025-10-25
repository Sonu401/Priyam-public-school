"use client"

import { motion } from "framer-motion"
import { SiteNavbar } from "@/components/site-navbar"
import { SiteFooter } from "@/components/site-footer"

export default function AboutPage() {
  return (
    <>
      <SiteNavbar />
      <main className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-blue-100 text-gray-800">
        {/* Hero Section */}
        <section className="relative py-20 text-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/30 via-pink-400/20 to-yellow-400/30 blur-3xl opacity-50" />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 max-w-3xl mx-auto px-6"
          >
            <h1 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 drop-shadow-sm">
              About Priyam Public School
            </h1>
            <p className="mt-4 text-lg text-gray-600">
              Inspiring young minds through innovation, inclusion, and integrity.
            </p>
          </motion.div>
        </section>

        {/* Mission, Vision, Values */}
        <section className="max-w-7xl mx-auto px-6 py-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center text-gray-800"
          >
            Our Mission, Vision & Values
          </motion.h2>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {[
              {
                title: "Mission",
                desc: "To provide transformative education that fosters academic excellence, creativity, and social responsibility.",
                color: "from-blue-500 to-indigo-500",
              },
              {
                title: "Vision",
                desc: "To be a beacon of modern education that shapes future leaders with wisdom and compassion.",
                color: "from-pink-500 to-rose-500",
              },
              {
                title: "Values",
                desc: "Integrity, Empathy, Innovation, Excellence, and Lifelong Learning.",
                color: "from-yellow-400 to-orange-500",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                className={`p-6 rounded-2xl shadow-md bg-gradient-to-br ${item.color} text-white`}
              >
                <h3 className="text-2xl font-semibold mb-3">{item.title}</h3>
                <p className="text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* History Timeline */}
        <section className="bg-white/80 backdrop-blur py-16">
          <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-center text-gray-800">
              Our Journey Through the Years
            </h2>
            <ol className="mt-10 relative border-l-4 border-blue-400 pl-8 space-y-8">
              {[
                { year: "2015", text: "Founded with a vision to provide holistic education." },
                { year: "2017", text: "Expanded with a state-of-the-art campus and modern facilities." },
                { year: "2020", text: "Introduced digital learning programs for global access." },
                { year: "2023", text: "Recognized as one of the region’s top emerging schools." },
              ].map((event, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.2, duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  <div className="absolute -left-3 top-1.5 w-6 h-6 rounded-full bg-blue-500 border-4 border-white" />
                  <time className="font-semibold text-blue-600">{event.year}</time>
                  <p className="text-gray-600 mt-1">{event.text}</p>
                </motion.li>
              ))}
            </ol>
          </div>
        </section>

        {/* Leadership Message */}
        <section className="py-20 bg-gradient-to-r from-purple-600 via-blue-500 to-indigo-600 text-white text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto px-6"
          >
            <h2 className="text-3xl font-bold mb-4">Leadership Message</h2>
            <p className="text-lg italic leading-relaxed">
              “At Priyam Public School, we believe education is not just about learning — it’s about shaping
              confident, compassionate, and capable individuals ready to change the world.”
            </p>
            <p className="mt-4 font-medium text-yellow-200">— Principal, Priyam Public School</p>
          </motion.div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
