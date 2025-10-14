import Image from "next/image"
import Link from "next/link"

const teachers = [
  { name: "Dr. Alice Miller", subject: "Computer Science" },
  { name: "Mr. Raj Kumar", subject: "Business" },
  { name: "Ms. Lin Chen", subject: "Data Science" },
  { name: "Ms. Sophia Davis", subject: "Design" },
]

export function TeachersPreview() {
  return (
    <section className="py-16 bg-secondary" aria-labelledby="teachers-heading">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 id="teachers-heading" className="text-3xl md:text-4xl font-semibold">
              Our Teachers
            </h2>
            <p className="mt-2 text-muted-foreground">Learn from experienced educators and industry experts.</p>
          </div>
          <Link
            href="/teachers"
            className="hidden md:inline-flex rounded-md bg-primary text-primary-foreground px-4 py-2 font-medium hover:shadow-md transition"
          >
            View All
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {teachers.map((t) => (
            <article key={t.name} className="rounded-lg border bg-card p-5 hover:shadow-md transition">
              <div className="relative h-44 w-full overflow-hidden rounded-md">
                <Image
                  src="/teacher-portrait.jpg"
                  alt={`${t.name} portrait`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 25vw"
                />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{t.name}</h3>
              <p className="text-sm text-muted-foreground">{t.subject}</p>
              <div className="mt-3">
                <Link href="/teachers" className="text-primary font-medium">
                  View profile →
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 md:hidden">
          <Link
            href="/teachers"
            className="inline-flex rounded-md bg-primary text-primary-foreground px-4 py-2 font-medium hover:shadow-md transition"
          >
            View All
          </Link>
        </div>
      </div>
    </section>
  )
}
