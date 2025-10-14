import { SiteNavbar } from "@/components/site-navbar"
import { SiteFooter } from "@/components/site-footer"

export default function EventsPage() {
  return (
    <>
      <SiteNavbar />
      <main className="mx-auto max-w-7xl px-4 md:px-6 py-12">
        <h1 className="text-3xl md:text-4xl font-semibold">Events</h1>
        <p className="mt-2 text-muted-foreground">Upcoming and past campus activities.</p>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <article key={i} className="rounded-lg border bg-card p-5">
              <div className="text-accent font-semibold">Dec {10 + i}</div>
              <h2 className="mt-2 text-xl font-semibold">Event Title {i + 1}</h2>
              <p className="text-muted-foreground">Event description and details...</p>
            </article>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
