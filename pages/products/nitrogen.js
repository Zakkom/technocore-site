import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import SiteLayout from "../../components/SiteLayout";
import IrelandCoverage from "../../components/IrelandCoverage";

const applications = [
  {
    name: "Laser Cutting",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M4 20 14 10M14 10l-1-5 6 6-5-1Z" />
        <path d="M4 4h5M4 8h3M16 16l4 4M15 20h5" />
      </svg>
    ),
  },
  {
    name: "Food & Beverage",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M7 3v7M4 3v4a3 3 0 0 0 6 0V3M7 10v11" />
        <path d="M17 3c-2 2-3 5-3 8 0 2 1 3 3 3v7M17 3v18" />
      </svg>
    ),
  },
  {
    name: "Pharmaceutical",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M8.5 3.5a4.95 4.95 0 0 1 7 7l-5 5a4.95 4.95 0 0 1-7-7l5-5Z" />
        <path d="m6 11 7 7" />
      </svg>
    ),
  },
  {
    name: "Electronics",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="7" y="7" width="10" height="10" rx="1" />
        <path d="M9 1v3M12 1v3M15 1v3M9 20v3M12 20v3M15 20v3" />
        <path d="M1 9h3M1 12h3M1 15h3M20 9h3M20 12h3M20 15h3" />
      </svg>
    ),
  },
  {
    name: "Chemical & Process",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3" />
        <path d="M7 16h10" />
      </svg>
    ),
  },
  {
    name: "Metal Processing",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M4 20h16M6 20V9l4-3v14M14 20V4h4v16" />
        <path d="M7 12h2M7 15h2M15 8h2M15 11h2" />
      </svg>
    ),
  },
  {
    name: "Inerting & Blanketing",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="5" y="3" width="14" height="18" rx="3" />
        <path d="M8 8h8M8 12h8M8 16h5" />
      </svg>
    ),
  },
  {
    name: "Laboratories",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M9 3h6M10 3v7l-5 8a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-8V3" />
        <path d="M8 15h8" />
      </svg>
    ),
  },
];

// Standard/optional equipment lists for the N-GEN PSA nitrogen generator range,
// sourced from the OMEGA AIR N-GEN product data sheet (N-GEN 03-300 v4.0).
const standardEquipment = [
  "Set of external feed air filters",
  "Adsorber vessels in carbon steel",
  "Long-life pneumatic and solenoid valves",
  "Internal piping & fittings, zinc-plated carbon steel",
  "Product pressure transmitter",
  "SIEMENS PLC control system (Profinet / Modbus TCP/IP or web server access)",
];

const optionalEquipment = [
  "Oxygen analyser",
  "Electronic product flow meter",
  "Feed air / product moisture analyser",
  "Feed air pressure transmitter",
  "Feed air / product temperature transmitters",
  '4" or 7" touch screen display',
  "Off-specs valve",
  "Multi-purity kit",
  "Nitrogen sterile filters",
  "Nitrogen booster",
  "Nitrogen cylinder filling system",
];

// FAQ content lives in one place and drives BOTH the on-page FAQ block
// and the FAQPage structured data below, so the two can never drift apart.
const faqs = [
  {
    q: "What is an on-site nitrogen generator?",
    a: "An on-site nitrogen generator separates nitrogen from compressed air so nitrogen can be produced directly at your facility instead of being supplied entirely by cylinders or bulk deliveries.",
  },
  {
    q: "What nitrogen purity do I need?",
    a: "The required purity depends on the application. TechnoCore nitrogen systems can be configured from general-purpose purity levels up to 99.999% N2. Higher purity is not automatically better, because increasing purity affects generator capacity and energy consumption, so the system should be sized around the actual process requirement.",
  },
  {
    q: "What is the difference between PSA and membrane nitrogen generation?",
    a: "PSA technology is commonly selected for applications requiring higher nitrogen purity, while membrane systems can be attractive for applications requiring moderate purity with a compact and simple configuration.",
  },
  {
    q: "Can a nitrogen generator replace cylinders?",
    a: "In many applications, yes. The technical and financial suitability depends on nitrogen consumption, operating hours, required purity, pressure and current gas supply costs.",
  },
  {
    q: "How much does an industrial nitrogen generator cost in Ireland?",
    a: "Pricing depends on required flow rate, purity, operating pressure and system configuration (standalone generator, skid package or containerised unit). Send us your current nitrogen consumption and required purity and we can provide a system proposal with pricing for your application.",
  },
  {
    q: "Can TechnoCore supply the compressor and air treatment equipment as well?",
    a: "Yes. A nitrogen system can be configured with compressed air generation, dryers, filtration, receivers, nitrogen generation, monitoring and other required equipment.",
  },
  {
    q: "Do you supply PSA nitrogen generators throughout Ireland?",
    a: "Yes. TechnoCore supplies on-site nitrogen generation systems for industrial customers across Ireland. We can assess flow, purity, pressure, compressed air treatment and installation requirements before preparing a project quotation.",
  },
  {
    q: "What compressed air quality does a PSA nitrogen generator need?",
    a: "Feed-air quality depends on the selected generator and its manufacturer's requirements. Dryers and filtration are selected to control moisture, oil and particles; TechnoCore can specify the complete air preparation package alongside the nitrogen generator.",
  },
  {
    q: "Is TechnoCore a nitrogen generator manufacturer?",
    a: "TechnoCore is an Irish supplier and system integrator. We supply OMEGA AIR N-GEN PSA nitrogen generators and engineer the surrounding compressed air, treatment, storage and installation, so you deal with one company for sizing, quotation and delivery.",
  },
  {
    q: "Can the system be installed outdoors?",
    a: "Where required, nitrogen generation equipment can be supplied as a packaged or containerised solution suitable for an external installation, subject to project requirements.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

// Service (not Product) is the correct schema type here: TechnoCore engineers
// custom systems per project rather than selling a fixed-price catalogue item,
// and Service does not require a price to be valid structured data.
const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "On-Site Nitrogen Generation Systems",
  name: "On-Site Nitrogen Generation Systems",
  description:
    "Engineered PSA and membrane nitrogen generation systems, from standalone generators to complete skid and containerised packages, with purity up to 99.999% N2. Systems are sized and quoted individually per project.",
  provider: {
    "@type": "Organization",
    name: "TechnoCore",
    url: "https://www.technocore.ie",
  },
  areaServed: {
    "@type": "Country",
    name: "Ireland",
  },
  url: "https://www.technocore.ie/products/nitrogen",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.technocore.ie/" },
    { "@type": "ListItem", position: 2, name: "Products", item: "https://www.technocore.ie/products" },
    { "@type": "ListItem", position: 3, name: "Nitrogen Generators", item: "https://www.technocore.ie/products/nitrogen" },
  ],
};

function NitrogenQuoteLink({ children = "Request a Quote", className = "" }) {
  return (
    <Link
      href="/contact"
      className={`inline-flex items-center justify-center rounded-lg bg-green-500 px-6 py-3 font-semibold text-black transition hover:bg-green-400 ${className}`}
    >
      {children}
    </Link>
  );
}

export default function NitrogenPage() {
  return (
    <SiteLayout>
      <Head>
        <title>
          Nitrogen Generators Ireland | PSA & Membrane N₂ | TechnoCore
        </title>

        <meta
          name="description"
          content="Industrial nitrogen generators in Ireland: PSA and membrane systems, purity up to 99.999% N₂, complete skids and containerised units. Send your flow and purity for a quotation."
        />

        <link
          rel="canonical"
          href="https://www.technocore.ie/products/nitrogen"
        />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="Nitrogen Generators Ireland | PSA & Membrane N₂ | TechnoCore"
        />
        <meta
          property="og:description"
          content="Industrial nitrogen generators in Ireland: PSA and membrane systems, purity up to 99.999% N₂, complete skids and containerised units. Send your flow and purity for a quotation."
        />
        <meta
          property="og:url"
          content="https://www.technocore.ie/products/nitrogen"
        />
        <meta
          property="og:image"
          content="https://www.technocore.ie/images/nitrogen-hero.png"
        />

        {/* Twitter Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Nitrogen Generators Ireland | PSA & Membrane N₂ | TechnoCore"
        />
        <meta
          name="twitter:description"
          content="Industrial PSA and membrane nitrogen generators in Ireland, purity up to 99.999% N₂. On-site N₂ skids and containerised systems. Request a quotation."
        />
        <meta
          name="twitter:image"
          content="https://www.technocore.ie/images/nitrogen-hero.png"
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
      </Head>

      {/* HERO */}
      <section className="relative min-h-[560px] flex items-center overflow-hidden border-b border-gray-800">
        <Image
          src="/images/nitrogen-hero.png"
          alt="Industrial on-site nitrogen generation system"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/70 to-black/20" />

        <div className="relative max-w-7xl mx-auto px-6 py-24 w-full">
          <div className="max-w-3xl">
            <p className="text-green-400 font-semibold uppercase tracking-[0.2em] text-sm">
              On-Site Nitrogen Generation
            </p>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight mt-4">
              Nitrogen Generators
              <span className="block text-green-400">
                in Ireland
              </span>
            </h1>

            <p className="text-gray-200 text-lg md:text-xl leading-relaxed mt-6 max-w-2xl">
              Generate nitrogen directly at your facility and reduce dependence
              on cylinders, bundles and bulk liquid nitrogen deliveries.
              TechnoCore supplies industrial nitrogen generators for Irish
              manufacturers: engineered PSA nitrogen generators and membrane
              nitrogen gas generators with purity up to 99.999% N2, from a
              standalone unit to a complete skid or containerised system.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <Link
                href="/contact"
                className="bg-green-500 hover:bg-green-400 text-black px-7 py-3 rounded-lg font-semibold transition"
              >
                Request Nitrogen System Quote
              </Link>

              <a
                href="tel:+353874386157"
                className="border border-green-500 text-green-400 hover:bg-green-500 hover:text-black px-7 py-3 rounded-lg font-semibold transition"
              >
                Call +353 87 438 6157
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      {/* LASER CUTTING PROMO */}
      <section className="bg-[#0b6b45] text-white">
        <div className="max-w-7xl mx-auto px-6 py-8 grid md:grid-cols-[1fr_auto] gap-6 items-center">
          <div>
            <p className="text-green-100 text-xs font-bold tracking-[0.2em] uppercase">
              Laser cutting
            </p>
            <p className="text-xl md:text-2xl font-semibold mt-2">
              Paying for nitrogen cylinders? Calculate what an on-site generator saves.
            </p>
            <p className="text-green-50 mt-2">
              Purity by material, nozzle flow table and a cylinder vs generator cost calculator.
            </p>
          </div>
          <Link
            href="/products/nitrogen/laser-cutting#calculator"
            className="inline-flex justify-center bg-white text-[#0b6b45] font-bold px-8 py-4 hover:bg-green-50 transition whitespace-nowrap"
          >
            Nitrogen for laser cutting →
          </Link>
        </div>
      </section>

      <section className="bg-black py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <p className="text-green-400 uppercase tracking-wider font-semibold text-sm">
              Industrial Nitrogen Supply
            </p>

            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              Produce Nitrogen Where You Need It
            </h2>

            <p className="text-gray-300 mt-6 text-lg leading-relaxed">
              An on-site nitrogen generator separates nitrogen from compressed
              air and provides a continuous supply at the required flow,
              pressure and purity. The system can be engineered around your
              actual process demand rather than relying on repeated gas
              deliveries.
            </p>

            <p className="text-gray-400 mt-4 leading-relaxed">
              TechnoCore supplies the OMEGA AIR N-GEN PSA nitrogen generator
              range across Ireland, from compact single units to large
              industrial installations. We also size complete nitrogen generation
              systems for laser cutting, food processing and other industrial
              applications, including compressed air treatment and storage.
              Send your required flow, purity and pressure and we will propose
              a suitable nitrogen generator and a project price.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {[
              {
                number: "01",
                title: "Reduce Delivered Gas Costs",
                text: "Reduce dependence on cylinders, bundles and external nitrogen deliveries by producing gas directly on site.",
              },
              {
                number: "02",
                title: "Continuous Availability",
                text: "Maintain nitrogen production according to your process demand without managing frequent cylinder replacement.",
              },
              {
                number: "03",
                title: "Engineered for Your Process",
                text: "Flow, purity, pressure, storage and treatment equipment are selected around the actual application.",
              },
            ].map((item) => (
              <div
                key={item.number}
                className="border border-gray-800 rounded-2xl p-7 bg-[#081115] hover:border-green-500 transition"
              >
                <div className="text-green-400 text-3xl font-bold">
                  {item.number}
                </div>

                <h3 className="text-xl font-semibold mt-4">{item.title}</h3>

                <p className="text-gray-400 mt-3 leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PSA VS MEMBRANE IMAGE */}
      <section className="relative h-[360px] md:h-[520px] overflow-hidden border-y border-gray-800">
        <Image
          src="/images/nitrogen-psa-membrane.png"
          alt="PSA and membrane nitrogen generation technologies"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/30 to-black/20" />

        <div className="relative max-w-7xl mx-auto px-6 h-full flex items-center">
          <div className="max-w-xl">
            <p className="text-green-400 uppercase tracking-wider font-semibold text-sm">
              Nitrogen Generation Technologies
            </p>

            <h2 className="text-3xl md:text-5xl font-bold mt-3">
              PSA or Membrane?
            </h2>

            <p className="text-gray-200 mt-5 text-lg leading-relaxed">
              The correct technology depends on nitrogen purity, required flow,
              operating pressure and the application itself.
            </p>
          </div>
        </div>
      </section>

      {/* PSA VS MEMBRANE DETAILS */}
      <section className="bg-[#05090b] py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="border border-gray-800 rounded-2xl p-8 bg-black hover:border-green-500 transition">
              <div className="inline-flex border border-green-500/40 bg-green-500/10 text-green-400 rounded-full px-4 py-1 text-sm font-semibold">
                PSA Technology
              </div>

              <h3 className="text-2xl font-bold mt-5">
                PSA Nitrogen Generators
              </h3>

              <p className="text-gray-300 mt-4 leading-relaxed">
                Pressure Swing Adsorption systems use carbon molecular sieve
                technology to separate oxygen from compressed air and produce
                high-purity nitrogen, up to 99.999% N2 depending on system
                configuration.
              </p>

              <ul className="text-gray-300 mt-6 space-y-3">
                <li>✓ High nitrogen purity capability</li>
                <li>✓ Suitable for continuous industrial production</li>
                <li>✓ Automatic operation</li>
                <li>✓ Modular system design</li>
                <li>✓ Suitable for demanding process applications</li>
              </ul>

              <NitrogenQuoteLink className="mt-6">Request PSA Generator Quote</NitrogenQuoteLink>

              <p className="text-green-400 font-semibold mt-7">
                Typical applications
              </p>

              <p className="text-gray-400 mt-2">
                Laser cutting, food packaging, pharmaceutical, electronics,
                inerting, chemical and process industries.
              </p>

              <Link
                href="/products/nitrogen/laser-cutting"
                className="inline-block mt-3 text-green-400 hover:text-green-300 font-semibold"
              >
                Nitrogen for laser cutting: purity, flow and cost calculator →
              </Link>
            </div>

            <div className="border border-gray-800 rounded-2xl p-8 bg-black hover:border-green-500 transition">
              <div className="inline-flex border border-green-500/40 bg-green-500/10 text-green-400 rounded-full px-4 py-1 text-sm font-semibold">
                Membrane Technology
              </div>

              <h3 className="text-2xl font-bold mt-5">
                Membrane Nitrogen Generators
              </h3>

              <p className="text-gray-300 mt-4 leading-relaxed">
                Membrane systems separate gases according to their different
                permeation rates through hollow-fibre membranes and can provide
                a compact and simple nitrogen supply.
              </p>

              <ul className="text-gray-300 mt-6 space-y-3">
                <li>✓ Compact design</li>
                <li>✓ No moving parts in the membrane module</li>
                <li>✓ Fast start-up</li>
                <li>✓ Suitable for moderate purity requirements</li>
                <li>✓ Simple continuous operation</li>
              </ul>

              <NitrogenQuoteLink className="mt-6">Request Membrane System Quote</NitrogenQuoteLink>

              <p className="text-green-400 font-semibold mt-7">
                Typical applications
              </p>

              <p className="text-gray-400 mt-2">
                Inerting, blanketing, storage protection and industrial
                applications where ultra-high nitrogen purity is not required.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ENGINEERING DATA */}
      <section
        id="engineering-data"
        className="relative overflow-hidden bg-[#032015] text-white"
      >
        <div
          className="absolute inset-0 opacity-[0.09]"
          style={{
            backgroundImage:
              "repeating-radial-gradient(ellipse at bottom right, transparent 0, transparent 28px, #22c55e 29px, transparent 30px)",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 lg:py-20">
          <p className="text-green-400 text-xs font-bold tracking-[0.2em] uppercase">
            Engineering Data
          </p>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mt-3">
            Technical performance
            <span className="block text-green-400">
              & system configuration.
            </span>
          </h2>

          <p className="text-gray-300 leading-relaxed mt-5 max-w-2xl">
            TechnoCore supplies the OMEGA AIR N-GEN PSA nitrogen generator
            range, selected around the required nitrogen purity, flow rate and
            operating pressure. The N-GEN range covers 03 to 300 models,
            scaling from compact single-column systems to large industrial
            installations.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#87a095] mt-10 border border-[#87a095]">
            <div className="bg-[#eef3ef] text-black p-7">
              <p className="text-green-700 text-4xl font-bold">97–99.999%</p>
              <p className="font-bold mt-3">Nitrogen purity</p>
              <p className="text-gray-600 text-sm mt-1">
                Model and configuration dependent
              </p>
            </div>

            <div className="bg-[#eef3ef] text-black p-7">
              <p className="text-green-700 text-4xl font-bold">0.9–535</p>
              <p className="font-bold mt-3">N₂ flow range</p>
              <p className="text-gray-600 text-sm mt-1">
                Nm³/h, model dependent
              </p>
            </div>

            <div className="bg-[#eef3ef] text-black p-7">
              <p className="text-green-700 text-4xl font-bold">6–10</p>
              <p className="font-bold mt-3">Operating pressure</p>
              <p className="text-gray-600 text-sm mt-1">barg</p>
            </div>

            <div className="bg-[#eef3ef] text-black p-7">
              <p className="text-green-700 text-4xl font-bold">&lt; −45°C</p>
              <p className="font-bold mt-3">Dew point</p>
              <p className="text-gray-600 text-sm mt-1">At ambient pressure</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-[0.72fr_1.28fr] gap-5 mt-5">
            <div className="bg-[#d8dfda] text-black p-7 md:p-8">
              <p className="text-green-700 text-xs font-bold tracking-[0.18em] uppercase">
                Operating Conditions
              </p>

              <h3 className="text-2xl font-bold mt-2">
                Industrial operating range.
              </h3>

              <div className="mt-6 border-t border-[#a8b4ab]">
                {[
                  ["Inlet temperature range", "10 – 55 °C"],
                  ["Power consumption", "< 60 W"],
                  ["Sound level", "Up to 90 dB(A)"],
                  ["Protection class", "IP 54"],
                  ["Compressed air quality (inlet)", "ISO 8573-1 Class 1.4.1"],
                  ["Control system", "SIEMENS PLC"],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex justify-between gap-6 py-3.5 border-b border-[#a8b4ab]"
                  >
                    <span className="text-gray-700 text-sm">{label}</span>
                    <span className="font-bold text-sm text-right">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#02130d] border border-green-900/60 p-7 md:p-8">
              <p className="text-green-400 text-xs font-bold tracking-[0.18em] uppercase">
                Equipment Configuration
              </p>

              <h3 className="text-2xl font-bold mt-2">
                Standard & optional equipment.
              </h3>

              <div className="grid md:grid-cols-2 gap-8 mt-7">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-green-400 font-bold">+</span>
                    <p className="text-green-400 text-xs font-bold tracking-[0.15em] uppercase">
                      Standard
                    </p>
                  </div>

                  {standardEquipment.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 py-2 border-b border-white/10"
                    >
                      <div className="w-4 h-4 mt-[2px] flex items-center justify-center rounded-full bg-green-500 flex-shrink-0">
                        <svg
                          viewBox="0 0 20 20"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          className="w-3 h-3 text-black"
                        >
                          <path d="m4 10 4 4 8-8" />
                        </svg>
                      </div>

                      <span className="text-gray-200 text-sm">{item}</span>
                    </div>
                  ))}
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-green-400 font-bold">+</span>
                    <p className="text-green-400 text-xs font-bold tracking-[0.15em] uppercase">
                      Optional
                    </p>
                  </div>

                  {optionalEquipment.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 py-2 border-b border-white/10"
                    >
                      <span className="w-4 h-4 mt-[2px] rounded-full border border-green-400 flex-shrink-0" />

                      <span className="text-gray-300 text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap gap-4">
            <NitrogenQuoteLink>Request Technical Quotation</NitrogenQuoteLink>
            <a href="#system-sizing" className="inline-flex items-center rounded-lg border border-green-500 px-6 py-3 font-semibold text-green-400 transition hover:bg-green-500 hover:text-black">
              See Sizing Requirements
            </a>
          </div>

          <p className="text-gray-500 text-xs mt-4">
            Published performance values are indicative for the OMEGA AIR N-GEN range
            and refer to inlet temperature 30°C at 7.5 barg operating pressure,
            ±5%, unless otherwise specified. Capacity, purity and feed-air requirements
            must be confirmed against the selected model's current datasheet before quotation.
          </p>
        </div>
      </section>

      {/* COMPLETE SYSTEM IMAGE */}
      <section className="relative h-[380px] md:h-[540px] overflow-hidden border-y border-gray-800">
        <Image
          src="/images/nitrogen-complete-system.png"
          alt="Complete industrial nitrogen generation system with air treatment and storage"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/45 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-6 h-full flex items-center">
          <div className="max-w-xl">
            <p className="text-green-400 uppercase tracking-wider font-semibold text-sm">
              Complete Nitrogen Systems
            </p>

            <h2 className="text-3xl md:text-5xl font-bold mt-3">
              More Than Just a Nitrogen Generator
            </h2>

            <p className="text-gray-200 mt-5 text-lg leading-relaxed">
              A reliable installation combines compressed air preparation,
              nitrogen generation, storage, pressure control and monitoring as
              one engineered system.
            </p>
          </div>
        </div>
      </section>

      {/* SUPPLY OPTIONS */}
      <section className="bg-black py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-green-400 uppercase tracking-wider font-semibold text-sm">
              System Configuration
            </p>

            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              From Standalone Generator to Complete Station
            </h2>

            <p className="text-gray-400 mt-5 leading-relaxed">
              TechnoCore can supply individual nitrogen-generation equipment or
              complete packaged systems depending on the project.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-7 mt-12">
            {/* Standalone */}
            <div className="border border-gray-800 rounded-2xl overflow-hidden bg-[#081115] hover:border-green-500 transition">
              <div className="relative h-64 bg-white overflow-hidden">
                <Image
                  src="/images/n2-generator.jpg"
                  alt="Standalone industrial nitrogen generator"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-contain p-4"
                />
              </div>

              <div className="p-7">
                <p className="text-green-400 font-semibold text-sm uppercase tracking-wider">
                  Option 01
                </p>

                <h3 className="text-2xl font-bold mt-2">
                  Standalone Generator
                </h3>

                <p className="text-gray-400 mt-4 leading-relaxed">
                  Nitrogen generator integrated into an existing compressed air
                  system when suitable air quality, capacity and pressure are
                  already available.
                </p>
                <NitrogenQuoteLink className="mt-6">Quote Standalone Generator</NitrogenQuoteLink>
              </div>
            </div>

            {/* Skid */}
            <div className="border border-gray-800 rounded-2xl overflow-hidden bg-[#081115] hover:border-green-500 transition">
              <div className="relative h-64 bg-white overflow-hidden flex items-center justify-center">
                <Image
                  src="/images/nitrogen-skid.jpg"
                  alt="Complete skid mounted nitrogen generation system"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-contain p-4"
                />
              </div>

              <div className="p-7">
                <p className="text-green-400 font-semibold text-sm uppercase tracking-wider">
                  Option 02
                </p>

                <h3 className="text-2xl font-bold mt-2">
                  Complete N₂ Skid
                </h3>

                <p className="text-gray-400 mt-4 leading-relaxed">
                  Integrated package including compressed air preparation,
                  nitrogen generation, storage and associated control equipment
                  on a compact engineered skid.
                </p>
                <NitrogenQuoteLink className="mt-6">Quote Complete N₂ Skid</NitrogenQuoteLink>
              </div>
            </div>

            {/* BOX */}
            <div className="border border-gray-800 rounded-2xl overflow-hidden bg-[#081115] hover:border-green-500 transition">
              <div className="relative h-64 bg-white overflow-hidden">
                <Image
                  src="/images/n2-box-unit.jpg"
                  alt="Containerised outdoor nitrogen generation station"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-contain p-4"
                />
              </div>

              <div className="p-7">
                <p className="text-green-400 font-semibold text-sm uppercase tracking-wider">
                  Option 03
                </p>

                <h3 className="text-2xl font-bold mt-2">
                  Containerised N₂ System
                </h3>

                <p className="text-gray-400 mt-4 leading-relaxed">
                  Complete packaged nitrogen station for projects where the
                  equipment needs to be located externally or supplied as a
                  ready-to-install modular solution.
                </p>
                <NitrogenQuoteLink className="mt-6">Quote Containerised System</NitrogenQuoteLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SYSTEM FLOW */}
      <section className="bg-[#05090b] py-20 px-6 border-y border-gray-800">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-green-400 uppercase tracking-wider font-semibold text-sm">
            Complete System Design
          </p>

          <h2 className="text-3xl md:text-4xl font-bold mt-3">
            From Compressed Air to Nitrogen Supply
          </h2>

          <div className="grid md:grid-cols-5 gap-4 mt-12">
            {[
              "Air Compressor",
              "Dryer & Filtration",
              "Nitrogen Generator",
              "N₂ Receiver",
              "Process Supply",
            ].map((item, index) => (
              <div key={item} className="relative">
                <div className="border border-gray-800 bg-black rounded-xl p-5 h-full">
                  <div className="text-green-400 font-bold text-xl">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <p className="text-gray-200 font-semibold mt-3">{item}</p>
                </div>

                {index < 4 && (
                  <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 text-green-400 z-10">
                    →
                  </div>
                )}
              </div>
            ))}
          </div>

          <p className="text-gray-400 max-w-3xl mx-auto mt-8 leading-relaxed">
            Depending on the application, the system can also include pressure
            boosters, additional receivers, gas analysis, dew point monitoring,
            flow measurement and cylinder filling equipment.
          </p>
        </div>
      </section>

      {/* APPLICATIONS IMAGE */}
      <section className="relative h-[360px] md:h-[520px] overflow-hidden border-y border-gray-800">
        <Image
          src="/images/nitrogen-applications.png"
          alt="Industrial applications for on-site nitrogen generation"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/25 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-6 h-full flex items-center">
          <div className="max-w-xl">
            <p className="text-green-400 uppercase tracking-wider font-semibold text-sm">
              Industrial Applications
            </p>

            <h2 className="text-3xl md:text-5xl font-bold mt-3">
              Nitrogen Across Industry
            </h2>

            <p className="text-gray-200 mt-5 text-lg leading-relaxed">
              On-site nitrogen generation can support production, inerting,
              packaging, processing and protection across a wide range of
              industrial sectors.
            </p>
          </div>
        </div>
      </section>

      {/* APPLICATION CARDS */}
      <section className="bg-black py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {applications.map((application) => (
              <div
                key={application.name}
                className="group border border-gray-800 bg-[#081115] rounded-xl p-6 text-center hover:border-green-500 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="mx-auto w-12 h-12 text-green-400 group-hover:text-green-300 transition-colors">
                  {application.icon}
                </div>

                <p className="text-gray-200 font-semibold mt-4">
                  {application.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SELECTION */}
      <section id="system-sizing" className="bg-[#05090b] py-20 px-6 border-y border-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-14 items-start">
            <div>
              <p className="text-green-400 uppercase tracking-wider font-semibold text-sm">
                System Sizing
              </p>

              <h2 className="text-3xl md:text-4xl font-bold mt-3">
                What We Need to Size Your Nitrogen System
              </h2>

              <p className="text-gray-300 mt-5 leading-relaxed">
                Nitrogen generation should be selected from the actual process
                requirement. Providing a few basic parameters allows us to
                evaluate generator size, system configuration and indicative
                pricing.
              </p>
            </div>

            <div className="border border-gray-800 bg-black rounded-2xl p-8">
              <div className="space-y-5">
                {[
                  ["Required flow", "Nm³/h, SCFH or current consumption"],
                  ["Nitrogen purity", "Required N₂ concentration, up to 99.999%"],
                  ["Outlet pressure", "Required process pressure"],
                  ["Application", "How nitrogen is being used"],
                  [
                    "Operating profile",
                    "Continuous, intermittent or peak demand",
                  ],
                  [
                    "Current supply",
                    "Cylinders, bundles, liquid nitrogen or existing generator",
                  ],
                ].map(([title, text]) => (
                  <div
                    key={title}
                    className="border-b border-gray-800 pb-4 last:border-0 last:pb-0"
                  >
                    <p className="text-green-400 font-semibold">{title}</p>
                    <p className="text-gray-400 mt-1">{text}</p>
                  </div>
                ))}
              </div>

              <Link
                href="/contact"
                className="inline-block mt-8 bg-green-500 hover:bg-green-400 text-black px-6 py-3 rounded-lg font-semibold transition"
              >
                Send Your Nitrogen Requirements
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ENGINEERING */}
      <section className="bg-black py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <p className="text-green-400 uppercase tracking-wider font-semibold text-sm">
                TechnoCore Engineering
              </p>

              <h2 className="text-3xl md:text-4xl font-bold mt-3">
                Designed Around the Complete Process
              </h2>
            </div>

            <div className="text-gray-300 leading-relaxed space-y-4">
              <p>
                The nitrogen generator is only one part of the installation.
                Compressor capacity, inlet air quality, pressure dew point,
                filtration, storage, pressure stability and process demand all
                affect system performance.
              </p>

              <p>
                TechnoCore can help evaluate the complete system and supply the
                required compressed air treatment and nitrogen generation
                equipment as one engineered solution.
              </p>

              <Link
                href="/compressed-air-treatment-ireland"
                className="inline-block text-green-400 hover:text-green-300 font-semibold mt-2"
              >
                Explore Compressed Air Treatment →
              </Link>
              <p className="mt-4 text-gray-300">
                For nitrogen generation, correctly sized compressed air dryers and
                filtration help protect the generator and maintain feed-air quality.
              </p>
              <Link
                href="/products/air-dryers"
                className="inline-block text-green-400 hover:text-green-300 font-semibold mt-2"
              >
                Explore Industrial Air Dryers →
              </Link>
              <p className="mt-6 text-gray-300">
                Related equipment for a complete nitrogen installation:
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-2 mt-2">
                <Link href="/products/compressors" className="text-green-400 hover:text-green-300 font-semibold">
                  Air Compressors →
                </Link>
                <Link href="/products/filtration" className="text-green-400 hover:text-green-300 font-semibold">
                  Compressed Air Filtration →
                </Link>
                <Link href="/products/oxygen" className="text-green-400 hover:text-green-300 font-semibold">
                  Oxygen Generators →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRICE */}
      <section id="nitrogen-generator-price" className="bg-black py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-green-400 uppercase tracking-wider font-semibold text-sm">
            Nitrogen Generator Price
          </p>

          <h2 className="text-3xl md:text-4xl font-bold mt-3">
            What Determines the Price of an Industrial Nitrogen Generator
          </h2>

          <p className="text-gray-300 mt-5 leading-relaxed max-w-3xl">
            There is no single list price: a nitrogen generator is sized around
            your process, so the cost follows the technical requirement. These
            are the factors that move the price most, and the information we
            need to quote.
          </p>

          <div className="grid md:grid-cols-2 gap-5 mt-10">
            {[
              ["Flow rate", "Higher Nm³/h means larger vessels and more compressed air."],
              ["Nitrogen purity", "Higher purity needs more air per m³ of nitrogen, so the generator and compressor are larger."],
              ["Outlet pressure", "Process pressure above the generator output may need a nitrogen booster."],
              ["Compressed air supply", "Existing compressor capacity, dryer and filtration can reduce the scope, or must be added."],
              ["Configuration", "Standalone generator, complete skid or containerised outdoor station."],
              ["Options", "Analysers, flow meters, receivers, sterile filters and cylinder filling."],
            ].map(([title, text]) => (
              <div key={title} className="border border-gray-800 bg-[#081115] rounded-xl p-6">
                <p className="text-green-400 font-semibold">{title}</p>
                <p className="text-gray-400 mt-2 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>

          <p className="text-gray-300 mt-8 leading-relaxed max-w-3xl">
            Compare this with your current cost of cylinders, bundles or liquid
            nitrogen deliveries: for steady consumption an on-site generator is
            often assessed on payback time. Send us your annual nitrogen spend
            and we will include that comparison in the proposal.
          </p>

          <NitrogenQuoteLink className="mt-6">Get a Nitrogen Generator Price</NitrogenQuoteLink>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#05090b] py-20 px-6 border-y border-gray-800">
        <div className="max-w-4xl mx-auto">
          <div className="text-center">
            <p className="text-green-400 uppercase tracking-wider font-semibold text-sm">
              FAQ
            </p>

            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              Nitrogen Generator Questions
            </h2>
          </div>

          <div className="mt-12 space-y-5">
            {faqs.map((item) => (
              <div
                key={item.q}
                className="border border-gray-800 bg-black rounded-xl p-6"
              >
                <h3 className="text-lg font-semibold text-white">{item.q}</h3>

                <p className="text-gray-400 mt-3 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IRELAND COVERAGE */}
      <IrelandCoverage product="on-site nitrogen generation systems" />

      {/* FINAL CTA */}
      <section className="bg-black py-20 px-6">
        <div className="max-w-5xl mx-auto border border-green-500/40 bg-[#081115] rounded-3xl p-8 md:p-12 text-center">
          <p className="text-green-400 uppercase tracking-wider font-semibold text-sm">
            Nitrogen Generation Ireland
          </p>

          <h2 className="text-3xl md:text-4xl font-bold mt-3">
            Looking to Reduce Your Nitrogen Supply Costs?
          </h2>

          <p className="text-gray-300 max-w-2xl mx-auto mt-5 leading-relaxed">
            Send us your current nitrogen consumption, required purity, flow
            and pressure. We can evaluate the application and propose a suitable
            on-site nitrogen generation system.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <Link
              href="/contact"
              className="bg-green-500 hover:bg-green-400 text-black px-7 py-3 rounded-lg font-semibold transition"
            >
              Request a Nitrogen System Quote
            </Link>

            <a
              href="mailto:sales@technocore.ie"
              className="border border-green-500 text-green-400 hover:bg-green-500 hover:text-black px-7 py-3 rounded-lg font-semibold transition"
            >
              sales@technocore.ie
            </a>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}