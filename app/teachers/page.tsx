import { SiteNavbar } from "@/components/site-navbar"
import { SiteFooter } from "@/components/site-footer"

export default function TeachersPage() {
  return (
    <>
      <SiteNavbar />
      <main className="mx-auto max-w-7xl px-4 md:px-6 py-12">
        <h1 className="text-3xl md:text-4xl font-semibold">Teachers</h1>
        <p className="mt-2 text-muted-foreground">Meet our Principal & Director and Teachers.</p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 12 }).map((_, i) => (
            <article key={i} className="rounded-lg border bg-card p-5 hover:shadow-md transition">
              <div className="h-44 rounded-md bg-muted" aria-hidden="true" />
              <h2 className="mt-4 text-lg font-semibold">Teacher Name {i + 1}</h2>
              <p className="text-sm text-muted-foreground">Subject</p>
            </article>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
