import { SiteNavbar } from "@/components/site-navbar"
import { SiteFooter } from "@/components/site-footer"
import { AdmissionForm } from "@/components/forms/admission-form"

export default function AdmissionPage() {
  const formspreeEndpoint = process.env.NEXT_PUBLIC_FORMSPREE_ADMISSION_ID
    ? `https://formspree.io/f/${process.env.NEXT_PUBLIC_FORMSPREE_ADMISSION_ID}`
    : undefined

  return (
    <>
      <SiteNavbar />
      <main className="mx-auto max-w-7xl px-4 md:px-6 py-12">
        <h1 className="text-3xl md:text-4xl font-semibold">Admission</h1>
        <p className="mt-2 text-muted-foreground max-w-2xl">
          Review our process and submit your application online. We’ll follow up with next steps.
        </p>

        <section className="mt-8 grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-xl font-semibold">Process & Eligibility</h2>
            <ol className="mt-3 list-decimal list-inside space-y-2 text-sm">
              <li>Complete the online application form</li>
              <li>Submit transcripts and documents</li>
              <li>Interview with admissions team</li>
              <li>Receive decision and enrollment details</li>
            </ol>
            <div className="mt-6 rounded-md border p-4 bg-secondary">
              <h3 className="font-semibold">Eligibility</h3>
              <p className="text-sm text-muted-foreground">
                Applicants should meet grade requirements and provide references.
              </p>
            </div>
          </div>
          <div className="rounded-lg border p-5">
            <h2 className="text-xl font-semibold">Apply Online</h2>
            <AdmissionForm formspreeEndpoint={formspreeEndpoint} />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
