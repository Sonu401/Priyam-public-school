"use client"

import { useState } from "react"

export function ContactForm({ formspreeEndpoint }: { formspreeEndpoint?: string }) {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle")

  return (
    <form
      className="grid gap-4"
      action={formspreeEndpoint}
      method="POST"
      onSubmit={(e) => {
        if (!formspreeEndpoint) {
          e.preventDefault()
          setStatus("success")
        }
      }}
    >
      <div>
        <label className="block text-sm font-medium mb-1" htmlFor="name">
          Name
        </label>
        <input id="name" name="name" required className="w-full rounded-md border px-3 py-2" />
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="email">
            Email
          </label>
          <input id="email" name="email" type="email" required className="w-full rounded-md border px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="subject">
            Subject
          </label>
          <input id="subject" name="subject" className="w-full rounded-md border px-3 py-2" />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium mb-1" htmlFor="message">
          Message
        </label>
        <textarea id="message" name="message" required className="w-full rounded-md border px-3 py-2 min-h-32" />
      </div>
      {formspreeEndpoint ? null : (
        <p className="text-sm text-muted-foreground">
          No Formspree endpoint configured. Submitting will show a success message for demo.
        </p>
      )}
      <button
        type="submit"
        className="inline-flex items-center rounded-md bg-primary text-primary-foreground px-5 py-2.5 font-medium hover:shadow-md transition"
      >
        Send Message
      </button>
      {status === "success" && (
        <p role="status" className="text-sm text-green-600">
          Thanks! Your message has been sent (demo).
        </p>
      )}
      {status === "error" && (
        <p role="status" className="text-sm text-red-600">
          Something went wrong. Please try again.
        </p>
      )}
    </form>
  )
}
