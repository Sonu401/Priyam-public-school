import { SiteNavbar } from "@/components/site-navbar"
import { SiteFooter } from "@/components/site-footer"
import Link from "next/link"

const categories = ["All", "Science", "Design", "Business", "Technology"]

export default function CoursesPage() {
  return (
    <>
      <SiteNavbar />
      <main className="mx-auto max-w-7xl px-4 md:px-6 py-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-semibold">Courses</h1>
            <p className="mt-2 text-muted-foreground">Browse programs across categories.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button key={c} className="rounded-full border px-3 py-1.5 hover:bg-secondary/80">
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 9 }).map((_, i) => (
            <article key={i} className="rounded-lg border bg-card p-5 hover:shadow-md transition">
              <div className="h-36 rounded-md bg-muted" aria-hidden="true" />
              <h2 className="mt-4 text-xl font-semibold">Course Title {i + 1}</h2>
              <p className="text-sm text-muted-foreground">Duration: 8 months</p>
              <p className="text-sm text-muted-foreground">Teacher: Dr. Jane Doe</p>
              <div className="mt-4">
                <Link className="text-primary font-medium" href="#">
                  Learn more →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
