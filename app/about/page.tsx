import { SiteNavbar } from "@/components/site-navbar"
import { SiteFooter } from "@/components/site-footer"

export default function AboutPage() {
  return (
    <>
      <SiteNavbar />
      <main className="mx-auto max-w-7xl px-4 md:px-6 py-12">
        <h1 className="text-3xl md:text-4xl font-semibold">About Our School</h1>
        <p className="mt-4 text-muted-foreground max-w-3xl">
          Our mission is to foster lifelong learning and empower students through innovative programs, supportive
          mentorship, and community engagement.
        </p>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold">Mission, Vision, Values</h2>
          <div className="mt-4 grid gap-6 md:grid-cols-3">
            <div className="rounded-lg border p-5">
              <h3 className="font-semibold">Mission</h3>
              <p className="mt-2 text-sm text-muted-foreground">Provide quality education...</p>
            </div>
            <div className="rounded-lg border p-5">
              <h3 className="font-semibold">Vision</h3>
              <p className="mt-2 text-sm text-muted-foreground">Be a leading institution...</p>
            </div>
            <div className="rounded-lg border p-5">
              <h3 className="font-semibold">Values</h3>
              <p className="mt-2 text-sm text-muted-foreground">Integrity, Excellence, Inclusion.</p>
            </div>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold">History Timeline</h2>
          <ol className="mt-4 border-l pl-4 space-y-4">
            <li>
              <span className="font-medium">2005:</span> School established.
            </li>
            <li>
              <span className="font-medium">2012:</span> Launched new campus.
            </li>
            <li>
              <span className="font-medium">2020:</span> Digital learning expanded.
            </li>
          </ol>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold">Leadership Message</h2>
          <p className="mt-2 text-muted-foreground">
            “We are dedicated to nurturing talent and building a brighter future.”
          </p>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
