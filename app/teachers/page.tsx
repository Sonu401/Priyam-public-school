import Image from "next/image"
import { SiteNavbar } from "@/components/site-navbar"
import { SiteFooter } from "@/components/site-footer"

export default function TeachersPage() {
  const teachers = [
    { name: "Mr. Soshil Singh", subject: "Computer Science", image: "/teacher pic 1.jpeg" },
    { name: "Mr. Nitesh Kumar", subject: "Mathematics", image: "/teacher pic 2.jpeg" },
    { name: "Ms. Khushi Verma", subject: "Science", image: "/teacher pic 3.jpeg" },
    { name: "Ms. Pooja Sharma", subject: "English", image: "/teacher pic 6.jpeg" },
    { name: "Mr. Rajesh Kumar", subject: "Social Studies", image: "/teacher pic 1.jpeg" },
    { name: "Ms. Neha Gupta", subject: "Hindi", image: "/teacher pic 2.jpeg" },
  ]

  return (
    <>
      <SiteNavbar />

      <main className="relative overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-pink-200 via-purple-200 to-blue-200 opacity-70 -z-10"></div>

        <section className="mx-auto max-w-7xl px-4 md:px-6 py-16 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 drop-shadow-sm">
            Our Inspiring Teachers
          </h1>
          <p className="mt-4 text-lg text-gray-700 max-w-2xl mx-auto">
            Meet the passionate educators shaping the future with knowledge, creativity, and care.
          </p>

          {/* Teachers Grid */}
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {teachers.map((t, i) => (
              <article
                key={i}
                className="group rounded-2xl bg-white/80 backdrop-blur-md border border-white/40 shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 p-6"
              >
                <div className="relative w-full h-64 rounded-xl overflow-hidden bg-gradient-to-tr from-indigo-100 via-pink-100 to-yellow-100 flex items-center justify-center">
                  <Image
                    src={t.image}
                    alt={`${t.name} portrait`}
                    width={400}
                    height={400}
                    quality={100}
                    className="object-contain rounded-xl transition-transform duration-300 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <h2 className="mt-5 text-xl font-semibold text-gray-900">{t.name}</h2>
                <p className="text-sm text-gray-600 mt-1">{t.subject}</p>

                {/* Decorative line */}
                <div className="mt-4 h-1 w-16 mx-auto bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 rounded-full"></div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
