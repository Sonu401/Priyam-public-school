import Image from "next/image"
import Link from "next/link"
import { SiteNavbar } from "@/components/site-navbar"
import { SiteFooter } from "@/components/site-footer"

const categories = ["All", "Science", "Maths", "English", "Social Studies"]

const subjects = [
  { name: "Physics", duration: "9 months", teacher: "Dr. A. Verma", image: "/physics.jpeg" },
  { name: "Chemistry", duration: "9 months", teacher: "Mrs. P. Sharma", image: "/chemistry.jpeg" },
  { name: "Mathematics", duration: "9 months", teacher: "Mr. R. Kumar", image: "/maths.jpeg" },
  { name: "Biology", duration: "9 months", teacher: "Ms. S. Yadav", image: "/biology.jpeg" },
  { name: "Computer Science", duration: "9 months", teacher: "Mr. S. Gupta", image: "/computer.jpeg" },
  { name: "Science", duration: "9 months", teacher: "Mrs. N. Das", image: "/science.jpeg" },
]

export default function SubjectPage() {
  return (
    <>
      <SiteNavbar />
      <main className="mx-auto max-w-7xl px-4 md:px-6 py-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-semibold">Subject</h1>
            <p className="mt-2 text-muted-foreground">Subject programs across categories.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                className="rounded-full border px-3 py-1.5 hover:bg-secondary/80 transition"
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {subjects.map((subj, i) => (
            <article
              key={i}
              className="rounded-lg border bg-card overflow-hidden hover:shadow-md transition"
            >
              {/* Smaller image container */}
              <div className="relative h-40 w-full"> {/* h-40 = 160px */}
                <Image
                  src={subj.image}
                  alt={subj.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>

              <div className="p-5">
                <h2 className="text-xl font-semibold">{subj.name}</h2>
                <p className="text-sm text-muted-foreground mt-1">Duration: {subj.duration}</p>
                <p className="text-sm text-muted-foreground">Teacher: {subj.teacher}</p>
                <div className="mt-4">
                  <Link className="text-primary font-medium hover:underline" href="#">
                    Learn more →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
