import Image from "next/image"
import Link from "next/link"

export function AboutSection() {
  return (
    <section className="py-16" aria-labelledby="about-heading">
      <div className="mx-auto max-w-7xl px-4 md:px-6 grid md:grid-cols-2 gap-10 items-center">
        <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
          <Image
            src="/campus-building-and-students.jpg"
            alt="Campus view with students"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
        <div>
          <h2 id="about-heading" className="text-3xl md:text-4xl font-semibold">
            About Our School
          </h2>
          <p className="mt-4 text-muted-foreground">
            We are committed to delivering high-quality education with a focus on innovation, community, and real-world
            skills. Our programs are designed to empower students to achieve their goals.
          </p>
          <div className="mt-6 flex gap-3">
            <Link
              href="/about"
              className="inline-flex items-center rounded-md bg-primary text-primary-foreground px-5 py-2.5 font-medium hover:shadow-md transition"
            >
              Learn More
            </Link>
            <Link
              href="/admission"
              className="inline-flex items-center rounded-md bg-accent text-accent-foreground px-5 py-2.5 font-medium hover:shadow-md transition"
            >
              Apply Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
