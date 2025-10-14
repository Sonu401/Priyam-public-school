import { SiteNavbar } from "@/components/site-navbar"
import { SiteFooter } from "@/components/site-footer"

export default function BlogPage() {
  return (
    <>
      <SiteNavbar />
      <main className="mx-auto max-w-7xl px-4 md:px-6 py-12">
        <h1 className="text-3xl md:text-4xl font-semibold">News & Blog</h1>
        <p className="mt-2 text-muted-foreground">Stories, updates, and announcements.</p>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {Array.from({ length: 9 }).map((_, i) => (
            <article key={i} className="rounded-lg border bg-card overflow-hidden hover:shadow-md transition">
              <div className="h-40 bg-muted" aria-hidden="true" />
              <div className="p-5">
                <div className="text-sm text-muted-foreground">Oct {i + 1}, 2025</div>
                <h2 className="mt-2 text-lg font-semibold">Blog Post Title {i + 1}</h2>
                <p className="mt-1 text-sm text-muted-foreground">Author Name • Tag</p>
              </div>
            </article>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
