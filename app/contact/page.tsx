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
      <main className="mx-auto max-w-7xl px-4 md:px-6 py-12">
        <h1 className="text-3xl md:text-4xl font-semibold">Contact Us</h1>
        <div className="mt-6 grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-xl font-semibold">Get in touch</h2>
            <p className="mt-2 text-muted-foreground">
              Address, phone, and email are listed below. Send us a message and we’ll respond soon.
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>Kathahri Bag Bihar bujurg,Tamkuhi raj, Kushinagar</li>
              <li>+919792380270, +917007212883</li>
              <li>contact@priyampublicschool.com</li>
            </ul>
            <div className="mt-6">
              <iframe
                title="Campus Map"
                className="w-full aspect-video rounded-md border"
                loading="lazy"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.838708423268!2d144.96305761531595!3d-37.81362797975171!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzfCsDQ4JzQ5LjEiUyAxNDTCsDU3JzU3LjEiRQ!5e0!3m2!1sen!2sus!4v1614642522667"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
          <div>
            <div className="rounded-lg border p-5">
              <h2 className="text-xl font-semibold">Send a Message</h2>
              <p className="mt-1 text-sm text-muted-foreground">Fields marked with * are required.</p>
              <div className="mt-4">
                <ContactForm formspreeEndpoint={formspreeEndpoint} />
              </div>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
