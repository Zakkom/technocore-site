// pages/products/compressors.js
import Head from "next/head";
import Link from "next/link";
import SiteLayout from "../../components/SiteLayout";
import IrelandCoverage from "../../components/IrelandCoverage";
import {
  ArrowIcon,
  QuoteButton,
  BulletList,
  faqLd,
} from "../../components/DryerPageParts";

const PATH = "/products/compressors";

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
    a: "Yes. TechnoCore supplies OMEGA AIR piston compressors to customers across Ireland. Send your air demand, working pressure and supply voltage for a quotation. Other compressor types are available on request.",
  },
  {
    q: "Which supply voltage do these compressors use?",
    a: "Several smaller BI and BVI models are rated for 230 V, 50 Hz, while the larger BI and BVI models and all BSIL models in the tables are rated for 400 V, 50 Hz. Check the voltage column in the tables or ask us to confirm for your site.",
  },
];

const serviceLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Piston Air Compressors",
  name: "OMEGA AIR Piston Air Compressors (BI, BVI and BSIL)",
  description:
    "Belt-driven and silent belt-driven piston air compressors for workshops and industry, from about 15 to 74 m³/h at up to 14 bar, supplied and sized in Ireland.",
  provider: { "@type": "Organization", name: "TechnoCore", url: "https://www.technocore.ie" },
  areaServed: { "@type": "Country", name: "Ireland" },
  url: `https://www.technocore.ie${PATH}`,
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.technocore.ie/" },
    { "@type": "ListItem", position: 2, name: "Products", item: "https://www.technocore.ie/products" },
    { "@type": "ListItem", position: 3, name: "Air Compressors", item: `https://www.technocore.ie${PATH}` },
  ],
};

const SpecTable = ({ rows }) => (
  <div className="mt-8 overflow-x-auto border border-gray-300">
    <table className="w-full border-collapse min-w-[980px] text-sm">
      <thead>
        <tr className="bg-black text-white text-left">
          {tableHead.map((h) => (
            <th key={h} className="p-3 font-semibold whitespace-nowrap">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="text-gray-800">
        {rows.map((row) => (
          <tr key={row[0]} className="border-b border-gray-300 even:bg-white odd:bg-[#e3e9e4]">
            {row.map((cell, i) => (
              <td key={i} className={`p-3 whitespace-nowrap ${i === 0 ? "font-semibold text-black" : ""}`}>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const Fact = ({ label, value, dark = false }) => (
  <div className={`border p-5 ${dark ? "border-white/10 bg-white/[0.03]" : "border-gray-200 bg-white"}`}>
    <p className={`text-xs uppercase tracking-[0.16em] font-semibold ${dark ? "text-gray-400" : "text-gray-500"}`}>{label}</p>
    <p className={`font-semibold mt-2 ${dark ? "text-white" : "text-black"}`}>{value}</p>
  </div>
);

export default function CompressorsPage() {
  return (
    <SiteLayout>
      <Head>
        <title>Piston Air Compressors Ireland | OMEGA AIR | TechnoCore</title>
        <meta name="description" content="Belt-driven and silent piston air compressors in Ireland: OMEGA AIR BI/BVI and BSIL, 15–74 m³/h, up to 14 bar. Sizing, dryers and filtration." />
        <link rel="canonical" href={`https://www.technocore.ie${PATH}`} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Piston Air Compressors Ireland | TechnoCore" />
        <meta
          property="og:description"
          content="Belt-driven and silent piston air compressors for workshops and industry, supplied and sized in Ireland."
        />
        <meta property="og:url" content={`https://www.technocore.ie${PATH}`} />
        <meta property="og:image" content="https://www.technocore.ie/images/preview.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <script key="ld-faq" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd(faqs)) }} />
        <script key="ld-service" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }} />
        <script key="ld-breadcrumb" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      </Head>

      {/* HERO */}
      <section className="relative bg-[#0d1412] text-white overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{ backgroundImage: "url('/images/top-bg.jpg')" }}
        />
        <div className="relative max-w-7xl mx-auto px-6 py-20 lg:py-28">
          <nav aria-label="Breadcrumb" className="text-sm text-gray-400">
            <Link href="/" className="hover:text-green-400">Home</Link>
            <span className="mx-2">›</span>
            <Link href="/products" className="hover:text-green-400">Products</Link>
            <span className="mx-2">›</span>
            <span className="text-gray-200">Air Compressors</span>
          </nav>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.02] mt-6 max-w-4xl">
            Piston Air Compressors
            <span className="block text-green-400">in Ireland</span>
          </h1>

          <p className="text-gray-300 text-lg md:text-xl leading-relaxed mt-6 max-w-2xl">
            OMEGA AIR belt-driven and silent piston compressors for workshops
            and industry. Tell us your air demand, pressure and supply voltage
            and we will recommend a model, together with the dryer and
            filtration it needs.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-9 max-w-3xl">
            <Fact dark label="Flow" value="15 – 74 m³/h" />
            <Fact dark label="Pressure" value="10 – 14 bar" />
            <Fact dark label="Power" value="1.5 – 7.5 kW" />
            <Fact dark label="Tank" value="50 – 500 L" />
          </div>

          <div className="flex flex-wrap gap-4 mt-9">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 bg-green-500 hover:bg-green-400 text-black px-7 py-4 font-semibold transition"
            >
              Request a Compressor Quote
              <ArrowIcon />
            </Link>
            <a
              href="#technical-data"
              className="inline-flex items-center gap-3 border border-white/30 hover:border-green-400 text-white px-7 py-4 font-semibold transition"
            >
              Technical Data ↓
            </a>
            <a
              href="tel:+353874386157"
              className="inline-flex items-center gap-3 border border-white/30 hover:border-green-400 text-white px-7 py-4 font-semibold transition"
            >
              Call +353 87 438 6157
            </a>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="bg-[#f4f6f5] text-black">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-14 items-start">
            <div>
              <p className="text-green-600 text-xs font-bold tracking-[0.2em] uppercase">
                Compressed Air Supply
              </p>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight mt-4">
                The right compressor starts with your air demand.
              </h2>
            </div>
            <div className="space-y-5 text-gray-700 text-lg leading-relaxed">
              <p>
                A compressor that is too small runs continuously and cannot
                hold pressure, while one that is too large wastes money and
                space. We size the unit around the total flow of the equipment
                running together, the working pressure and your electrical
                supply.
              </p>
              <p>
                Two ranges cover most workshop and light industrial needs:
                the BI and BVI series for general professional use, and the
                BSIL series in a soundproof cabinet where noise matters.
              </p>
              <p>
                Compressed air from any piston compressor also needs
                treatment. We supply the{" "}
                <Link href="/products/air-dryers" className="text-green-700 underline">
                  air dryer
                </Link>{" "}
                and{" "}
                <Link href="/products/filtration" className="text-green-700 underline">
                  filtration
                </Link>{" "}
                as part of a complete{" "}
                <Link href="/compressed-air-treatment-ireland" className="text-green-700 underline">
                  compressed air treatment system
                </Link>
                .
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
              <p className="text-green-600 font-bold text-2xl">BI / BVI</p>
              <h3 className="text-2xl font-bold mt-2">Belt-driven piston compressors</h3>
              <p className="text-gray-700 leading-relaxed mt-4">
                Professional and workshop compressors with cast iron cylinders,
                belt drive and a low pump speed for long service life. Horizontal
                (BI) and vertical (BVI) tank versions, in single-stage and
                two-stage designs.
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
              <p className="text-green-600 font-bold text-2xl">BSIL</p>
              <h3 className="text-2xl font-bold mt-2">Silent belt-driven piston compressors</h3>
              <p className="text-gray-700 leading-relaxed mt-4">
                A soundproof cabinet, supplementary intake silencers and forced
                ventilation cooling give quiet, stable operation in workshops,
                industrial facilities and other indoor environments. Front access
                panels make servicing simple.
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
          <SpecTable rows={biRows} />

          <h3 className="text-2xl font-bold mt-14">BSIL silent piston compressors</h3>
          <SpecTable rows={bsilRows} />

          <p className="text-gray-500 text-sm mt-5 max-w-4xl">
            Air flow rate measured according to ISO 1217 ed. 4, Annex E (2009).
            Sound pressure level measured according to ISO 2151 and ISO 3744 at 1 m
            distance in a free field. Models listed here are a selection and
            specifications may change, so contact TechnoCore to confirm the exact
            model, voltage and options for your installation.
          </p>
        </div>
      </section>

      {/* SELECTION */}
      <section className="bg-[#0d1412] text-white">
        <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold">What we need to size your compressor</h2>
            <div className="mt-6">
              <BulletList
                dark
                items={[
                  "Total air demand of equipment running together",
                  "Working pressure required",
                  "Supply voltage (230 V or 400 V)",
                  "Duty: occasional or continuous use",
                  "Space available and noise limits",
                  "Whether a dryer and filters are needed",
                ]}
              />
            </div>
            <QuoteButton dark label="Request a Quotation" />
          </div>

          <div className="border border-white/10 bg-white/[0.03] p-8">
            <h3 className="text-green-400 font-semibold text-xl">Complete the compressed air system</h3>
            <p className="text-gray-300 leading-relaxed mt-4">
              A compressor is only the start. Water and oil in the air line can
              damage tools and finishes, so we match the compressor with the
              treatment equipment it needs.
            </p>
            <div className="flex flex-col gap-3 mt-6">
              {[
                ["Refrigerated Air Dryers", "/products/air-dryers/refrigerated"],
                ["Desiccant Air Dryers", "/products/air-dryers/adsorption"],
                ["Compressed Air Filters", "/products/filtration"],
                ["Paint Booth Air Preparation", "/products/paint-booth"],
                ["Compressed Air Treatment", "/compressed-air-treatment-ireland"],
              ].map(([label, href]) => (
                <Link
                  key={href}
                  href={href}
                  className="inline-flex items-center gap-2 text-green-400 hover:text-green-300 font-semibold"
                >
                  {label}
                  <ArrowIcon />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* APPLICATIONS */}
      <section className="bg-white text-black">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <h2 className="text-3xl md:text-4xl font-bold text-center">Where these compressors are used</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-px bg-gray-300 mt-10 border border-gray-300">
            {[
              "Workshops",
              "Joinery & woodworking",
              "Spray painting & finishing",
              "Engineering & fabrication",
              "Garages & vehicle workshops",
              "Light industry",
            ].map((item) => (
              <div key={item} className="bg-white px-5 py-7 text-center font-medium">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <IrelandCoverage product="air compressors and compressed air treatment equipment" />

      {/* FAQ */}
      <section className="bg-white text-black">
        <div className="max-w-5xl mx-auto px-6 py-20">
          <h2 className="text-3xl md:text-4xl font-bold text-center">Air compressor FAQ</h2>
          <div className="mt-10 divide-y divide-gray-200">
            {faqs.map((item) => (
              <div key={item.q} className="py-6">
                <h3 className="text-xl font-semibold">{item.q}</h3>
                <p className="text-gray-600 leading-relaxed mt-3">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-black text-white">
        <div className="max-w-7xl mx-auto px-6 py-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold">Need an air compressor for your workshop or plant?</h2>
          <p className="text-gray-300 text-lg mt-5 max-w-2xl mx-auto">
            Send your air demand, pressure and supply voltage and we will reply
            with a suitable model and quotation.
          </p>
          <QuoteButton dark label="Request a Quotation" />
        </div>
      </section>
    </SiteLayout>
  );
}
