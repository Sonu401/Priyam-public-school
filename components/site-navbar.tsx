"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Menu, X, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

const links = [
  { href: "/", label: "Home" },
  {
    href: "/about",
    label: "About",
    children: [
      { href: "/about", label: "Overview" },
      { href: "/teachers", label: "Leadership & Teachers" },
      { href: "/events", label: "Events" },
    ],
  },
  { href: "/courses", label: "Subjects" },
  { href: "/teachers", label: "Teachers" },
  { href: "/blog", label: "News" },
  { href: "/admission", label: "Admission" },
  { href: "/contact", label: "Contact" },
]

export function SiteNavbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  return (
    <header className="sticky top-0 z-50 bg-background/90 backdrop-blur border-b">
      <nav className="mx-auto max-w-7xl px-4 md:px-6" aria-label="Primary">
        <div className="flex items-center justify-between py-3">
          {/* ✅ Logo + Name */}
          <Link href="/" className="flex items-center gap-3" aria-label="Priyam Public School home">
            {/* Replace logo.png with your actual logo file inside /public */}
            <Image
              src="/placeholder-logo.png"
              alt="Priyam Public School Logo"
              width={40}
              height={40}
              className="rounded-md object-contain"
              priority
            />
            <span className="text-xl font-semibold tracking-tight">Priyam Public School</span>
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden inline-flex items-center justify-center rounded-md border px-3 py-2"
            aria-label="Toggle menu"
            onClick={() => setOpen((s) => !s)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-1">
            {links.map((l) =>
              l.children ? (
                <li key={l.href} className="relative">
                  <button
                    className={cn(
                      "px-3 py-2 rounded-md hover:bg-secondary/80 inline-flex items-center gap-1",
                      pathname === l.href && "text-primary"
                    )}
                    aria-haspopup="true"
                    aria-expanded={openDropdown === l.href}
                    onMouseEnter={() => setOpenDropdown(l.href)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <span>{l.label}</span>
                    <ChevronDown className="h-4 w-4" />
                  </button>

                  {/* Dropdown Menu */}
                  {openDropdown === l.href && (
                    <div
                      className="absolute left-0 mt-2 w-56 rounded-md border bg-background shadow"
                      onMouseEnter={() => setOpenDropdown(l.href)}
                      onMouseLeave={() => setOpenDropdown(null)}
                    >
                      <ul className="py-2">
                        {l.children.map((c) => (
                          <li key={c.href}>
                            <Link href={c.href} className="block px-4 py-2 hover:bg-secondary/60">
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              ) : (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className={cn(
                      "px-3 py-2 rounded-md hover:bg-secondary/80",
                      pathname === l.href && "text-primary"
                    )}
                  >
                    {l.label}
                  </Link>
                </li>
              )
            )}

            {/* Apply Now Button */}
            <li className="ml-2">
              <Link
                href="/admission"
                className="inline-flex items-center rounded-md bg-accent text-accent-foreground px-4 py-2 font-medium shadow-sm hover:shadow-md transition"
              >
                Apply Now
              </Link>
            </li>
          </ul>
        </div>

        {/* Mobile Dropdown Menu */}
        {open && (
          <div className="md:hidden pb-4">
            <ul className="grid gap-1">
              {links.map((l) =>
                l.children ? (
                  <li key={l.href}>
                    <details className="group">
                      <summary className="px-3 py-2 rounded-md hover:bg-secondary/80 cursor-pointer inline-flex items-center justify-between">
                        <span>{l.label}</span>
                        <ChevronDown className="h-4 w-4 transition group-open:rotate-180" />
                      </summary>
                      <ul className="pl-2 my-1 border-l">
                        {l.children.map((c) => (
                          <li key={c.href}>
                            <Link
                              href={c.href}
                              className="block px-3 py-2 rounded-md hover:bg-secondary/80"
                              onClick={() => setOpen(false)}
                            >
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </details>
                  </li>
                ) : (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="block px-3 py-2 rounded-md hover:bg-secondary/80"
                      onClick={() => setOpen(false)}
                    >
                      {l.label}
                    </Link>
                  </li>
                )
              )}
              <li className="pt-2">
                <Link
                  href="/admission"
                  className="inline-flex items-center rounded-md bg-accent text-accent-foreground px-4 py-2 font-medium shadow-sm hover:shadow-md transition"
                  onClick={() => setOpen(false)}
                >
                  Apply Now
                </Link>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  )
}
