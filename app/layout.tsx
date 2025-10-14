import type React from "react"
import type { Metadata } from "next"
import { Poppins, Open_Sans } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Suspense } from "react"

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700"],
  display: "swap",
})

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "Smarty School",
  description: "A modern educational website with courses, events, teachers, and admissions.",
  applicationName: "Smarty School",
  metadataBase: new URL("https://smart-school.v0.dev"),
  openGraph: {
    title: "Smarty School",
    description: "Premium academic portal showcasing courses, events, teachers, and admissions.",
    url: "https://smart-school.v0.dev",
    siteName: "Smarty School",
    images: [
      {
        url: "/open-graph-banner-for-school.jpg",
        width: 1200,
        height: 630,
        alt: "Smarty School Open Graph banner",
      },
    ],
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${openSans.variable} antialiased`}>
      <body className="font-serif bg-background text-foreground">
        <Suspense fallback={null}>
          {children}
          <Analytics />
        </Suspense>
      </body>
    </html>
  )
}
