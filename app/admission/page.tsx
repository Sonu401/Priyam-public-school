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
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
            Admission
          </h1>
          <p className="mt-3 text-gray-700 md:text-lg max-w-2xl mx-auto">
            Review our process and submit your application online. We’ll follow up with next steps.
          </p>
        </div>

        {/* Admission Section */}
        <section className="mt-8 grid gap-8 md:grid-cols-2">
          {/* Process & Eligibility */}
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-2xl shadow-lg border border-indigo-100">
            <h2 className="text-2xl font-semibold text-indigo-700 mb-4">Process & Eligibility</h2>
            <ol className="list-decimal list-inside space-y-2 text-gray-700">
              <li className="hover:text-indigo-600 transition">Complete the online application form</li>
              <li className="hover:text-indigo-600 transition">Submit transcripts and documents</li>
              <li className="hover:text-indigo-600 transition">Interview with admissions team</li>
              <li className="hover:text-indigo-600 transition">Receive decision and enrollment details</li>
            </ol>

            <div className="mt-6 rounded-lg border-l-4 border-indigo-500 bg-indigo-100 p-4 shadow-inner">
              <h3 className="font-semibold text-indigo-800">Eligibility</h3>
              <p className="text-gray-700 text-sm mt-1">
                Applicants should meet grade requirements and provide references.
              </p>
            </div>
          </div>

          {/* Admission Form */}
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
            <h2 className="text-2xl font-semibold text-purple-700 mb-4">Apply Online</h2>
            <AdmissionForm formspreeEndpoint={formspreeEndpoint} />
          </div>
        </section>

        {/* Optional Info Banner */}
        <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-purple-200 to-pink-200 shadow-md text-center">
          <h3 className="text-xl font-semibold text-white">Need Help?</h3>
          <p className="mt-2 text-white/90">Contact our admissions team for guidance and queries.</p>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
