"use client"

import Link from "next/link"
import { Facebook, Instagram, Twitter, Linkedin, Youtube } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="bg-gradient-to-br from-indigo-950 via-blue-900 to-sky-800 text-white">
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-12 grid gap-8 md:grid-cols-4">
        {/* Logo and Description */}
        <div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-md bg-white/20 text-white grid place-items-center font-sans font-bold">
              PPS
            </div>
            <span className="text-xl font-semibold">Priyam Public School</span>
          </div>
          <p className="mt-4 text-sm text-white/80">
            A premium academic portal for schools and institutes, featuring courses, events, teachers, and admissions.
          </p>

          {/* 🌐 Social Media Links */}
          <div className="flex gap-4 mt-6">
            <Link
              href="https://www.facebook.com/sunderlal.patel.96"
              target="_blank"
              aria-label="Facebook"
              className="p-2 bg-white/10 hover:bg-blue-600 rounded-full transition"
            >
              <Facebook className="w-5 h-5" />
            </Link>
            <Link
              href="https://instagram.com"
              target="_blank"
              aria-label="Instagram"
              className="p-2 bg-white/10 hover:bg-pink-600 rounded-full transition"
            >
              <Instagram className="w-5 h-5" />
            </Link>
            <Link
              href="https://twitter.com"
              target="_blank"
              aria-label="Twitter"
              className="p-2 bg-white/10 hover:bg-sky-500 rounded-full transition"
            >
              <Twitter className="w-5 h-5" />
            </Link>
            <Link
              href="https://www.youtube.com/@p.p.sfamily6964"
              target="_blank"
              aria-label="YouTube"
              className="p-2 bg-white/10 hover:bg-red-600 rounded-full transition"
            >
              <Youtube className="w-5 h-5" />
            </Link>
            <Link
              href="https://linkedin.com"
              target="_blank"
              aria-label="LinkedIn"
              className="p-2 bg-white/10 hover:bg-blue-700 rounded-full transition"
            >
              <Linkedin className="w-5 h-5" />
            </Link>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold mb-3 text-white/90">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link href="/about" className="hover:text-yellow-300">About</Link></li>
            <li><Link href="/courses" className="hover:text-yellow-300">Subjects</Link></li>
            <li><Link href="/teachers" className="hover:text-yellow-300">Teachers</Link></li>
            <li><Link href="/events" className="hover:text-yellow-300">Events</Link></li>
          </ul>
        </div>

        {/* Recent Posts */}
        <div>
          <h3 className="font-semibold mb-3 text-white/90">Recent Posts</h3>
          <ul className="space-y-2">
            <li><Link href="/blog" className="hover:text-yellow-300">Campus Orientation Tips</Link></li>
            <li><Link href="/blog" className="hover:text-yellow-300">New Courses This Fall</Link></li>
            <li><Link href="/blog" className="hover:text-yellow-300">Student Achievements</Link></li>
          </ul>
        </div>

        {/* Contact & Newsletter */}
        <div>
          <h3 className="font-semibold mb-3 text-white/90">Contact</h3>
          <ul className="space-y-2 text-sm text-white/80">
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
                className="w-full px-3 py-2 rounded-l-md text-gray-900"
                placeholder="Subscribe to newsletter"
                aria-label="Subscribe to newsletter"
              />
              <button
                type="submit"
                className="rounded-r-md bg-yellow-400 text-black px-4 font-medium hover:bg-yellow-500 transition"
              >
                Join
              </button>
            </div>
          </form>
        </div>
      </div>
{/* Footer Bottom */}
<div className="border-t border-white/20 mt-8">
  <div className="mx-auto max-w-7xl px-4 md:px-6 py-4 text-sm text-center text-white/90">
    <p>© {new Date().getFullYear()} Priyam Public School. All rights reserved.</p>
    <p className="opacity-80">
      Crafted with ❤️ by{" "}
      <a
        href="https://jstechnova.in"
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-yellow-300 hover:text-yellow-400 underline underline-offset-2 transition"
      >
        JS TechNova
      </a>.
    </p>
  </div>
</div>

    </footer>
  )
}
