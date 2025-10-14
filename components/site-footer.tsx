import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-12 grid gap-8 md:grid-cols-4">
        {/* Logo and Description */}
        <div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-md bg-accent text-accent-foreground grid place-items-center font-sans font-bold">
              SS
            </div>
            <span className="text-xl font-semibold">Priyam Public School</span>
          </div>
          <p className="mt-4 text-sm opacity-90">
            A premium academic portal for schools and institutes, featuring courses, events, teachers, and admissions.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold mb-3">Links</h3>
          <ul className="space-y-2">
            <li>
              <Link href="/about" className="hover:opacity-90">About</Link>
            </li>
            <li>
              <Link href="/courses" className="hover:opacity-90">Courses</Link>
            </li>
            <li>
              <Link href="/teachers" className="hover:opacity-90">Teachers</Link>
            </li>
            <li>
              <Link href="/events" className="hover:opacity-90">Events</Link>
            </li>
          </ul>
        </div>

        {/* Recent Posts */}
        <div>
          <h3 className="font-semibold mb-3">Recent Posts</h3>
          <ul className="space-y-2">
            <li>
              <Link href="/blog" className="hover:opacity-90">Campus Orientation Tips</Link>
            </li>
            <li>
              <Link href="/blog" className="hover:opacity-90">New Courses This Fall</Link>
            </li>
            <li>
              <Link href="/blog" className="hover:opacity-90">Student Achievements</Link>
            </li>
          </ul>
        </div>

        {/* Contact & Newsletter */}
        <div>
          <h3 className="font-semibold mb-3">Contact</h3>
          <ul className="space-y-2 text-sm">
            <li>Kathahri Bag Bihar Bujurg, Tamkuhi Raj, Kushinagar</li>
            <li>+91 9792380270, +91 7007212883</li>
            <li>contact@priyampublicschool.com</li>
          </ul>
          <form className="mt-4">
            <label htmlFor="newsletter" className="sr-only">Email</label>
            <div className="flex">
              <input
                id="newsletter"
                type="email"
                className="w-full px-3 py-2 rounded-l-md text-foreground"
                placeholder="Subscribe to newsletter"
                aria-label="Subscribe to newsletter"
              />
              <button
                type="submit"
                className="rounded-r-md bg-accent text-accent-foreground px-4 font-medium hover:opacity-90"
              >
                Join
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="border-t border-white/15">
  <div className="mx-auto max-w-7xl px-4 md:px-6 py-4 text-sm text-center flex flex-col items-center justify-center space-y-1">
    <p>© {new Date().getFullYear()} Priyam Public School. All rights reserved.</p>
    <p className="opacity-80">
      Crafted with ❤️ by <span className="font-semibold text-primary">JS TechNova</span>.
    </p>
  </div>
</div>

    </footer>
  )
}