import Head from "next/head";
import Link from "next/link";
import SiteLayout from "../../components/SiteLayout";
import IrelandCoverage from "../../components/IrelandCoverage";

// ------------------------------------------------------------------
// SETTINGS — check these before publishing
// ------------------------------------------------------------------

// Switch to true ONLY after a contract with an accredited laboratory is signed.
// While false, the page never mentions accreditation.
const PARTNER_LAB_CONFIRMED = false;

// "If we don't find savings worth more than the fee, you don't pay."
// A commercial commitment: set to false if you do not want to offer it.
const SAVINGS_GUARANTEE = true;

// All prices in EUR, excluding VAT. One place to edit.
const prices = [
  {
    id: "health-check",
    name: "Air Health Check",
    detail: "Up to one day on site: ultrasonic leak survey, pressure profile, dew point check, written report with costed actions",
    price: "€1,090",
    unit: "per site day",
    featured: true,
  },
  {
    id: "iso-8573",
    name: "ISO 8573-1 Air Quality Test",
    detail: "First sample point: particles, water (pressure dew point) and oil",
    price: "€495",
    unit: "first point",
  },
  {
    id: "iso-8573-extra",
    name: "Each additional sample point",
    detail: "Same visit, same scope",
    price: "€245",
    unit: "per point",
  },
  {
    id: "micro",
    name: "Microbiological test, ISO 8573-7",
    detail: "Add-on per sample point, incubated and counted by a laboratory",
    price: "+€195",
    unit: "per point",
  },
  {
    id: "breathing",
    name: "Breathing Air Test, EN 12021",
    detail: "Single visit, test report per outlet",
    price: "€275",
    unit: "first outlet",
  },
  {
    id: "breathing-plan",
    name: "Breathing Air Quarterly Plan",
    detail: "Four tests a year per outlet, reminders and reports included",
    price: "€790",
    unit: "per outlet / year",
  },
  {
    id: "compliance",
    name: "Air Compliance Plan",
    detail: "Scheduled tests, dew point monitoring and an audit-ready file for BRCGS, SQF or GMP",
    price: "from €210",
    unit: "per month",
  },
];

const services = [
  {
    number: "01",
    title: "Compressed Air Quality Testing",
    standard: "ISO 8573-1 · ISO 8573-7",
    text: "For pharmaceutical, medical device, food & beverage and electronics manufacturers. We sample at your points of use and report your air against the purity class you need.",
    items: ["Pressure dew point (water)", "Oil aerosol and vapour", "Particle count by size class", "Viable microorganisms, on request"],
    from: "€495",
    unit: "first sample point",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3" />
        <path d="M7 16h10" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Breathing Air Testing",
    standard: "EN 12021:2014",
    text: "For paint booths, abrasive blasting, air-fed suits, dive centres and fire services. On-site test with a written report for every outlet tested.",
    items: ["Carbon monoxide and carbon dioxide", "Oxygen", "Water content", "Oil mist"],
    from: "€275",
    unit: "first outlet",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M4 12c0-4 3.5-7 8-7s8 3 8 7-3.5 7-8 7" />
        <path d="M9 12h6M12 9v6M4 19h5" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Air Health Check",
    standard: "Leak survey · pressure · dew point",
    text: "For any site running screw compressors. We find where your air and your money go, and rank every fix by payback.",
    items: ["Ultrasonic leak survey, every leak tagged", "Leak cost in € per year at your tariff", "Pressure band and demand profile", "Dew point at key points of use"],
    from: "€1,090",
    unit: "per site day",
    featured: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <circle cx="12" cy="12" r="8" />
        <path d="M12 7v5l3 3" />
      </svg>
    ),
  },
];

const steps = [
  ["Book", "Tell us your site, compressors and points of use. Fixed quote by return."],
  ["Measure", "On site with calibrated instruments, during normal production. No shutdown."],
  ["Analyse", PARTNER_LAB_CONFIRMED
    ? "Laboratory samples are analysed by our ISO/IEC 17025 accredited partner laboratory."
    : "Laboratory samples (oil, microbiology) are sent to an independent laboratory."],
  ["Report", "Purity results per point, leaks in € per year, and a ranked list of fixes."],
  ["Fix", "Use your own contractor, or let us engineer the dryer, filtration or repair."],
];

const industries = [
  ["Pharmaceutical & Medical Devices", "Compressed air and nitrogen in contact with product or packaging, ISO 8573 results for your quality file."],
  ["Food & Beverage", "Evidence for BRCGS and SQF audits: oil and microbiology at product-contact points."],
  ["Paint Booths & Blasting", "Breathing air to EN 12021 for air-fed masks and hoods."],
  ["Dive Centres & Fire Services", "High-pressure breathing air compressors and cylinder filling stations."],
  ["Laser Cutting", "Dry, oil-free air and nitrogen purity checks that protect optics and cut quality."],
  ["General Manufacturing", "Leak and energy audits for any site where compressors run most of the day."],
];

const quoteItems = [
  "Which test: air quality, breathing air, leak survey or not sure",
  "Number of sample points or breathing air outlets",
  "Compressors on site: number, size (kW), oil-injected or oil-free",
  "Dryers and filtration installed",
  "Target purity class or specification, if known",
  "Audit or deadline you are preparing for",
  "Site location in Ireland",
];

const faqs = [
  {
    q: "How often should compressed air be tested?",
    a: "It depends on your risk assessment and quality system. The British Compressed Air Society recommends testing food-grade compressed air at least twice a year unless your HACCP sets another frequency. Breathing air is usually tested every three months.",
  },
  {
    q: "Do you need to stop production for the test?",
    a: "No. Samples, dew point measurements and leak surveys are taken while the system runs at normal pressure.",
  },
  {
    q: "Is a dew point sensor enough to prove ISO 8573-1?",
    a: "No. An ISO 8573-1 purity class covers particles, water and oil, each measured with its own method. Dew point is only the water part.",
  },
  {
    q: "What do I receive after the test?",
    a: "A written test report from TechnoCore with the measured values per point, the method and instruments used, comparison with your target class or specification, and recommended actions where a result is out of limit.",
  },
  {
    q: "Will you only recommend your own equipment?",
    a: "No. The report states the fault and the fix. You choose who carries out the work.",
  },
  {
    q: "Is TechnoCore an accredited laboratory?",
    a: PARTNER_LAB_CONFIRMED
      ? "No. TechnoCore carries out sampling and on-site measurements with calibrated instruments. Laboratory analyses are performed by our ISO/IEC 17025 accredited partner laboratory, and its results are attached to your report."
      : "No. TechnoCore carries out sampling and on-site measurements with calibrated instruments. Where your quality system requires accredited laboratory results, tell us at quotation stage and we will arrange the analysis accordingly.",
  },
  {
    q: "Which areas do you cover?",
    a: "TechnoCore is based in Newtownmountkennedy, Co. Wicklow, and carries out tests across Ireland. Travel within Leinster is included in the prices; elsewhere it is quoted with your test.",
  },
  {
    q: "How much does compressed air testing cost?",
    a: "Our prices start at €495 for the first ISO 8573-1 sample point, €275 for a breathing air test and €1,090 for a one-day Air Health Check, all excluding VAT. You receive a fixed quote before the visit.",
  },
];

export default function AirTestingPage() {
  const canonical = "https://www.technocore.ie/services/air-testing";

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Compressed Air Testing Ireland",
    serviceType: "Compressed air quality testing (ISO 8573-1), breathing air testing (EN 12021) and compressed air leak surveys",
    provider: {
      "@type": "Organization",
      name: "TechnoCore Limited",
      url: "https://www.technocore.ie",
      email: "sales@technocore.ie",
      telephone: "+353874386157",
    },
    areaServed: { "@type": "Country", name: "Ireland" },
    url: canonical,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Air testing services",
      itemListElement: prices.map((p) => ({
        "@type": "Offer",
        name: p.name,
        description: p.detail,
        priceCurrency: "EUR",
        price: p.price.replace(/[^0-9.]/g, ""),
      })),
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.technocore.ie/" },
      { "@type": "ListItem", position: 2, name: "Compressed Air Testing", item: canonical },
    ],
  };

  return (
    <SiteLayout>
      <Head>
        <title>Compressed Air Testing Ireland | ISO 8573 & Breathing Air | TechnoCore</title>
        <meta
          name="description"
          content="Compressed air testing in Ireland: ISO 8573-1 air quality tests from €495, EN 12021 breathing air tests from €275 and one-day leak surveys for €1,090. Fixed prices, on-site, no shutdown."
        />
        <meta
          name="keywords"
          content="compressed air testing Ireland, ISO 8573 air quality test, breathing air testing Ireland, EN 12021 test, compressed air leak detection Ireland, leak survey, food grade compressed air testing, BRCGS compressed air"
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={canonical} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Compressed Air Testing Ireland | ISO 8573 & Breathing Air | TechnoCore" />
        <meta property="og:description" content="On-site ISO 8573-1 air quality tests, EN 12021 breathing air tests and leak surveys across Ireland. Fixed prices." />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content="https://www.technocore.ie/images/filtration-units.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Compressed Air Testing Ireland | TechnoCore" />
        <meta name="twitter:description" content="ISO 8573-1, EN 12021 breathing air and leak surveys across Ireland. Fixed prices." />
        <meta name="twitter:image" content="https://www.technocore.ie/images/filtration-units.jpg" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      </Head>

      <div className="min-h-screen bg-black text-white font-sans">
        {/* HERO */}
        <header className="relative overflow-hidden border-b border-green-500/30 pt-[76px] lg:pt-[96px]">
          <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{ backgroundImage: "url('/images/top-bg.jpg')" }} />
          <div className="relative max-w-7xl mx-auto px-6 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-[1.45fr_1fr] gap-10 items-center">
            <div>
              <p className="text-green-400 text-xs md:text-sm font-bold tracking-[0.23em] uppercase">
                Testing & Audits • Ireland
              </p>
              <h1 className="text-4xl md:text-6xl font-bold leading-[1.02] mt-5">
                Know what is in your air.
                <span className="block text-green-400">Before your auditor does.</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-300 leading-relaxed mt-7 max-w-2xl">
                On-site compressed air quality testing to ISO 8573-1, breathing air testing to EN 12021 and leak surveys that put a euro figure on every leak.
              </p>
              <p className="text-gray-400 mt-4 leading-relaxed max-w-2xl">
                Measured by engineers with calibrated instruments, reported in plain language and independent of compressor brand.
              </p>
              <div className="flex flex-wrap gap-4 mt-9">
                <a href="#air-testing-enquiry" className="bg-green-500 hover:bg-green-400 text-black font-bold px-7 py-4 transition">
                  Book an Air Health Check →
                </a>
                <a href="#air-testing-prices" className="border border-white/40 hover:border-green-400 text-white font-semibold px-7 py-4 transition">
                  See Prices
                </a>
              </div>
            </div>

            <div className="bg-[#081115] border border-green-500/50 rounded-xl p-7 shadow-[0_16px_60px_rgba(0,0,0,0.35)]">
              <p className="text-green-400 text-xs font-bold tracking-[0.2em] uppercase">Air Health Check</p>
              <div className="flex items-baseline gap-3 mt-4">
                <span className="text-5xl md:text-6xl font-bold">€1,090</span>
                <span className="text-gray-400">fixed · ex VAT</span>
              </div>
              <ul className="mt-6 space-y-3 text-gray-300">
                {["Ultrasonic leak survey, every leak tagged and costed", "Pressure and demand profile", "Dew point check at key points of use", "Written report with a prioritised fix list"].map((item) => (
                  <li key={item} className="flex gap-3"><span className="font-bold text-green-400">✓</span><span>{item}</span></li>
                ))}
              </ul>
              {SAVINGS_GUARANTEE && (
                <p className="text-sm text-gray-400 leading-relaxed mt-6 pt-5 border-t border-white/10">
                  If we don&apos;t find savings worth more than the fee, you don&apos;t pay for the check.
                </p>
              )}
            </div>
          </div>
        </header>

        {/* WHY — ENGINEERING DATA STYLE */}
        <section className="relative overflow-hidden bg-[#032015]">
          <div className="relative max-w-7xl mx-auto px-6 py-16 lg:py-20">
            <p className="text-green-400 text-xs font-bold tracking-[0.2em] uppercase">Why test</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mt-3">
              Compressed air is expensive.
              <span className="block text-green-400">Contaminated air is more expensive.</span>
            </h2>
            <div className="grid sm:grid-cols-3 gap-px bg-[#87a095] mt-10 border border-[#87a095]">
              <div className="bg-[#eef3ef] text-black p-7">
                <p className="text-green-700 text-4xl font-bold">€0.27/kWh</p>
                <p className="font-bold mt-3">Irish business electricity</p>
                <p className="text-gray-600 text-sm mt-1">Highest in the EU, H1 2026 (Eurostat)</p>
              </div>
              <div className="bg-[#eef3ef] text-black p-7">
                <p className="text-green-700 text-4xl font-bold">20–30%</p>
                <p className="font-bold mt-3">Output lost to leaks</p>
                <p className="text-gray-600 text-sm mt-1">Typical for plants without a leak programme</p>
              </div>
              <div className="bg-[#eef3ef] text-black p-7">
                <p className="text-green-700 text-4xl font-bold">2× a year</p>
                <p className="font-bold mt-3">Food-grade air testing</p>
                <p className="text-gray-600 text-sm mt-1">Minimum recommended by BCAS, unless HACCP says otherwise</p>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="bg-gray-900 border-y border-green-500/20">
          <div className="max-w-7xl mx-auto px-6 py-16">
            <div className="max-w-3xl mb-10">
              <p className="text-green-400 font-semibold uppercase">Testing Services</p>
              <h2 className="text-3xl md:text-4xl font-bold mt-2">Three tests. One clear answer.</h2>
              <p className="text-gray-400 mt-4">Every test ends with a written report: what was measured, against which limit, and what to do about it.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {services.map((s) => (
                <article
                  key={s.number}
                  className={`relative flex flex-col bg-black rounded-xl overflow-hidden p-6 transition-all ${s.featured ? "border-2 border-green-400" : "border border-green-500/60 hover:border-green-400 hover:bg-green-950/20"}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs tracking-widest font-bold text-green-500">{s.number} / TESTING</span>
                    {s.featured && <span className="text-xs text-black bg-green-400 rounded-full px-3 py-1 font-semibold">Most booked</span>}
                  </div>
                  <div className="w-12 h-12 text-green-400 mt-6">{s.icon}</div>
                  <h3 className="text-2xl font-semibold text-green-400 mt-5">{s.title}</h3>
                  <p className="text-sm text-white/80 font-medium mt-2">{s.standard}</p>
                  <p className="text-gray-300 mt-4 leading-relaxed">{s.text}</p>
                  <ul className="mt-5 space-y-2 text-sm text-gray-300 flex-grow">
                    {s.items.map((i) => <li key={i} className="flex gap-3"><span className="text-green-400 font-bold">✓</span><span>{i}</span></li>)}
                  </ul>
                  <div className="mt-6 pt-5 border-t border-white/10 flex items-baseline justify-between gap-3">
                    <span className="text-gray-400 text-sm">from</span>
                    <span className="text-2xl font-bold">{s.from} <span className="text-sm font-medium text-gray-400">{s.unit}</span></span>
                  </div>
                  <a href="#air-testing-enquiry" className="mt-5 inline-flex w-fit items-center gap-2 rounded-md bg-green-500 px-5 py-3 text-sm font-semibold text-black hover:bg-green-400">
                    Book this test <span aria-hidden="true">→</span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PRICES */}
        <section id="air-testing-prices" className="scroll-mt-24 bg-black py-20 px-6">
          <div className="max-w-5xl mx-auto">
            <p className="text-green-400 uppercase tracking-wider font-semibold text-sm">Prices</p>
            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              Clear prices.
              <span className="block text-green-400">No surprises on the invoice.</span>
            </h2>
            <p className="text-gray-300 mt-5 leading-relaxed max-w-3xl">
              Fixed prices for standard tests. Larger sites and multi-site programmes are quoted individually.
            </p>
            <div className="mt-10 border border-gray-800 rounded-xl overflow-hidden">
              {prices.map((p) => (
                <div
                  key={p.id}
                  className={`grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-2 sm:gap-8 px-6 py-5 border-b border-gray-800 last:border-0 ${p.featured ? "bg-green-950/40" : "bg-[#081115]"}`}
                >
                  <div>
                    <p className={`font-semibold ${p.featured ? "text-green-400" : "text-white"}`}>{p.name}</p>
                    <p className="text-gray-400 text-sm mt-1 leading-relaxed">{p.detail}</p>
                  </div>
                  <div className="sm:text-right">
                    <p className="text-2xl font-bold">{p.price}</p>
                    <p className="text-gray-500 text-xs uppercase tracking-wider mt-1">{p.unit}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-gray-500 text-xs mt-4">
              All prices in euro, excluding VAT. Travel within Leinster included; elsewhere in Ireland quoted with your test.
            </p>
          </div>
        </section>

        {/* PROCESS */}
        <section className="bg-[#05090b] py-20 px-6 border-y border-gray-800">
          <div className="max-w-7xl mx-auto text-center">
            <p className="text-green-400 uppercase tracking-wider font-semibold text-sm">How It Works</p>
            <h2 className="text-3xl md:text-4xl font-bold mt-3">From Booking to a Fix List</h2>
            <div className="grid md:grid-cols-5 gap-4 mt-12 text-left">
              {steps.map(([title, text], index) => (
                <div key={title} className="relative">
                  <div className="border border-gray-800 bg-black rounded-xl p-5 h-full">
                    <div className="text-green-400 font-bold text-xl">{String(index + 1).padStart(2, "0")}</div>
                    <p className="text-gray-200 font-semibold mt-3">{title}</p>
                    <p className="text-gray-400 text-sm mt-2 leading-relaxed">{text}</p>
                  </div>
                  {index < steps.length - 1 && (
                    <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 text-green-400 z-10">→</div>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-10 border border-green-500/40 bg-[#081115] rounded-xl p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-5 text-left">
              <p className="text-xl md:text-2xl font-semibold max-w-3xl">
                Independent of compressor brand. The report recommends what fixes the problem, not what we stock.
              </p>
              <a href="#air-testing-enquiry" className="text-green-400 hover:text-green-300 font-semibold whitespace-nowrap">Ask for a sample report →</a>
            </div>
          </div>
        </section>

        {/* INDUSTRIES */}
        <section className="bg-gray-900">
          <div className="max-w-7xl mx-auto px-6 py-16">
            <h2 className="text-3xl md:text-4xl font-bold text-center">Built for Audits You Have to Pass</h2>
            <p className="text-gray-400 text-center mt-4 max-w-3xl mx-auto">
              The test scope follows your application and the specification your customer or auditor works to.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">
              {industries.map(([title, text]) => (
                <div key={title} className="bg-black border border-green-500/40 rounded-xl p-5">
                  <div className="w-8 h-1 bg-green-500 rounded mb-4" />
                  <h3 className="font-semibold text-green-400">{title}</h3>
                  <p className="text-gray-300 text-sm mt-3 leading-relaxed">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WORKED EXAMPLE */}
        <section className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-green-400 font-semibold uppercase">Worked Example</p>
              <h2 className="text-3xl md:text-4xl font-bold mt-2">What leaks cost a typical site</h2>
              <p className="text-gray-300 mt-5 leading-relaxed">
                One 55 kW screw compressor, 6,000 hours a year at 75% average load, electricity at €0.27/kWh.
              </p>
              <p className="text-gray-400 mt-4 leading-relaxed">
                An illustration, not a promise: your own figures depend on your system, tariff and operating hours. The Air Health Check measures them. Measuring equipment for permanent monitoring is on our{" "}
                <Link href="/products/air-quality-monitoring" className="text-green-400 underline">air quality monitoring</Link> page.
              </p>
            </div>
            <div className="bg-gray-900 border border-green-500/50 rounded-xl overflow-hidden">
              <div className="p-5 bg-green-950/30 border-b border-green-500/30">
                <h3 className="font-semibold text-green-400">Annual cost, example site</h3>
              </div>
              {[
                ["Electricity for compressed air", "≈ €66,800 / yr"],
                ["Lost to leaks at 25%", "≈ €16,700 / yr"],
                ["Saving from 1 bar lower pressure (≈ −7%)", "≈ €4,700 / yr"],
                ["Air Health Check", "€1,090 once"],
              ].map(([name, value], i) => (
                <div key={name} className={`grid grid-cols-[1fr_auto] gap-4 p-4 border-b border-white/10 last:border-0 ${i === 3 ? "bg-green-950/40" : ""}`}>
                  <span className="text-gray-300">{name}</span>
                  <span className={`font-semibold ${i === 3 ? "text-green-400" : "text-white"}`}>{value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHAT WE NEED TO QUOTE */}
        <section className="bg-gray-900 border-y border-green-500/20">
          <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <p className="text-green-400 font-semibold uppercase">Fixed Quote</p>
              <h2 className="text-3xl md:text-4xl font-bold mt-2">What We Need to Quote Your Test</h2>
              <p className="text-gray-300 mt-5 leading-relaxed">
                Send a few details and we reply with a fixed price and a date. If something fails, we can also propose the{" "}
                <Link href="/products/air-dryers" className="text-green-400 underline">dryer</Link>,{" "}
                <Link href="/products/filtration" className="text-green-400 underline">filtration</Link> or{" "}
                <Link href="/products/medical-breathing-air-treatment" className="text-green-400 underline">breathing air treatment</Link> that fixes it.
              </p>
            </div>
            <div className="bg-black border border-green-500/60 rounded-xl p-7">
              <h3 className="text-xl font-semibold text-green-400">Information that helps us quote</h3>
              <ul className="mt-5 space-y-3 text-gray-300">
                {quoteItems.map((item) => <li key={item} className="flex gap-3"><span className="text-green-400 font-bold">✓</span><span>{item}</span></li>)}
              </ul>
            </div>
          </div>
        </section>

        <IrelandCoverage product="compressed air testing, breathing air testing and leak surveys" />

        {/* FAQ */}
        <section className="max-w-5xl mx-auto px-6 py-16">
          <h2 className="text-3xl md:text-4xl font-bold text-center">Frequently Asked Questions</h2>
          <div className="mt-10 space-y-4">
            {faqs.map((item) => (
              <details key={item.q} className="bg-gray-900 border border-green-500/40 rounded-xl p-5">
                <summary className="cursor-pointer text-lg font-semibold text-green-400">{item.q}</summary>
                <p className="text-gray-300 mt-4 leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* ENQUIRY */}
        <section id="air-testing-enquiry" className="scroll-mt-24 bg-black border-t border-green-500/30 px-6 py-16">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <p className="text-green-400 font-semibold uppercase">Book a Test</p>
              <h2 className="text-3xl md:text-4xl font-bold mt-2">Request an Air Test Quote</h2>
              <p className="text-gray-400 mt-4">Tell us about your air system. We reply with a fixed quote and a date.</p>
            </div>
            <form action="https://api.web3forms.com/submit" method="POST" className="bg-gray-900 border border-green-500/50 rounded-xl p-6 md:p-8">
              <input type="hidden" name="access_key" value="e03d7d9e-dae5-4631-a549-b15e9e45c508" />
              <input type="hidden" name="redirect" value="https://www.technocore.ie/thanks" />
              <input type="hidden" name="subject" value="Air Testing Enquiry" />
              <input type="hidden" name="from_name" value="TechnoCore Website" />
              <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" style={{ display: "none" }} />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div><label htmlFor="test-name" className="block text-gray-300 mb-1">Name *</label><input id="test-name" name="name" required className="w-full px-4 py-2 rounded bg-gray-800 text-white border border-green-500" /></div>
                <div><label htmlFor="test-company" className="block text-gray-300 mb-1">Company</label><input id="test-company" name="company" className="w-full px-4 py-2 rounded bg-gray-800 text-white border border-green-500" /></div>
                <div><label htmlFor="test-email" className="block text-gray-300 mb-1">Email *</label><input id="test-email" type="email" name="email" required className="w-full px-4 py-2 rounded bg-gray-800 text-white border border-green-500" /></div>
                <div><label htmlFor="test-phone" className="block text-gray-300 mb-1">Phone</label><input id="test-phone" type="tel" name="phone" className="w-full px-4 py-2 rounded bg-gray-800 text-white border border-green-500" /></div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                <div>
                  <label htmlFor="test-service" className="block text-gray-300 mb-1">Test required</label>
                  <select id="test-service" name="service" className="w-full px-4 py-2 rounded bg-gray-800 text-white border border-green-500">
                    <option value="">Select a test</option>
                    <option>Air Health Check (leak survey) — €1,090</option>
                    <option>ISO 8573-1 air quality test</option>
                    <option>ISO 8573-7 microbiological test</option>
                    <option>Breathing air test, EN 12021</option>
                    <option>Breathing air quarterly plan</option>
                    <option>Air Compliance plan</option>
                    <option>Not sure — advice needed</option>
                  </select>
                </div>
                <div><label htmlFor="test-points" className="block text-gray-300 mb-1">Sample points / outlets</label><input id="test-points" name="sample_points" type="number" min="1" className="w-full px-4 py-2 rounded bg-gray-800 text-white border border-green-500" /></div>
              </div>
              <div className="mt-4"><label htmlFor="test-location" className="block text-gray-300 mb-1">Site location (county)</label><input id="test-location" name="location" className="w-full px-4 py-2 rounded bg-gray-800 text-white border border-green-500" /></div>
              <div className="mt-4"><label htmlFor="test-message" className="block text-gray-300 mb-1">Compressors, application, deadline *</label><textarea id="test-message" name="message" rows={5} required placeholder="Number and size of compressors, dryers, what the air is used for, any audit or deadline." className="w-full px-4 py-3 rounded bg-gray-800 text-white border border-green-500" /></div>
              <button type="submit" className="w-full mt-6 bg-green-500 hover:bg-green-400 text-black font-semibold px-6 py-3 rounded-md transition">Send Testing Enquiry →</button>
              <p className="text-xs text-gray-400 mt-4">By submitting, you agree to be contacted about your enquiry. See our <Link href="/privacy-policy" className="text-green-400 underline">Privacy Policy</Link>.</p>
            </form>
          </div>
        </section>

        {/* FINAL CTA — matches About page */}
        <section className="bg-[#0b6b45] text-white">
          <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
            <div className="grid lg:grid-cols-[1fr_auto] gap-10 items-end">
              <div className="max-w-4xl">
                <p className="text-green-100 text-xs font-bold tracking-[0.2em] uppercase">Not sure which test?</p>
                <h2 className="text-3xl md:text-4xl font-bold leading-tight mt-4">Call us and describe your application.</h2>
                <p className="text-green-50 leading-relaxed mt-5 max-w-2xl">We will tell you which test your process or auditor actually needs, and what it costs.</p>
              </div>
              <a href="tel:+353874386157" className="inline-flex justify-center bg-white text-[#0b6b45] font-bold px-9 py-4 hover:bg-green-50 transition whitespace-nowrap">
                Call +353 87 438 6157 →
              </a>
            </div>
          </div>
        </section>
      </div>
    </SiteLayout>
  );
}
