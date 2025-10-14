import Image from "next/image"
import Link from "next/link"

const posts = [
  { title: "Campus Orientation Tips", date: "Oct 02, 2025" },
  { title: "New Courses This Fall", date: "Sep 22, 2025" },
  { title: "Student Achievements", date: "Sep 05, 2025" },
]

export function BlogPreview() {
  return (
    <section className="py-16" aria-labelledby="news-heading">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 id="news-heading" className="text-3xl md:text-4xl font-semibold">
              Latest News
            </h2>
            <p className="mt-2 text-muted-foreground">Read updates, stories, and announcements.</p>
          </div>
          <Link
            href="/blog"
            className="hidden md:inline-flex rounded-md bg-primary text-primary-foreground px-4 py-2 font-medium hover:shadow-md transition"
          >
            View All
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {posts.map((p) => (
            <article key={p.title} className="rounded-lg border bg-card overflow-hidden hover:shadow-md transition">
              <div className="relative h-40 w-full">
                <Image
                  src="/blog-featured-image.jpg"
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-5">
                <div className="text-sm text-muted-foreground">{p.date}</div>
                <h3 className="mt-2 text-lg font-semibold">{p.title}</h3>
                <div className="mt-3">
                  <Link href="/blog" className="text-primary font-medium">
                    Read more →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 md:hidden">
          <Link
            href="/blog"
            className="inline-flex rounded-md bg-primary text-primary-foreground px-4 py-2 font-medium hover:shadow-md transition"
          >
            View All
          </Link>
        </div>
      </div>
    </section>
  )
}
