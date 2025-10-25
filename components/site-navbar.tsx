"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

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
  { href: "/academy", label: "Academy" },
  { href: "/blog", label: "News" },
  { href: "/admission", label: "Admission" },
  { href: "/contact", label: "Contact" },
];

export function SiteNavbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md border-b border-gray-200">
      <nav className="mx-auto max-w-7xl px-4 md:px-6" aria-label="Primary">
        <div className="flex items-center justify-between py-3 text-gray-800">
          {/* 🎓 Logo + School Name */}
          <Link
            href="/"
            className="flex flex-col items-start gap-1 group"
            aria-label="Priyam Public School home"
          >
            <div className="flex items-center gap-3">
              <Image
                src="/placeholder-logo.png"
                alt="Priyam Public School Logo"
                width={44}
                height={44}
                className="rounded-lg object-contain group-hover:scale-105 transition-transform"
                priority
              />
              <span className="text-xl md:text-2xl font-bold tracking-tight text-indigo-700">
                Priyam Public School
              </span>
            </div>
            <span className="text-xs md:text-sm text-gray-500 italic tracking-wide">
              “Nurturing Minds, Building Futures”
            </span>
          </Link>

          {/* 📱 Mobile Menu Toggle */}
          <button
            className="md:hidden inline-flex items-center justify-center rounded-md border border-gray-300 px-3 py-2 hover:bg-gray-100 transition"
            aria-label="Toggle menu"
            onClick={() => setOpen((s) => !s)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          {/* 🖥️ Desktop Menu */}
          <ul className="hidden md:flex items-center gap-1">
            {links.map((l) =>
              l.children ? (
                <li key={l.href} className="relative group">
                  <button
                    className={cn(
                      "px-4 py-2 rounded-md inline-flex items-center gap-1 font-medium hover:bg-indigo-50 transition-all duration-200",
                      pathname === l.href && "text-indigo-600 font-semibold"
                    )}
                    aria-haspopup="true"
                    aria-expanded={openDropdown === l.href}
                    onMouseEnter={() => setOpenDropdown(l.href)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <span>{l.label}</span>
                    <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
                  </button>

                  {/* Dropdown */}
                  {openDropdown === l.href && (
                    <div
                      className="absolute left-0 mt-2 w-56 rounded-lg bg-white text-gray-800 shadow-lg border border-gray-200 animate-fadeIn"
                      onMouseEnter={() => setOpenDropdown(l.href)}
                      onMouseLeave={() => setOpenDropdown(null)}
                    >
                      <ul className="py-2">
                        {l.children.map((c) => (
                          <li key={c.href}>
                            <Link
                              href={c.href}
                              className="block px-4 py-2 rounded-md hover:bg-indigo-100 hover:text-indigo-700 transition-all"
                            >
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
                      "px-4 py-2 rounded-md font-medium hover:bg-indigo-50 hover:text-indigo-700 transition-all",
                      pathname === l.href && "text-indigo-600 font-semibold"
                    )}
                  >
                    {l.label}
                  </Link>
                </li>
              )
            )}

            {/* 🎒 Apply Now Button */}
            <li className="ml-3">
              <Link
                href="/admission"
                className="inline-flex items-center rounded-full bg-indigo-600 text-white px-5 py-2 font-semibold shadow-md hover:bg-indigo-700 hover:scale-105 transition-all"
              >
                Apply Now
              </Link>
            </li>
          </ul>
        </div>

        {/* 📱 Mobile Menu */}
        {open && (
          <div className="md:hidden pb-4 text-gray-800 animate-fadeIn">
            <ul className="grid gap-2">
              {links.map((l) =>
                l.children ? (
                  <li key={l.href}>
                    <details className="group">
                      <summary className="px-3 py-2 rounded-md cursor-pointer flex items-center justify-between hover:bg-gray-100">
                        <span>{l.label}</span>
                        <ChevronDown className="h-4 w-4 transition group-open:rotate-180" />
                      </summary>
                      <ul className="pl-3 border-l border-gray-200">
                        {l.children.map((c) => (
                          <li key={c.href}>
                            <Link
                              href={c.href}
                              className="block px-3 py-2 rounded-md hover:bg-gray-100"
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
                      className="block px-3 py-2 rounded-md hover:bg-gray-100"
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
                  className="inline-flex items-center rounded-full bg-indigo-600 text-white px-4 py-2 font-semibold shadow-md hover:bg-indigo-700 hover:scale-105 transition-all"
                  onClick={() => setOpen(false)}
                >
                  Apply Now
                </Link>
              </li>
            </ul>
          </div>
        )}
      </nav>

      {/* ✨ Animation Styles */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-5px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.25s ease-in-out;
        }
      `}</style>
    </header>
  );
}
