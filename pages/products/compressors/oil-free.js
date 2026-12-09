// pages/products/compressors/oil-free.js
import Head from "next/head";
import Link from "next/link";
import SiteLayout from "../../../components/SiteLayout";
import IrelandCoverage from "../../../components/IrelandCoverage";
import {
  QuoteButton,
  BulletList,
  faqLd,
  ProductImage,
  CompressorHero,
  OtherTypes,
  SystemBlock,
  FaqSection,
  CtaSection,
  AppGrid,
  compressorBreadcrumbLd,
  serviceLd,
} from "../../../components/CompressorPageParts";

const PATH = "/products/compressors/oil-free";

const faqs = [
  {
    q: "What is an oil-free air compressor?",
    a: "An oil-free compressor compresses air without oil in the compression chamber, so the air leaving the pump contains no oil from the compressor itself. The OMEGA AIR XA and XR series provide ISO 8573-1 Class 0 air quality, the strictest class for oil content.",
  },
  {
    q: "What is ISO 8573-1 Class 0?",
    a: "ISO 8573-1 is the international standard that classifies compressed air purity. Class 0 is the highest class for oil and is used where no oil contamination can be accepted. Class 0 relates to oil only. Water and particles are controlled separately with dryers and filters.",
  },
  {
    q: "Which oil-free compressor type do I need: scroll, screw or piston?",
    a: "XA scroll compressors suit small to medium demand where quiet, compact equipment is wanted. XR oil-free screw compressors are for continuous, high-volume supply in industrial plants, in fixed or variable speed versions. XS oil-free piston compressors suit medical, dental, laboratory and workshop use with a smaller air demand.",
  },
  {
    q: "Do oil-free compressors still need a dryer and filters?",
    a: "Yes. An oil-free compressor does not remove water vapour from the air it compresses, and the air still carries dust from the intake. A dryer and suitable filtration are normally needed. Selected XA models are available with an integrated air receiver and refrigeration dryer.",
  },
  {
    q: "Are oil-free compressors used for medical air?",
    a: "Oil-free compressors are widely used in medical and dental applications because they exclude oil from the air. Medical and breathing air has its own requirements for the full system, so tell us your application and we will advise on a suitable arrangement.",
  },
  {
    q: "Can I buy an oil-free compressor in Ireland from TechnoCore?",
    a: "Yes. TechnoCore supplies OMEGA AIR oil-free compressors to customers across Ireland. Send your air demand, working pressure, supply voltage and the air quality you need, and we will recommend a model and send a quotation.",
  },
];

const types = [
  {
    code: "XA",
    range: "XA 2.2 – 30 /DV",
    title: "Oil-free scroll compressors",
    image: "/images/compressors/oil-free-xa.jpg",
    width: 567,
    height: 306,
    text: "Quiet, compact scroll compressors for applications where oil contamination must be avoided. Available in single-module and multi-scroll configurations, at 8 or 10 bar. Selected models come with an integrated air receiver and refrigeration dryer.",
    items: [
      "ISO 8573-1 Class 0 air quality at pump outlet",
      "Direct drive and low noise operation",
      "Low maintenance requirements",
      "Optional air receiver and dryer versions",
    ],
  },
  {
    code: "XR",
    range: "XR 37 – 280 V/VW and XR 55 – 160 /W",
    title: "Oil-free screw compressors",
    image: "/images/compressors/oil-free-xr.jpg",
    width: 636,
    height: 248,
    text: "Two-stage oil-free screw compressors for continuous industrial supply, in fixed speed and variable speed versions, air-cooled and water-cooled. Class 0 air quality is TÜV approved on the XR fixed speed series.",
    items: [
      "Two-stage oil-free screw air-end",
      "Fixed and variable speed versions",
      "IE3 premium efficiency motors, direct drive",
      "Air-cooled and water-cooled versions",
    ],
  },
  {
    code: "XS",
    range: "XS 2.7 – 7.5",
    title: "Oil-free piston compressors",
    image: "/images/compressors/oil-free-xs.jpg",
    width: 593,
    height: 222,
    text: "Quiet direct drive piston compressors with Teflon-coated cylinders and piston rings. Available with pressure vessels or tankless for integration into a compressed air system, in stationary and mobile versions.",
    items: [
      "Direct drive, quiet running",
      "Fully automatic operation and motor protection",
      "Compact, mobile construction",
      "Stationary and mobile versions",
    ],
  },
];

const service = serviceLd({
  serviceType: "Oil-Free Air Compressors",
  name: "OMEGA AIR Oil-Free Compressors (XA scroll, XR screw, XS piston)",
  description:
    "Oil-free scroll, screw and piston air compressors for medical, food, pharmaceutical, electronics and laboratory use, supplied and sized in Ireland.",
  path: PATH,
});

const breadcrumb = compressorBreadcrumbLd([
  ["Air Compressors", "/products/compressors"],
  ["Oil-Free Compressors", PATH],
]);

export default function OilFreeCompressorsPage() {
  return (
    <SiteLayout>
      <Head>
        <title>Oil-Free Air Compressors Ireland | Class 0 | TechnoCore</title>
        <meta name="description" content="Oil-free scroll, screw and piston air compressors in Ireland for medical, food, pharma and electronics. OMEGA AIR XA, XR, XS. ISO 8573-1 Class 0." />
        <link rel="canonical" href={`https://www.technocore.ie${PATH}`} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Oil-Free Air Compressors Ireland | TechnoCore" />
        <meta property="og:description" content="Oil-free scroll, screw and piston compressors for applications where clean air is essential, supplied and sized in Ireland." />
        <meta property="og:url" content={`https://www.technocore.ie${PATH}`} />
        <meta property="og:image" content="https://www.technocore.ie/images/preview.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <script key="ld-faq" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd(faqs)) }} />
        <script key="ld-service" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }} />
        <script key="ld-breadcrumb" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      </Head>

      <CompressorHero
        crumbs={[["Air Compressors", "/products/compressors"], ["Oil-Free Compressors", null]]}
        h1a="Oil-Free Air Compressors"
        h1b="in Ireland"
        intro="Scroll, screw and piston compressors for applications where oil in the air is not acceptable: medical, food and beverage, pharmaceutical, electronics and laboratories. Tell us your application and we will recommend the right type."
        facts={[
          ["Air quality", "ISO 8573-1 Class 0"],
          ["Types", "Scroll, screw, piston"],
          ["Duty", "Light to continuous"],
          ["Support", "Sizing & treatment"],
        ]}
        image={{ src: "/images/compressors/oil-free-xr-vsd.jpg", alt: "OMEGA AIR XR oil-free screw compressor", width: 347, height: 350 }}
        cta="Request a Compressor Quote"
        techAnchor="#types"
      />

      {/* INTRO */}
      <section className="bg-[#f4f6f5] text-black">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-14 items-start">
            <div>
              <p className="text-green-600 text-xs font-bold tracking-[0.2em] uppercase">Oil-Free Compressors</p>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight mt-4">
                When oil contamination must be avoided.
              </h2>
            </div>
            <div className="space-y-5 text-gray-700 text-lg leading-relaxed">
              <p>
                In an oil-free compressor the compression chamber runs without oil, so the air leaving the pump carries
                none from the machine. That matters where compressed air touches the product or the patient, or where
                oil would spoil a finish or a sensitive process.
              </p>
              <p>
                OMEGA AIR makes oil-free machines in three technologies, so the choice follows your demand: scroll for
                small and medium demand, screw for continuous industrial supply, and piston for medical, dental and
                laboratory use. If oil-free air is not required, see{" "}
                <Link href="/products/compressors/piston" className="text-green-700 underline">piston</Link> or{" "}
                <Link href="/products/compressors/screw" className="text-green-700 underline">screw compressors</Link>.
              </p>
              <p>
                An oil-free compressor still needs a{" "}
                <Link href="/products/air-dryers" className="text-green-700 underline">dryer</Link> and{" "}
                <Link href="/products/filtration" className="text-green-700 underline">filtration</Link>, and for
                breathing applications a system designed for the purpose. See{" "}
                <Link href="/compressed-air-treatment-ireland" className="text-green-700 underline">compressed air treatment</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TYPES */}
      <section id="types" className="bg-white text-black scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 py-20 lg:py-24">
          <p className="text-green-600 text-xs font-bold tracking-[0.2em] uppercase">Oil-Free Technologies</p>
          <h2 className="text-4xl md:text-5xl font-bold mt-4">Scroll, screw or piston</h2>

          <div className="grid lg:grid-cols-3 gap-8 mt-10">
            {types.map((t) => (
              <div key={t.code} className="border border-gray-200 bg-[#f7f8f7] p-8 flex flex-col">
                <ProductImage src={t.image} alt={`OMEGA AIR ${t.range} ${t.title.toLowerCase()}`} width={t.width} height={t.height} />
                <p className="text-green-600 font-bold text-2xl mt-6">{t.code}</p>
                <p className="text-gray-500 text-sm font-semibold mt-1">{t.range}</p>
                <h3 className="text-2xl font-bold mt-2">{t.title}</h3>
                <p className="text-gray-700 leading-relaxed mt-4">{t.text}</p>
                <div className="mt-6">
                  <BulletList items={t.items} />
                </div>
              </div>
            ))}
          </div>
          <p className="text-gray-600 mt-8 max-w-3xl">
            Capacity, pressure and power depend on the model and configuration. Send us your air demand and we will
            recommend a unit and send the technical data for it.
          </p>
          <QuoteButton label="Get Help Choosing a Compressor" />
        </div>
      </section>

      <SystemBlock />

      <AppGrid
        title="Where oil-free compressors are used"
        cols="md:grid-cols-4"
        items={[
          "Medical & dental",
          "Laboratories",
          "Food & beverage",
          "Pharmaceutical",
          "Electronics",
          "Chemical industry",
          "Textile industry",
          "Printing & packaging",
        ]}
      />

      <OtherTypes current="oil-free" />

      <IrelandCoverage product="oil-free compressors and compressed air treatment equipment" />

      <FaqSection title="Oil-free compressor FAQ" faqs={faqs} />

      <CtaSection
        title="Need oil-free compressed air?"
        text="Tell us your application, air demand and supply voltage and we will reply with a suitable model and quotation."
      />
    </SiteLayout>
  );
}
