import Image from "next/image"
import { SiteNavbar } from "@/components/site-navbar"
import { SiteFooter } from "@/components/site-footer"

export default function BlogPage() {
  const posts = [
    {
      title: "Celebrating Our Dedicated Computer Science Teacher",
      author: "Mr. Soshil Singh",
      date: "Oct 1, 2025",
      image: "/teacher day.jpeg",
      tag: "Computer Science",
    },
    {
      title: "Mathematics Made Fun with Mr. Nitesh",
      author: "Mr. Nitesh Kumar",
      date: "Oct 3, 2025",
      image: "/teacher day1.jpeg",
      tag: "Mathematics",
    },
    {
      title: "Science Experiments That Inspire Curiosity",
      author: "Ms. Khushi Verma",
      date: "Oct 5, 2025",
      image: "/teacher day2.jpeg",
      tag: "Science",
    },
    {
      title: "Building Language Skills with Ms. Pooja",
      author: "Ms. Pooja Sharma",
      date: "Oct 7, 2025",
      image: "/teacher student1.jpeg",
      tag: "English",
    },
    {
      title: "Understanding Our Society with Mr. Rajesh",
      author: "Mr. Rajesh Kumar",
      date: "Oct 10, 2025",
      image: "/teacher student 3.jpeg",
      tag: "Social Studies",
    },
    {
      title: "Creative Hindi Lessons by Ms. Neha",
      author: "Ms. Neha Gupta",
      date: "Oct 12, 2025",
      image: "/students teacher.jpeg",
      tag: "Hindi",
    },
  ]

  return (
    <>
      <SiteNavbar />
      <main className="mx-auto max-w-7xl px-4 md:px-6 py-12">
        <h1 className="text-3xl md:text-4xl font-semibold">News & Blog</h1>
        <p className="mt-2 text-muted-foreground">
          Stories, updates, and announcements from our teachers.
        </p>

        {/* Blog Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {posts.map((post, i) => (
            <article
              key={i}
              className="rounded-lg border bg-card overflow-hidden hover:shadow-md transition"
            >
              <div className="relative h-48 w-full">
                <Image
                  src={post.image}
                  alt={`${post.author} photo`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-5">
                <div className="text-sm text-muted-foreground">{post.date}</div>
                <h2 className="mt-2 text-lg font-semibold">{post.title}</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {post.author} • {post.tag}
                </p>
              </div>
            </article>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
