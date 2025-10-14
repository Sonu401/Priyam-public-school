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
            Priyam Public School, located in Tamkuhi Raj, Kushinagar (U.P.), is a leading educational institution dedicated to shaping young minds with knowledge, discipline, and creativity. The school is affiliated with the Central Board of Secondary Education (CBSE) and offers classes from Nursery to Class 8.

Under the able leadership of Principal Mrs. Aarti Singh and Director Mr. Sunderlal Singh Patel, Priyam Public School provides a nurturing environment where every child is encouraged to explore, learn, and grow.

Our team of experienced and dedicated teachers ensures quality education with a focus on both academic excellence and moral values. In addition to classroom learning, the school actively conducts co-curricular and extracurricular activities such as sports, quiz competitions, cultural events, and creative workshops, helping students develop confidence and teamwork skills.

Priyam Public School stands proud as one of the best schools in Tamkuhi Raj, committed to delivering holistic education and preparing students for a bright future.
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
