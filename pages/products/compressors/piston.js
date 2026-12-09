// pages/products/compressors/piston.js
import Head from "next/head";
import Link from "next/link";
import SiteLayout from "../../../components/SiteLayout";
import IrelandCoverage from "../../../components/IrelandCoverage";
import {
  QuoteButton,
  BulletList,
  faqLd,
  Fact,
  SpecTable,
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

const PATH = "/products/compressors/piston";

const tableHead = [
  "Model",
  "Pressure (bar)",
  "Power (kW / HP)",
  "Flow (l/min)",
  "Flow (m³/h)",
  "Tank (L)",
  "Voltage",
  "Noise dB(A)",
  "Weight (kg)",
  "Dimensions W × D × H (mm)",
];

const biRows = [
  [
    "BI 50/255",
    10,
    "1.5 / 2",
    255,
    "15.3",
    "50",
    "230 V",
    "76",
    "49",
    "820 × 390 × 750"
  ],
  [
    "BI 50/330",
    10,
    "2.2 / 3",
    330,
    "19.8",
    "50",
    "230 V",
    "77.5",
    "55",
    "820 × 390 × 750"
  ],
  [
    "BI 90/255",
    10,
    "1.5 / 2",
    250,
    "15.0",
    "90",
    "230 V",
    "76",
    "59",
    "1,030 × 440 × 850"
  ],
  [
    "BI 90/330",
    10,
    "2.2 / 3",
    330,
    "19.8",
    "90",
    "400 V",
    "76",
    "71",
    "1,070 × 390 × 840"
  ],
  [
    "BI 150/330",
    10,
    "2.2 / 3",
    330,
    "19.8",
    "150",
    "230 V",
    "76",
    "88",
    "1,310 × 430 × 1,090"
  ],
  [
    "BVI 90/330",
    10,
    "2.2 / 3",
    330,
    "19.8",
    "90 (vertical)",
    "230 V",
    "76",
    "65.5",
    "605 × 500 × 1,230"
  ],
  [
    "BI 90/390",
    10,
    "2.2 / 3",
    390,
    "23.4",
    "90",
    "400 V",
    "76",
    "74",
    "1,030 × 440 × 920"
  ],
  [
    "BI 200/390",
    10,
    "2.2 / 3",
    390,
    "23.4",
    "200",
    "230 V",
    "77",
    "105",
    "1,435 × 480 × 1,130"
  ],
  [
    "BI 200/480",
    10,
    "3 / 4",
    480,
    "28.8",
    "200",
    "400 V",
    "77",
    "110",
    "1,435 × 480 × 1,130"
  ],
  [
    "BI 270/480",
    10,
    "3 / 4",
    480,
    "28.8",
    "270",
    "400 V",
    "77",
    "132",
    "1,640 × 560 × 1,190"
  ],
  [
    "BVI 200/480",
    10,
    "3 / 4",
    480,
    "28.8",
    "200 (vertical)",
    "400 V",
    "77",
    "143",
    "760 × 600 × 1,980"
  ],
  [
    "BI 270/500 14B",
    14,
    "4 / 5.5",
    500,
    "30.0",
    "270",
    "400 V",
    "78",
    "117",
    "1,550 × 590 × 1,100"
  ],
  [
    "BI 270/640",
    11,
    "4 / 5.5",
    640,
    "38.4",
    "270",
    "400 V",
    "77",
    "160",
    "1,640 × 560 × 1,330"
  ],
  [
    "BI 270/705 14B",
    14,
    "5.5 / 7.5",
    705,
    "42.3",
    "270",
    "400 V",
    "78",
    "170",
    "1,640 × 560 × 1,330"
  ],
  [
    "BI 270/840",
    11,
    "5.5 / 7.5",
    840,
    "50.4",
    "270",
    "400 V",
    "77",
    "170",
    "1,640 × 560 × 1,330"
  ],
  [
    "BI 500/840",
    11,
    "5.5 / 7.5",
    840,
    "50.4",
    "500",
    "400 V",
    "77",
    "235",
    "2,010 × 650 × 1,330"
  ],
  [
    "BI 500/1230",
    11,
    "7.5 / 10",
    1230,
    "73.8",
    "500",
    "400 V",
    "78",
    "259",
    "2,010 × 650 × 1,390"
  ],
  [
    "BI 500/1230 DS",
    11,
    "7.5 / 10",
    1230,
    "73.8",
    "500",
    "400 V",
    "78",
    "267",
    "2,010 × 650 × 1,390"
  ]
];

const bsilRows = [
  [
    "BSIL 0/480",
    11,
    "3 / 4",
    480,
    "28.8",
    "Tankless",
    "400 V",
    "63",
    "166",
    "1,180 × 780 × 1,050"
  ],
  [
    "BSIL 270/480",
    11,
    "3 / 4",
    480,
    "28.8",
    "270",
    "400 V",
    "63",
    "243",
    "1,540 × 700 × 1,510"
  ],
  [
    "BSIL 0/640",
    11,
    "4 / 5.5",
    640,
    "38.4",
    "Tankless",
    "400 V",
    "64",
    "178",
    "1,180 × 780 × 1,050"
  ],
  [
    "BSIL 270/640",
    11,
    "4 / 5.5",
    640,
    "38.4",
    "270",
    "400 V",
    "64",
    "253",
    "1,540 × 700 × 1,510"
  ],
  [
    "BSIL 0/840",
    11,
    "5.5 / 7.5",
    840,
    "50.4",
    "Tankless",
    "400 V",
    "64",
    "190",
    "1,180 × 780 × 1,050"
  ],
  [
    "BSIL 0/840 DS",
    11,
    "5.5 / 7.5",
    840,
    "50.4",
    "Tankless",
    "400 V",
    "64",
    "196",
    "1,180 × 780 × 1,050"
  ],
  [
    "BSIL 270/840",
    11,
    "5.5 / 7.5",
    840,
    "50.4",
    "270",
    "400 V",
    "64",
    "258",
    "1,540 × 700 × 1,510"
  ],
  [
    "BSIL 270/840 DS",
    11,
    "5.5 / 7.5",
    840,
    "50.4",
    "270",
    "400 V",
    "64",
    "264",
    "1,540 × 700 × 1,510"
  ],
  [
    "BSIL 500/840",
    11,
    "5.5 / 7.5",
    840,
    "50.4",
    "500",
    "400 V",
    "64",
    "335",
    "2,010 × 970 × 1,660"
  ],
  [
    "BSIL 500/840 DS",
    11,
    "5.5 / 7.5",
    840,
    "50.4",
    "500",
    "400 V",
    "64",
    "341",
    "2,010 × 970 × 1,660"
  ],
  [
    "BSIL 0/1230",
    11,
    "7.5 / 10",
    1230,
    "73.8",
    "Tankless",
    "400 V",
    "64",
    "220",
    "1,290 × 940 × 1,040"
  ],
  [
    "BSIL 0/1230 DS",
    11,
    "7.5 / 10",
    1230,
    "73.8",
    "Tankless",
    "400 V",
    "64",
    "226",
    "1,290 × 940 × 1,040"
  ]
];

const faqs = [
  {
    q: "What size air compressor do I need?",
    a: "The compressor must cover your peak air demand with some margin, at the working pressure your tools or process need. Add up the free air delivery of all equipment that can run at the same time, then compare it with the compressor's flow rating. Send us your air demand, pressure and supply voltage and we will recommend a suitable model.",
  },
  {
    q: "What is the difference between BI and BSIL compressors?",
    a: "BI and BVI are belt-driven piston compressors for workshops and general industrial use. BSIL is a belt-driven piston compressor in a soundproof cabinet, built for quieter operation indoors. In the manufacturer's data the BSIL series is rated at 63–64 dB(A) and the BI series at 76–78 dB(A), measured at 1 m in a free field.",
  },
  {
    q: "What is the difference between BI and BVI?",
    a: "BVI models are vertical-tank versions. They offer the same air capacity as the horizontal BI models with a smaller floor footprint, which suits workshops with limited space.",
  },
  {
    q: "Do I need an air dryer and filters with a piston compressor?",
    a: "In most cases yes. Compressed air leaves a compressor warm and saturated with water vapour and carries some oil. A refrigerated or desiccant dryer and suitable filtration protect tools, valves and processes such as spray painting. Selected BSIL models are available with an optional integrated dryer.",
  },
  {
    q: "Can I buy an air compressor in Ireland from TechnoCore?",
    a: "Yes. TechnoCore supplies OMEGA AIR piston compressors to customers across Ireland. Send your air demand, working pressure and supply voltage for a quotation. Screw and oil-free compressors are covered on their own pages.",
  },
  {
    q: "Which supply voltage do these compressors use?",
    a: "Several smaller BI and BVI models are rated for 230 V, 50 Hz, while the larger BI and BVI models and all BSIL models in the tables are rated for 400 V, 50 Hz. Check the voltage column in the tables or ask us to confirm for your site.",
  },
];

const service = serviceLd({
  serviceType: "Piston Air Compressors",
  name: "OMEGA AIR Piston Air Compressors (BI, BVI and BSIL)",
  description:
    "Belt-driven and silent belt-driven piston air compressors for workshops and industry, from about 15 to 74 m³/h at up to 14 bar, supplied and sized in Ireland.",
  path: PATH,
});

const breadcrumb = compressorBreadcrumbLd([
  ["Air Compressors", "/products/compressors"],
  ["Piston Compressors", PATH],
]);

export default function PistonCompressorsPage() {
  return (
    <SiteLayout>
      <Head>
        <title>Piston Air Compressors Ireland | OMEGA AIR | TechnoCore</title>
        <meta name="description" content="Belt-driven and silent piston air compressors in Ireland: OMEGA AIR BI/BVI and BSIL, 15–74 m³/h, up to 14 bar. Sizing, dryers and filtration." />
        <link rel="canonical" href={`https://www.technocore.ie${PATH}`} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Piston Air Compressors Ireland | TechnoCore" />
        <meta property="og:description" content="Belt-driven and silent piston air compressors for workshops and industry, supplied and sized in Ireland." />
        <meta property="og:url" content={`https://www.technocore.ie${PATH}`} />
        <meta property="og:image" content="https://www.technocore.ie/images/preview.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <script key="ld-faq" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd(faqs)) }} />
        <script key="ld-service" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }} />
        <script key="ld-breadcrumb" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      </Head>

      <CompressorHero
        crumbs={[["Air Compressors", "/products/compressors"], ["Piston Compressors", null]]}
        h1a="Piston Air Compressors"
        h1b="in Ireland"
        intro="OMEGA AIR belt-driven and silent piston compressors for workshops and industry. Tell us your air demand, pressure and supply voltage and we will recommend a model, together with the dryer and filtration it needs."
        facts={[
          ["Flow", "15 – 74 m³/h"],
          ["Pressure", "10 – 14 bar"],
          ["Power", "1.5 – 7.5 kW"],
          ["Tank", "50 – 500 L"],
        ]}
        image={{ src: "/images/compressors/piston-bi-bvi.jpg", alt: "OMEGA AIR BI and BVI belt-driven piston compressors", width: 793, height: 597 }}
        cta="Request a Compressor Quote"
        techAnchor="#technical-data"
      />

      {/* INTRO */}
      <section className="bg-[#f4f6f5] text-black">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-14 items-start">
            <div>
              <p className="text-green-600 text-xs font-bold tracking-[0.2em] uppercase">Piston Compressors</p>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight mt-4">
                The right compressor starts with your air demand.
              </h2>
            </div>
            <div className="space-y-5 text-gray-700 text-lg leading-relaxed">
              <p>
                A compressor that is too small runs continuously and cannot hold pressure, while one that is too large
                wastes money and space. We size the unit around the total flow of the equipment running together, the
                working pressure and your electrical supply.
              </p>
              <p>
                Two ranges cover most workshop and light industrial needs: the BI and BVI series for general
                professional use, and the BSIL series in a soundproof cabinet where noise matters. For continuous
                duty and higher flow, see our{" "}
                <Link href="/products/compressors/screw" className="text-green-700 underline">screw compressors</Link>
                ; where oil must be excluded, see{" "}
                <Link href="/products/compressors/oil-free" className="text-green-700 underline">oil-free compressors</Link>.
              </p>
              <p>
                Compressed air from any piston compressor also needs treatment. We supply the{" "}
                <Link href="/products/air-dryers" className="text-green-700 underline">air dryer</Link> and{" "}
                <Link href="/products/filtration" className="text-green-700 underline">filtration</Link> as part of a
                complete{" "}
                <Link href="/compressed-air-treatment-ireland" className="text-green-700 underline">compressed air treatment system</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SERIES */}
      <section className="bg-white text-black">
        <div className="max-w-7xl mx-auto px-6 py-20 lg:py-24">
          <p className="text-green-600 text-xs font-bold tracking-[0.2em] uppercase">Compressor Ranges</p>
          <h2 className="text-4xl md:text-5xl font-bold mt-4">Choose by series</h2>

          <div className="grid lg:grid-cols-2 gap-8 mt-10">
            <div className="border border-gray-200 bg-[#f7f8f7] p-8">
              <ProductImage src="/images/compressors/piston-bi-bvi.jpg" alt="OMEGA AIR BI/BVI piston compressors" width={793} height={597} />
              <p className="text-green-600 font-bold text-2xl mt-6">BI / BVI</p>
              <h3 className="text-2xl font-bold mt-2">Belt-driven piston compressors</h3>
              <p className="text-gray-700 leading-relaxed mt-4">
                Professional and workshop compressors with cast iron cylinders, belt drive and a low pump speed for long
                service life. Horizontal (BI) and vertical (BVI) tank versions, in single-stage and two-stage designs.
              </p>
              <div className="grid sm:grid-cols-2 gap-3 mt-6">
                <Fact label="Flow" value="15 – 74 m³/h" />
                <Fact label="Pressure" value="10 – 14 bar" />
                <Fact label="Power" value="1.5 – 7.5 kW (2 – 10 HP)" />
                <Fact label="Noise" value="76 – 78 dB(A)" />
              </div>
              <div className="mt-6">
                <BulletList
                  items={[
                    "Cast iron cylinders and low pump speed",
                    "Horizontal and vertical tank versions",
                    "Compact, space-saving construction",
                    "Low maintenance requirements",
                  ]}
                />
              </div>
            </div>

            <div className="border border-gray-200 bg-[#f7f8f7] p-8">
              <ProductImage src="/images/compressors/piston-bsil.jpg" alt="OMEGA AIR BSIL silent piston compressor" width={716} height={682} />
              <p className="text-green-600 font-bold text-2xl mt-6">BSIL</p>
              <h3 className="text-2xl font-bold mt-2">Silent belt-driven piston compressors</h3>
              <p className="text-gray-700 leading-relaxed mt-4">
                A soundproof cabinet, supplementary intake silencers and forced ventilation cooling give quiet, stable
                operation in workshops, industrial facilities and other indoor environments. Front access panels make
                servicing simple.
              </p>
              <div className="grid sm:grid-cols-2 gap-3 mt-6">
                <Fact label="Flow" value="29 – 74 m³/h" />
                <Fact label="Pressure" value="11 bar" />
                <Fact label="Power" value="3 – 7.5 kW (4 – 10 HP)" />
                <Fact label="Noise" value="63 – 64 dB(A)" />
              </div>
              <div className="mt-6">
                <BulletList
                  items={[
                    "Soundproof cabinet with intake silencers",
                    "Tankless and horizontal tank versions",
                    "Optional integrated dryer versions",
                    "Star-delta starter versions on selected models",
                  ]}
                />
              </div>
            </div>
          </div>
          <QuoteButton label="Get Help Choosing a Compressor" />
        </div>
      </section>

      {/* TECHNICAL DATA */}
      <section id="technical-data" className="bg-[#eef2ef] text-black scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 py-20 lg:py-24">
          <p className="text-green-600 text-xs font-bold tracking-[0.2em] uppercase">Technical Data</p>
          <h2 className="text-4xl md:text-5xl font-bold mt-4">Models and specifications</h2>

          <h3 className="text-2xl font-bold mt-10">BI / BVI belt-driven piston compressors</h3>
          <SpecTable head={tableHead} rows={biRows} minWidth={980} />

          <h3 className="text-2xl font-bold mt-14">BSIL silent piston compressors</h3>
          <SpecTable head={tableHead} rows={bsilRows} minWidth={980} />

          <p className="text-gray-500 text-sm mt-5 max-w-4xl">
            Air flow rate measured according to ISO 1217 ed. 4, Annex E (2009). Sound pressure level measured according
            to ISO 2151 and ISO 3744 at 1 m distance in a free field. Models listed here are a selection and
            specifications may change, so contact TechnoCore to confirm the exact model, voltage and options for your
            installation.
          </p>
        </div>
      </section>

      <SystemBlock />

      <AppGrid
        title="Where piston compressors are used"
        items={[
          "Workshops",
          "Joinery & woodworking",
          "Spray painting & finishing",
          "Engineering & fabrication",
          "Garages & vehicle workshops",
          "Light industry",
        ]}
      />

      <OtherTypes current="piston" />

      <IrelandCoverage product="air compressors and compressed air treatment equipment" />

      <FaqSection title="Piston compressor FAQ" faqs={faqs} />

      <CtaSection
        title="Need an air compressor for your workshop or plant?"
        text="Send your air demand, pressure and supply voltage and we will reply with a suitable model and quotation."
      />
    </SiteLayout>
  );
}
