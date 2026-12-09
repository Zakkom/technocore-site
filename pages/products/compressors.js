// pages/products/compressors.js  (hub)
import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import SiteLayout from "../../components/SiteLayout";
import IrelandCoverage from "../../components/IrelandCoverage";
import {
  ArrowIcon,
  BulletList,
  faqLd,
  CompressorHero,
  SystemBlock,
  FaqSection,
  CtaSection,
  AppGrid,
  compressorBreadcrumbLd,
  serviceLd,
  compressorTypes,
} from "../../components/CompressorPageParts";

const PATH = "/products/compressors";

const detail = {
  piston: {
    label: "Piston",
    best: "Workshops and light industry with intermittent use",
    points: ["BI/BVI belt-driven and BSIL silent models", "15 – 74 m³/h, up to 14 bar", "Simple, proven workshop design"],
  },
  screw: {
    label: "Screw",
    best: "Plants running many hours a day",
    points: ["VDA and VDM variable speed", "3.6 – 160 kW, 8 and 10 bar", "Steady supply, drive follows demand"],
  },
  "oil-free": {
    label: "Oil-free",
    best: "Medical, food, pharma, electronics, laboratories",
    points: ["XA scroll, XR screw, XS piston", "ISO 8573-1 Class 0 (XA, XR)", "No oil from the compressor in the air"],
  },
};

const compare = [
  ["Typical use", "Workshops, garages, joinery", "Continuous industrial supply", "Clean air applications"],
  ["Duty", "Intermittent", "Continuous", "Intermittent to continuous"],
  ["Oil in compression", "Oil-lubricated, filters needed", "Oil-lubricated, filters needed", "No oil in the compression chamber"],
  ["Noise", "63 – 78 dB(A)", "65 – 78 dB(A)", "Low noise designs"],
  ["Needs dryer and filters", "Yes", "Yes", "Yes"],
];

const faqs = [
  {
    q: "Which type of air compressor do I need?",
    a: "It depends on your air demand, how many hours a day the compressor runs and how clean the air must be. Piston compressors suit workshops with intermittent use. Screw compressors suit continuous use in industry. Oil-free compressors are for applications where oil in the air is not acceptable, such as medical, food and pharmaceutical. Send us your details and we will recommend one.",
  },
  {
    q: "What size air compressor do I need?",
    a: "The compressor must cover your peak air demand with some margin, at the working pressure your tools or process need. Add up the free air delivery of all equipment that can run at the same time, then compare it with the compressor's flow rating. Send us your air demand, pressure and supply voltage and we will recommend a suitable model.",
  },
  {
    q: "What is the difference between a piston and a screw compressor?",
    a: "A piston compressor is built for intermittent duty and has a lower purchase price. A rotary screw compressor is designed for continuous running and a steady air supply, and with variable speed control it can follow the air demand. The choice depends on running hours and flow.",
  },
  {
    q: "Do I need an air dryer and filters with my compressor?",
    a: "In most cases yes. Compressed air leaves a compressor warm and saturated with water vapour. A refrigerated or desiccant dryer and suitable filtration protect tools, valves and processes such as spray painting. This also applies to oil-free compressors.",
  },
  {
    q: "Can I buy an air compressor in Ireland from TechnoCore?",
    a: "Yes. TechnoCore supplies OMEGA AIR compressors to customers across Ireland, together with dryers, filters and treatment equipment. Send your air demand, working pressure and supply voltage for a quotation.",
  },
];

const service = serviceLd({
  serviceType: "Air Compressors",
  name: "Industrial Air Compressors: piston, screw and oil-free",
  description:
    "Piston, screw and oil-free air compressors from OMEGA AIR for workshops and industry, supplied and sized in Ireland together with dryers and filtration.",
  path: PATH,
});

const breadcrumb = compressorBreadcrumbLd([["Air Compressors", PATH]]);

export default function CompressorsHubPage() {
  return (
    <SiteLayout>
      <Head>
        <title>Air Compressors Ireland | Piston, Screw, Oil-Free | TechnoCore</title>
        <meta name="description" content="Industrial air compressors in Ireland: piston, screw and oil-free from OMEGA AIR. Sizing, dryers and filtration for workshops and industry." />
        <link rel="canonical" href={`https://www.technocore.ie${PATH}`} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Air Compressors Ireland | TechnoCore" />
        <meta property="og:description" content="Piston, screw and oil-free air compressors for workshops and industry, supplied and sized in Ireland." />
        <meta property="og:url" content={`https://www.technocore.ie${PATH}`} />
        <meta property="og:image" content="https://www.technocore.ie/images/preview.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <script key="ld-faq" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd(faqs)) }} />
        <script key="ld-service" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }} />
        <script key="ld-breadcrumb" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      </Head>

      <CompressorHero
        crumbs={[["Air Compressors", null]]}
        h1a="Air Compressors"
        h1b="in Ireland"
        intro="Piston, screw and oil-free compressors from OMEGA AIR for workshops and industry. We size the compressor to your air demand and supply the dryer and filtration that go with it."
        facts={[
          ["Piston", "15 – 74 m³/h"],
          ["Screw", "3.6 – 160 kW"],
          ["Oil-free", "ISO 8573-1 Class 0"],
          ["Service", "Ireland-wide"],
        ]}
        image={{ src: "/images/compressors/piston-bi-bvi.jpg", alt: "OMEGA AIR industrial air compressors", width: 793, height: 597 }}
        cta="Request a Compressor Quote"
        techAnchor="#types"
      />

      {/* TYPES */}
      <section id="types" className="bg-white text-black scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 py-20 lg:py-24">
          <p className="text-green-600 text-xs font-bold tracking-[0.2em] uppercase">Compressor Types</p>
          <h2 className="text-4xl md:text-5xl font-bold mt-4">Choose your compressor type</h2>
          <p className="text-gray-700 text-lg leading-relaxed mt-5 max-w-3xl">
            The right type depends on how long the compressor runs, how much air you need and how clean that air must
            be. Open a type for ranges and technical data.
          </p>

          <div className="grid lg:grid-cols-3 gap-8 mt-10">
            {compressorTypes.map((t) => (
              <Link
                key={t.key}
                href={t.href}
                className="group flex flex-col border border-gray-200 bg-[#f7f8f7] hover:border-green-600 transition"
              >
                <div className="bg-white p-4 border-b border-gray-200">
                  <Image
                    src={t.image}
                    alt={t.title}
                    width={t.width}
                    height={t.height}
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="w-full h-56 object-contain"
                  />
                </div>
                <div className="p-8 flex flex-col flex-1">
                  <h3 className="text-2xl font-bold">{t.title}</h3>
                  <p className="text-green-700 font-semibold mt-2">{detail[t.key].best}</p>
                  <div className="mt-5">
                    <BulletList items={detail[t.key].points} />
                  </div>
                  <span className="inline-flex items-center gap-2 text-green-600 font-semibold mt-6">
                    View {detail[t.key].label.toLowerCase()} compressors
                    <ArrowIcon />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* COMPARE */}
      <section className="bg-[#eef2ef] text-black">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <h2 className="text-3xl md:text-4xl font-bold">Piston, screw or oil-free?</h2>
          <div className="mt-8 overflow-x-auto border border-gray-300">
            <table className="w-full border-collapse text-sm min-w-[720px]">
              <thead>
                <tr className="bg-black text-white text-left">
                  <th className="p-3 font-semibold" />
                  <th className="p-3 font-semibold">Piston</th>
                  <th className="p-3 font-semibold">Screw</th>
                  <th className="p-3 font-semibold">Oil-free</th>
                </tr>
              </thead>
              <tbody className="text-gray-800">
                {compare.map((row) => (
                  <tr key={row[0]} className="border-b border-gray-300 even:bg-white odd:bg-[#e3e9e4]">
                    {row.map((cell, i) => (
                      <td key={i} className={`p-3 ${i === 0 ? "font-semibold text-black" : ""}`}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-gray-500 text-sm mt-4 max-w-4xl">
            General guidance based on OMEGA AIR ranges. Contact us for a recommendation for your installation.
          </p>
        </div>
      </section>

      <SystemBlock />

      <AppGrid
        title="Where our compressors are used"
        items={[
          "Workshops & garages",
          "Manufacturing",
          "Joinery & woodworking",
          "Spray painting & finishing",
          "Food & pharmaceutical",
          "Medical & laboratories",
        ]}
      />

      <IrelandCoverage product="air compressors and compressed air treatment equipment" />

      <FaqSection title="Air compressor FAQ" faqs={faqs} />

      <CtaSection
        title="Need an air compressor for your workshop or plant?"
        text="Send your air demand, pressure and supply voltage and we will reply with a suitable model and quotation."
      />
    </SiteLayout>
  );
}
