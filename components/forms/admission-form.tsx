"use client"

import { useState } from "react"

export function AdmissionForm({ formspreeEndpoint }: { formspreeEndpoint?: string }) {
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
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="fullName">
            Full Name
          </label>
          <input id="fullName" name="fullName" required className="w-full rounded-md border px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="dob">
            Date of Birth
          </label>
          <input id="dob" name="dob" type="date" required className="w-full rounded-md border px-3 py-2" />
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="grade">
            Grade
          </label>
          <input
            id="grade"
            name="grade"
            required
            className="w-full rounded-md border px-3 py-2"
            placeholder="e.g., 11"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="contact">
            Contact Number
          </label>
          <input id="contact" name="contact" required className="w-full rounded-md border px-3 py-2" />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium mb-1" htmlFor="message">
          Message
        </label>
        <textarea id="message" name="message" className="w-full rounded-md border px-3 py-2 min-h-32" />
      </div>
      {formspreeEndpoint ? null : (
        <p className="text-sm text-muted-foreground">
          No Formspree endpoint configured. Submitting will show a success message for demo.
        </p>
      )}
      <button
        type="submit"
        className="inline-flex items-center rounded-md bg-accent text-accent-foreground px-5 py-2.5 font-medium hover:shadow-md transition"
      >
        Submit Application
      </button>
      {status === "success" && (
        <p role="status" className="text-sm text-green-600">
          Application submitted (demo). We’ll be in touch.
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
