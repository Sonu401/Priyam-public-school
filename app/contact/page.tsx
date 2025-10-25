import { SiteNavbar } from "@/components/site-navbar"
import { SiteFooter } from "@/components/site-footer"
import { ContactForm } from "@/components/forms/contact-form"

export default function ContactPage() {
  const formspreeEndpoint = process.env.NEXT_PUBLIC_FORMSPREE_CONTACT_ID
    ? `https://formspree.io/f/${process.env.NEXT_PUBLIC_FORMSPREE_CONTACT_ID}`
    : undefined

  return (
    <>
      <SiteNavbar />

      <main className="relative overflow-hidden min-h-screen">
        {/* 🌈 Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-pink-200 via-purple-200 to-blue-200 opacity-70 -z-10"></div>

        <section className="mx-auto max-w-7xl px-4 md:px-6 py-16">
          {/* Page Title */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 drop-shadow-sm">
              Contact Us
            </h1>
            <p className="mt-3 text-lg text-gray-700 max-w-2xl mx-auto">
              We’d love to hear from you! Get in touch or visit us at our campus.
            </p>
          </div>

          {/* Contact Section */}
          <div className="grid gap-10 md:grid-cols-2">
            {/* Left Column – Info + Map */}
            <div className="rounded-2xl bg-white/80 backdrop-blur-md border border-white/40 shadow-lg p-8 hover:shadow-2xl transition-all duration-300">
              <h2 className="text-2xl font-semibold text-gray-900">Get in Touch</h2>
              <p className="mt-2 text-gray-600">
                Address, phone, and email are listed below. Send us a message and we’ll respond soon.
              </p>

              <ul className="mt-5 space-y-2 text-gray-800">
                <li>
                  📍 <span className="font-medium">Kathahri Bag Bihar Bujurg, Tamkuhi Raj, Kushinagar</span>
                </li>
                <li>📞 +91 9792380270, +91 7007212883</li>
                <li>✉️ contact@priyampublicschool.com</li>
              </ul>

              {/* Google Map */}
              <div className="mt-6 rounded-xl overflow-hidden border-2 border-white/40 shadow-md hover:shadow-lg transition">
                <iframe
                  title="Campus Map"
                  className="w-full aspect-video"
                  loading="lazy"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3565.5628330977047!2d84.12520597521524!3d26.662476176797174!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3993a290ca9008d5%3A0x4b8f1e358bfd45ef!2sPriyam%20Public%20School!5e0!3m2!1sen!2sin!4v1760553097996!5m2!1sen!2sin"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Right Column – Contact Form */}
            <div className="rounded-2xl bg-white/80 backdrop-blur-md border border-white/40 shadow-lg p-8 hover:shadow-2xl transition-all duration-300">
              <h2 className="text-2xl font-semibold text-gray-900">Send a Message</h2>
              <p className="mt-1 text-gray-600">Fields marked with * are required.</p>
              <div className="mt-5">
                <ContactForm formspreeEndpoint={formspreeEndpoint} />
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
