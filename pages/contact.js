// pages/contact.js
import Head from "next/head";
import Link from "next/link";
import SiteLayout from "../components/SiteLayout";

export default function Contact() {
  return (
    <SiteLayout>
      <Head>
        <title>Contact TechnoCore | Compressed Air & Gas Systems Ireland</title>
        <meta
          name="description"
          content="Contact TechnoCore for air compressors, dryers, filtration, nitrogen and oxygen generators and chillers in Ireland. Send your flow and pressure for a quotation."
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://www.technocore.ie/contact" />

        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="Contact TechnoCore | Compressed Air & Gas Systems Ireland"
        />
        <meta
          property="og:description"
          content="Send your application, flow and pressure for a quotation on compressors, dryers, filtration, nitrogen, oxygen or chillers in Ireland."
        />
        <meta
          property="og:url"
          content="https://www.technocore.ie/contact"
        />
        <meta
          property="og:image"
          content="https://www.technocore.ie/images/top-bg.jpg"
        />

        {/* Twitter Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Contact TechnoCore | Compressed Air & Gas Systems Ireland"
        />
        <meta
          name="twitter:description"
          content="Send your application, flow and pressure for a quotation on compressors, dryers, filtration, nitrogen, oxygen or chillers in Ireland."
        />
        <meta
          name="twitter:image"
          content="https://www.technocore.ie/images/top-bg.jpg"
        />
      </Head>

      {/* HERO */}
      <section className="relative h-[260px] md:h-[340px] flex items-center justify-center text-center bg-cover bg-center"
        style={{ backgroundImage: "url('/images/top-bg.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/60" aria-hidden="true" />
        <div className="relative z-10 px-6">
          <h1 className="text-3xl md:text-4xl font-extrabold text-green-400">
            Contact TechnoCore
          </h1>
          <p className="mt-3 text-gray-200 max-w-2xl mx-auto">
            Tell us about your application and we will recommend suitable
            compressors, dryers, filtration, nitrogen or oxygen generation, or chillers.
          </p>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="px-6 py-12 bg-black">
        <div className="max-w-3xl mx-auto">
          <div className="text-center">
            <p className="text-gray-400 mb-2">
              Email:{" "}
              <a href="mailto:sales@technocore.ie" className="underline hover:text-green-400">
                sales@technocore.ie
              </a>
            </p>
            <p className="text-gray-400 mb-2">
              Phone:{" "}
              <a href="tel:+353874386157" className="underline hover:text-green-400">
                +353 87 438 6157
              </a>
            </p>
            <p className="text-gray-400 mb-6">
              Location: Newtownmountkennedy, Co. Wicklow, Ireland
            </p>
          </div>

          <div className="text-center mt-10">
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Request a Quotation or Technical Selection
            </h2>
            <p className="text-gray-400 mt-3">
              Tell us about your application and operating requirements.
            </p>
          </div>

          <form
            action="https://api.web3forms.com/submit"
            method="POST"
            className="mt-8 max-w-xl mx-auto text-left"
          >
            <input type="hidden" name="access_key" value="e03d7d9e-dae5-4631-a549-b15e9e45c508" />
            <input type="hidden" name="subject" value="New Quotation Enquiry - TechnoCore" />
            <input type="hidden" name="from_name" value="TechnoCore Website" />
            <input type="hidden" name="redirect" value="https://www.technocore.ie/thanks" />
            <input
              type="checkbox"
              name="botcheck"
              style={{ display: "none" }}
              tabIndex={-1}
              autoComplete="off"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-gray-300 mb-1 text-sm">
                  Name
                </label>
                <input
                  id="name"
                  name="name" 
                  required
                  autoComplete="name"
                  className="w-full px-4 py-2 rounded bg-gray-800 text-white border border-green-500"
                />
              </div>
              <div>
                <label htmlFor="company" className="block text-gray-300 mb-1 text-sm">
                  Company
                </label>
                <input
                  id="company"
                  name="company" 
                  autoComplete="organization"
                  className="w-full px-4 py-2 rounded bg-gray-800 text-white border border-green-500"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-gray-300 mb-1 text-sm">
                  Email
                </label>
                <input
                  id="email"
                  name="email" 
                  type="email"
                  required
                  autoComplete="email"
                  className="w-full px-4 py-2 rounded bg-gray-800 text-white border border-green-500"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-gray-300 mb-1 text-sm">
                  Phone
                </label>
                <input
                  id="phone"
                  name="phone" 
                  type="tel"
                  autoComplete="tel"
                  className="w-full px-4 py-2 rounded bg-gray-800 text-white border border-green-500"
                />
              </div>
              <div>
                <label htmlFor="flow" className="block text-gray-300 mb-1 text-sm">
                  Required Flow
                </label>
                <input
                  id="flow"
                  name="flow" 
                  placeholder="e.g. 500 Nm³/h"
                  className="w-full px-4 py-2 rounded bg-gray-800 text-white border border-green-500"
                />
              </div>
              <div>
                <label htmlFor="pressure" className="block text-gray-300 mb-1 text-sm">
                  Operating Pressure
                </label>
                <input
                  id="pressure"
                  name="pressure" 
                  placeholder="e.g. 7 bar"
                  className="w-full px-4 py-2 rounded bg-gray-800 text-white border border-green-500"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="requirement" className="block text-gray-300 mb-1 text-sm">
                  Interested in
                </label>
                <select
                  id="requirement"
                  name="requirement"
                  className="w-full px-4 py-2 rounded bg-gray-800 text-white border border-green-500"
                >
                  <option>Air Compressor (Piston)</option>
                  <option>Air Compressor (Screw)</option>
                  <option>Oil-Free Compressor</option>
                  <option>Complete Compressed Air Treatment System</option>
                  <option>Refrigerated Air Dryer</option>
                  <option>Adsorption / Desiccant Air Dryer</option>
                  <option>Compressed Air Filtration</option>
                  <option>Nitrogen Generator</option>
                  <option>Oxygen Generator</option>
                  <option>Paint Booth Air Preparation</option>
                  <option>Chiller / Turnkey Package</option>
                  <option>Not Sure - Technical Selection Required</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="message" className="block text-gray-300 mb-1 text-sm">
                  Application / Requirements
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  placeholder="Please include application, flow, pressure, supply voltage, required pressure dew point or air quality if known."
                  className="w-full px-4 py-2 rounded bg-gray-800 text-white border border-green-500"
                />
              </div>
            </div>

            <p className="text-xs text-gray-400 mt-5 leading-relaxed">
              By submitting this form, you acknowledge that TechnoCore Limited will
              process the information you provide for the purpose of responding to your
              enquiry and providing requested technical or commercial information.
              Please read our{" "}
              <Link href="/privacy-policy" className="text-green-400 underline hover:text-green-300">
                Privacy Policy
              </Link>{" "}
              for more information about how personal data is processed.
            </p>

            <button
              type="submit"
              className="mt-6 bg-green-500 hover:bg-green-600 text-black font-semibold px-6 py-3 rounded"
            >
              Send Technical Enquiry
            </button>
          </form>

          {/* Backup contact methods */}
          <div className="mt-10 border border-green-500/40 rounded-lg p-5 text-center">
            <p className="text-gray-200 text-sm font-semibold">Having trouble submitting the form?</p>
            <p className="text-gray-400 text-sm mt-1">You can contact us directly:</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
              <a
                href="mailto:sales@technocore.ie?subject=TechnoCore%20Quotation%20Enquiry"
                className="inline-flex items-center justify-center rounded border border-green-500 px-4 py-3 text-green-400 font-semibold hover:bg-green-500 hover:text-black transition"
              >
                Email Us Directly
              </a>
              <a
                href="tel:+353874386157"
                className="inline-flex items-center justify-center rounded border border-green-500 px-4 py-3 text-green-400 font-semibold hover:bg-green-500 hover:text-black transition"
              >
                Call TechnoCore
              </a>
            </div>

            <p className="text-gray-400 text-xs mt-3">sales@technocore.ie · +353 87 438 6157</p>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
