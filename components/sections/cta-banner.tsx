import Link from "next/link"

export function CtaBanner() {
  return (
    <section className="relative py-16 bg-primary text-primary-foreground" aria-label="Call to action">
      <div className="absolute inset-0 bg-[url('/subtle-pattern.jpg')] opacity-10" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 md:px-6 grid md:grid-cols-2 gap-6 items-center">
        <div>
          <h2 className="text-2xl md:text-3xl font-semibold text-balance">Join Our Community of Learners</h2>
          <p className="mt-2 opacity-90">Apply for admission or contact us to learn more about our programs.</p>
        </div>
        <div className="flex md:justify-end gap-3">
          <Link
            href="/admission"
            className="inline-flex items-center rounded-md bg-accent text-accent-foreground px-5 py-2.5 font-medium shadow-sm hover:shadow-md transition"
          >
            Apply Now
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center rounded-md bg-background text-foreground px-5 py-2.5 font-medium shadow-sm hover:shadow-md transition"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  )
}
