import { SiteNavbar } from "@/components/site-navbar"
import { SiteFooter } from "@/components/site-footer"
import Image from "next/image"

const events = [
  {
    title: "Science Exhibition",
    date: "Dec 10, 2025",
    description: "Showcasing innovative projects by students.",
    image: "/science exhibition.jpeg",
  },
  {
    title: "Annual Sports Day",
    date: "Dec 11, 2025",
    description: "Inter-school competitions and fun activities.",
    image: "/sports day.jpeg",
  },
  {
    title: "Art & Culture Fest",
    date: "Dec 12, 2025",
    description: "Celebrating creativity and cultural performances.",
    image: "/music.jpeg",
  },
  {
    title: "Tech Workshop",
    date: "Dec 13, 2025",
    description: "Hands-on experience with latest tech trends.",
    image: "/sports day.jpeg",
  },
  {
    title: "Community Service Day",
    date: "Dec 14, 2025",
    description: "Students contributing to local community projects.",
    image: "/science exhibition.jpeg",
  },
  {
    title: "Music Night",
    date: "Dec 15, 2025",
    description: "An evening of music and performances.",
    image: "/music.jpeg",
  },
]

export default function EventsPage() {
  return (
    <>
      <SiteNavbar />
      <main className="mx-auto max-w-7xl px-4 md:px-6 py-12">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500">
            Events
          </h1>
          <p className="mt-2 text-gray-700 md:text-lg">
            Upcoming and past campus activities
          </p>
        </div>

        {/* Events Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event, i) => (
            <article
              key={i}
              className="relative rounded-2xl overflow-hidden shadow-lg border hover:shadow-2xl transition transform hover:-translate-y-1 bg-gradient-to-br from-indigo-50 to-purple-50"
            >
              <div className="relative h-48 w-full">
                <Image
                  src={event.image}
                  alt={event.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-black/30" />
              </div>

              <div className="p-5 relative z-10">
                <div className="text-sm text-purple-700 font-semibold">{event.date}</div>
                <h2 className="mt-2 text-xl font-bold text-indigo-900">{event.title}</h2>
                <p className="mt-1 text-gray-700 text-sm">{event.description}</p>
              </div>
            </article>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
