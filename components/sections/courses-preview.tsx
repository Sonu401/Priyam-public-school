import Link from "next/link"

const courses = [
  { title: "Computer Science", duration: "12 months", teacher: "Dr. Miller" },
  { title: "Graphic Design", duration: "9 months", teacher: "Ms. Nguyen" },
  { title: "Business Management", duration: "6 months", teacher: "Mr. Kumar" },
  { title: "Data Analytics", duration: "8 months", teacher: "Dr. Chen" },
  { title: "Marketing Strategy", duration: "10 months", teacher: "Ms. Davis" },
  { title: "Physics Foundation", duration: "7 months", teacher: "Dr. Patel" },
]

export function CoursesPreview() {
  return (
    <section className="py-16 bg-secondary" aria-labelledby="courses-heading">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 id="courses-heading" className="text-3xl md:text-4xl font-semibold">
              Our Courses
            </h2>
            <p className="mt-2 text-muted-foreground">Explore programs across disciplines with expert instructors.</p>
          </div>
          <Link
            href="/courses"
            className="hidden md:inline-flex rounded-md bg-primary text-primary-foreground px-4 py-2 font-medium hover:shadow-md transition"
          >
            Browse All
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((c) => (
            <article key={c.title} className="rounded-lg border bg-card p-5 hover:shadow-md transition">
              <div className="h-36 rounded-md bg-muted" aria-hidden="true" />
              <h3 className="mt-4 text-xl font-semibold">{c.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">Duration: {c.duration}</p>
              <p className="text-sm text-muted-foreground">Teacher: {c.teacher}</p>
              <div className="mt-4">
                <Link
                  href="/courses"
                  className="inline-flex rounded-md bg-accent text-accent-foreground px-4 py-2 font-medium hover:shadow-md transition"
                >
                  Learn More
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 md:hidden">
          <Link
            href="/courses"
            className="inline-flex rounded-md bg-primary text-primary-foreground px-4 py-2 font-medium hover:shadow-md transition"
          >
            Browse All
          </Link>
        </div>
      </div>
    </section>
  )
}
