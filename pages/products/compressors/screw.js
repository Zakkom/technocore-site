// pages/products/compressors/screw.js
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

const PATH = "/products/compressors/screw";

const vdaHead = [
  "Model", "Pressure (bar)", "Power (kW / HP)", "Flow (m³/min)", "Flow (m³/h)",
  "Tank (L)", "Noise dB(A)", "Weight (kg)", "Air outlet", "Dimensions W × D × H (mm)",
];

const vdmHead = [
  "Model", "Pressure (bar)", "Power (kW / HP)", "Flow (m³/min)", "Flow (m³/h)",
  "Noise dB(A)", "Weight (kg)", "Air outlet", "Dimensions W × D × H (mm)",
];

const vdaRows = [
  [
    "VDA 3",
    "10",
    "3.6 / 5",
    "0.13 – 0.32",
    "8 – 19",
    "–",
    "65",
    "180",
    "1/2″",
    "650 × 600 × 860"
  ],
  [
    "VDA 3/200 DV*",
    "10",
    "3.6 / 5",
    "0.13 – 0.32",
    "8 – 19",
    "200",
    "65",
    "278",
    "1/2″",
    "1,257 × 655 × 1,364"
  ],
  [
    "VDA 4",
    "10",
    "4.7 / 6",
    "0.2 – 0.51",
    "12 – 31",
    "–",
    "65",
    "180",
    "1/2″",
    "650 × 600 × 860"
  ],
  [
    "VDA 4/200 DV*",
    "10",
    "4.7 / 6",
    "0.2 – 0.51",
    "12 – 31",
    "200",
    "65",
    "280",
    "1/2″",
    "1,257 × 655 × 1,364"
  ],
  [
    "VDA 5.5",
    "10",
    "5.8 / 8",
    "0.28 – 0.69",
    "17 – 41",
    "–",
    "65",
    "180",
    "1/2″",
    "650 × 600 × 860"
  ],
  [
    "VDA 5.5/200 DV*",
    "10",
    "5.8 / 8",
    "0.28 – 0.69",
    "17 – 41",
    "200",
    "65",
    "280",
    "1/2″",
    "1,257 × 655 × 1,364"
  ],
  [
    "VDA 7",
    "8",
    "7.5 / 10",
    "0.43 – 1.1",
    "26 – 66",
    "–",
    "65",
    "230",
    "1/2″",
    "750 × 650 × 890"
  ],
  [
    "VDA 7",
    "10",
    "7.5 / 10",
    "0.57 – 0.95",
    "34 – 57",
    "–",
    "65",
    "230",
    "1/2″",
    "750 × 650 × 890"
  ],
  [
    "VDA 11",
    "8",
    "11 / 15",
    "0.69 – 1.7",
    "41 – 102",
    "–",
    "65",
    "270",
    "3/4″",
    "900 × 800 × 1,053"
  ],
  [
    "VDA 11",
    "10",
    "11 / 15",
    "0.75 – 1.5",
    "45 – 90",
    "–",
    "65",
    "270",
    "3/4″",
    "900 × 800 × 1,053"
  ],
  [
    "VDA 15",
    "8",
    "15 / 20",
    "0.85 – 2.3",
    "51 – 138",
    "–",
    "66",
    "280",
    "3/4″",
    "900 × 800 × 1,053"
  ],
  [
    "VDA 15",
    "10",
    "15 / 20",
    "1.0 – 2.0",
    "60 – 120",
    "–",
    "66",
    "280",
    "3/4″",
    "900 × 800 × 1,053"
  ],
  [
    "VDA 22",
    "8",
    "22 / 30",
    "0.85 – 3.4",
    "51 – 204",
    "–",
    "66",
    "350",
    "1″",
    "1,200 × 800 × 1,100"
  ],
  [
    "VDA 22",
    "10",
    "22 / 30",
    "0.7 – 3.0",
    "42 – 180",
    "–",
    "66",
    "350",
    "1″",
    "1,200 × 800 × 1,100"
  ],
  [
    "VDA 30",
    "8",
    "30 / 40",
    "1.1 – 4.6",
    "66 – 276",
    "–",
    "68",
    "390",
    "1″",
    "1,200 × 800 × 1,100"
  ],
  [
    "VDA 30",
    "10",
    "30 / 40",
    "1.0 – 4.2",
    "60 – 252",
    "–",
    "68",
    "390",
    "1″",
    "1,200 × 800 × 1,100"
  ],
  [
    "VDA 37",
    "8",
    "37 / 50",
    "1.4 – 6.1",
    "84 – 366",
    "–",
    "70",
    "520",
    "1 1/2″",
    "1,300 × 900 × 1,270"
  ],
  [
    "VDA 37",
    "10",
    "37 / 50",
    "1.3 – 5.6",
    "78 – 336",
    "–",
    "70",
    "520",
    "1 1/2″",
    "1,300 × 900 × 1,270"
  ],
  [
    "VDA 45",
    "8",
    "45 / 60",
    "1.85 – 7.3",
    "111 – 438",
    "–",
    "72",
    "620",
    "1 1/2″",
    "1,300 × 950 × 1,370"
  ],
  [
    "VDA 45",
    "10",
    "45 / 60",
    "1.65 – 6.8",
    "99 – 408",
    "–",
    "72",
    "620",
    "1 1/2″",
    "1,300 × 950 × 1,370"
  ],
  [
    "VDA 55",
    "8",
    "55 / 75",
    "2.3 – 10.1",
    "138 – 606",
    "–",
    "76",
    "1,000",
    "2″",
    "1,800 × 1,200 × 1,550"
  ],
  [
    "VDA 55",
    "10",
    "55 / 75",
    "2.1 – 8.5",
    "126 – 510",
    "–",
    "76",
    "1,000",
    "2″",
    "1,800 × 1,200 × 1,550"
  ],
  [
    "VDA 75",
    "8",
    "75 / 100",
    "2.9 – 12",
    "174 – 720",
    "–",
    "78",
    "1,100",
    "2″",
    "1,800 × 1,200 × 1,550"
  ],
  [
    "VDA 75",
    "10",
    "75 / 100",
    "2.6 – 11",
    "156 – 660",
    "–",
    "78",
    "1,100",
    "2″",
    "1,800 × 1,200 × 1,550"
  ]
];

const vdmRows = [
  [
    "VDM 15E",
    "8",
    "15 / 20",
    "0.8 – 2.9",
    "48 – 174",
    "66",
    "460",
    "R 1",
    "1,200 × 800 × 1,100"
  ],
  [
    "VDM 15E",
    "10",
    "15 / 20",
    "0.65 – 2.3",
    "39 – 138",
    "66",
    "460",
    "R 1",
    "1,200 × 800 × 1,100"
  ],
  [
    "VDM 18E",
    "8",
    "18.5 / 25",
    "1.1 – 3.5",
    "66 – 210",
    "66",
    "480",
    "R 1",
    "1,200 × 800 × 1,100"
  ],
  [
    "VDM 18E",
    "10",
    "18.5 / 25",
    "1 – 2.9",
    "60 – 174",
    "66",
    "480",
    "R 1",
    "1,200 × 800 × 1,100"
  ],
  [
    "VDM 22E",
    "8",
    "22 / 30",
    "1.2 – 4",
    "72 – 240",
    "66",
    "560",
    "R 1",
    "1,200 × 800 × 1,100"
  ],
  [
    "VDM 22E",
    "10",
    "22 / 30",
    "1.1 – 3.5",
    "66 – 210",
    "66",
    "560",
    "R 1",
    "1,200 × 800 × 1,100"
  ],
  [
    "VDM 30E",
    "8",
    "30 / 40",
    "1.6 – 6.1",
    "96 – 366",
    "68",
    "830",
    "R 1 1/2",
    "1,300 × 1,000 × 1,370"
  ],
  [
    "VDM 30E",
    "10",
    "30 / 40",
    "1.3 – 5.2",
    "78 – 312",
    "68",
    "830",
    "R 1 1/2",
    "1,300 × 1,000 × 1,370"
  ],
  [
    "VDM 37E",
    "8",
    "37 / 50",
    "1.9 – 7.2",
    "114 – 432",
    "70",
    "850",
    "R 1 1/2",
    "1,300 × 1,000 × 1,370"
  ],
  [
    "VDM 37E",
    "10",
    "37 / 50",
    "2.3 – 6.3",
    "138 – 378",
    "70",
    "850",
    "R 1 1/2",
    "1,300 × 1,000 × 1,370"
  ],
  [
    "VDM 45E",
    "8",
    "45 / 60",
    "2.5 – 9.3",
    "150 – 558",
    "72",
    "890",
    "R 1 1/2",
    "1,300 × 1,030 × 1,520"
  ],
  [
    "VDM 45E",
    "10",
    "45 / 60",
    "3 – 8",
    "180 – 480",
    "72",
    "890",
    "R 1 1/2",
    "1,300 × 1,030 × 1,520"
  ],
  [
    "VDM 55E",
    "8",
    "55 / 74",
    "3.3 – 11",
    "198 – 660",
    "76",
    "1,450",
    "R 2",
    "1,800 × 1,200 × 1,650"
  ],
  [
    "VDM 55E",
    "10",
    "55 / 74",
    "3 – 10",
    "180 – 600",
    "76",
    "1,450",
    "R 2",
    "1,800 × 1,200 × 1,650"
  ],
  [
    "VDM 63E",
    "8",
    "63 / 84",
    "3.7 – 12.5",
    "222 – 750",
    "76",
    "1,490",
    "R 2",
    "1,800 × 1,200 × 1,650"
  ],
  [
    "VDM 63E",
    "10",
    "63 / 84",
    "3.3 – 11",
    "198 – 660",
    "76",
    "1,490",
    "R 2",
    "1,800 × 1,200 × 1,650"
  ],
  [
    "VDM 75E",
    "8",
    "75 / 101",
    "3.6 – 16",
    "216 – 960",
    "78",
    "2,010",
    "DN65",
    "2,280 × 1,500 × 1,950"
  ],
  [
    "VDM 75E",
    "10",
    "75 / 101",
    "2.9 – 13.7",
    "174 – 822",
    "78",
    "2,010",
    "DN65",
    "2,280 × 1,500 × 1,950"
  ],
  [
    "VDM 90E",
    "8",
    "90 / 121",
    "5 – 19",
    "300 – 1,140",
    "78",
    "2,050",
    "DN65",
    "2,280 × 1,500 × 1,950"
  ],
  [
    "VDM 90E",
    "10",
    "90 / 121",
    "4 – 16.5",
    "240 – 990",
    "78",
    "2,050",
    "DN65",
    "2,280 × 1,500 × 1,950"
  ],
  [
    "VDM 110E",
    "8",
    "110 / 148",
    "7.2 – 24",
    "432 – 1,440",
    "78",
    "2,900",
    "DN80",
    "2,280 × 1,750 × 1,690"
  ],
  [
    "VDM 110E",
    "10",
    "110 / 148",
    "6.3 – 21",
    "378 – 1,260",
    "78",
    "2,900",
    "DN80",
    "2,280 × 1,750 × 1,690"
  ],
  [
    "VDM 132E",
    "8",
    "132 / 177",
    "8 – 28.5",
    "480 – 1,710",
    "78",
    "3,050",
    "DN80",
    "2,700 × 1,650 × 2,150"
  ],
  [
    "VDM 132E",
    "10",
    "132 / 177",
    "6.5 – 23",
    "390 – 1,380",
    "78",
    "3,050",
    "DN80",
    "2,700 × 1,650 × 2,150"
  ],
  [
    "VDM 160E",
    "8",
    "160 / 215",
    "9 – 32",
    "540 – 1,920",
    "78",
    "3,150",
    "DN80",
    "2,700 × 1,650 × 2,150"
  ],
  [
    "VDM 160E",
    "10",
    "160 / 215",
    "7.5 – 27",
    "450 – 1,620",
    "78",
    "3,150",
    "DN80",
    "2,700 × 1,650 × 2,150"
  ]
];

const faqs = [
  {
    q: "What is the difference between a screw compressor and a piston compressor?",
    a: "A piston compressor is built for intermittent duty and is a good fit for workshops. A rotary screw compressor is designed for long, continuous running with a steady air supply, so it suits plants where air is used for many hours a day. Screw machines usually cost more to buy and are chosen for flow, running time and efficiency.",
  },
  {
    q: "What does variable speed mean on VDA and VDM compressors?",
    a: "A variable speed drive adjusts the motor speed to the actual air demand instead of running at full speed and idling. According to the manufacturer this reduces energy consumption and keeps system pressure stable. Actual savings depend on your existing compressor, your air consumption profile, the operating pressure and the operating mode.",
  },
  {
    q: "What is the difference between VDA and VDM?",
    a: "Both are direct driven variable speed screw compressors. VDA covers the smaller sizes, from 3.6 to 75 kW, and selected small models are available with an air receiver and a refrigeration dryer (DV versions). VDM covers 15 to 160 kW for larger installations.",
  },
  {
    q: "Is a dryer included with a screw compressor?",
    a: "Selected small VDA models are available as DV versions with a 200 L air receiver and an integrated refrigeration dryer. For other models we supply a separate refrigerated or desiccant dryer and filters sized to the compressor flow.",
  },
  {
    q: "Can I get a screw compressor in Ireland from TechnoCore?",
    a: "Yes. TechnoCore supplies OMEGA AIR screw compressors to customers across Ireland. Send your air demand, working pressure and supply voltage and we will recommend a model and send a quotation. Fixed speed double-stage models are also available on request.",
  },
  {
    q: "What supply voltage do VDA and VDM use?",
    a: "All VDA and VDM compressors in the tables are rated for 400 V, 50 Hz, three-phase. The integrated dryer on VDA DV versions is supplied at 230 V, 50 Hz, single-phase.",
  },
];

const service = serviceLd({
  serviceType: "Screw Air Compressors",
  name: "OMEGA AIR Variable Speed Screw Compressors (VDA and VDM)",
  description:
    "Direct driven variable speed screw compressors from 3.6 to 160 kW at 8 and 10 bar for continuous industrial duty, supplied and sized in Ireland.",
  path: PATH,
});

const breadcrumb = compressorBreadcrumbLd([
  ["Air Compressors", "/products/compressors"],
  ["Screw Compressors", PATH],
]);

export default function ScrewCompressorsPage() {
  return (
    <SiteLayout>
      <Head>
        <title>Screw Air Compressors Ireland | VDA, VDM | TechnoCore</title>
        <meta name="description" content="Variable speed screw air compressors in Ireland: OMEGA AIR VDA and VDM, 3.6–160 kW, 8 and 10 bar. Continuous duty, sizing, dryers and filtration." />
        <link rel="canonical" href={`https://www.technocore.ie${PATH}`} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Screw Air Compressors Ireland | TechnoCore" />
        <meta property="og:description" content="Direct driven variable speed screw compressors for continuous industrial duty, supplied and sized in Ireland." />
        <meta property="og:url" content={`https://www.technocore.ie${PATH}`} />
        <meta property="og:image" content="https://www.technocore.ie/images/preview.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <script key="ld-faq" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd(faqs)) }} />
        <script key="ld-service" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }} />
        <script key="ld-breadcrumb" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      </Head>

      <CompressorHero
        crumbs={[["Air Compressors", "/products/compressors"], ["Screw Compressors", null]]}
        h1a="Screw Air Compressors"
        h1b="in Ireland"
        intro="OMEGA AIR direct driven variable speed screw compressors for continuous industrial duty. The drive follows your actual air demand, and we size the compressor together with the dryer and filtration it needs."
        facts={[
          ["Power", "3.6 – 160 kW"],
          ["Flow", "8 – 1,920 m³/h"],
          ["Pressure", "8 and 10 bar"],
          ["Voltage", "400 V, 3-phase"],
        ]}
        image={{ src: "/images/compressors/screw-vda.jpg", alt: "OMEGA AIR VDA variable speed screw compressors", width: 777, height: 567 }}
        cta="Request a Compressor Quote"
        techAnchor="#technical-data"
      />

      {/* INTRO */}
      <section className="bg-[#f4f6f5] text-black">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-14 items-start">
            <div>
              <p className="text-green-600 text-xs font-bold tracking-[0.2em] uppercase">Screw Compressors</p>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight mt-4">
                Built for continuous duty and steady pressure.
              </h2>
            </div>
            <div className="space-y-5 text-gray-700 text-lg leading-relaxed">
              <p>
                Where compressed air is used for many hours a day, a screw compressor delivers a steady supply that a
                piston machine is not designed for. Variable speed control matches output to the air actually used, which
                helps keep system pressure stable and, according to the manufacturer, reduces energy consumption.
              </p>
              <p>
                We supply two ranges: VDA for small and medium demand, with optional air receiver and refrigeration dryer
                on selected models, and VDM for larger plants. For smaller workshops see{" "}
                <Link href="/products/compressors/piston" className="text-green-700 underline">piston compressors</Link>
                ; for clean air without oil see{" "}
                <Link href="/products/compressors/oil-free" className="text-green-700 underline">oil-free compressors</Link>.
              </p>
              <p>
                Every screw compressor still needs a{" "}
                <Link href="/products/air-dryers" className="text-green-700 underline">dryer</Link> and{" "}
                <Link href="/products/filtration" className="text-green-700 underline">filtration</Link>, which we
                supply as part of a complete{" "}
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
              <ProductImage src="/images/compressors/screw-vda.jpg" alt="OMEGA AIR VDA 4 and VDA 5.5 screw compressors with air receiver and dryer" width={777} height={567} />
              <p className="text-green-600 font-bold text-2xl mt-6">VDA 3 – 75</p>
              <h3 className="text-2xl font-bold mt-2">Direct driven variable speed</h3>
              <p className="text-gray-700 leading-relaxed mt-4">
                Direct driven variable speed compressors for small and medium air demand. Selected models are offered as
                DV versions with a 200 L air receiver and a refrigeration dryer on one base.
              </p>
              <div className="grid sm:grid-cols-2 gap-3 mt-6">
                <Fact label="Power" value="3.6 – 75 kW (5 – 100 HP)" />
                <Fact label="Flow" value="8 – 720 m³/h" />
                <Fact label="Pressure" value="8 and 10 bar" />
                <Fact label="Noise" value="65 – 78 dB(A)" />
              </div>
              <div className="mt-6">
                <BulletList
                  items={[
                    "Variable speed drive follows air demand",
                    "Touchscreen controller",
                    "Optional 200 L receiver with refrigeration dryer (DV)",
                    "Compact footprint on small models",
                  ]}
                />
              </div>
            </div>

            <div className="border border-gray-200 bg-[#f7f8f7] p-8">
              <ProductImage src="/images/compressors/screw-vdm.jpg" alt="OMEGA AIR VDM 160E and VDM 18E screw compressors" width={1365} height={827} />
              <p className="text-green-600 font-bold text-2xl mt-6">VDM 15 – 160E</p>
              <h3 className="text-2xl font-bold mt-2">Direct driven variable speed, high efficiency</h3>
              <p className="text-gray-700 leading-relaxed mt-4">
                High efficiency variable speed compressors for larger plants and continuous production, from 15 to 160 kW
                with a wide control range.
              </p>
              <div className="grid sm:grid-cols-2 gap-3 mt-6">
                <Fact label="Power" value="15 – 160 kW (20 – 215 HP)" />
                <Fact label="Flow" value="39 – 1,920 m³/h" />
                <Fact label="Pressure" value="8 and 10 bar" />
                <Fact label="Noise" value="66 – 78 dB(A)" />
              </div>
              <div className="mt-6">
                <BulletList
                  items={[
                    "Variable speed with wide flow range",
                    "Direct drive, high efficiency design",
                    "Sizes up to 160 kW",
                    "Air-cooled units for 400 V supply",
                  ]}
                />
              </div>
            </div>
          </div>

          <p className="text-gray-600 mt-8 max-w-3xl">
            Direct driven double stage screw compressors (fixed and variable speed, 90 – 280 kW) are also available on
            request.
          </p>
          <QuoteButton label="Get Help Choosing a Compressor" />
        </div>
      </section>

      {/* TECHNICAL DATA */}
      <section id="technical-data" className="bg-[#eef2ef] text-black scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 py-20 lg:py-24">
          <p className="text-green-600 text-xs font-bold tracking-[0.2em] uppercase">Technical Data</p>
          <h2 className="text-4xl md:text-5xl font-bold mt-4">Models and specifications</h2>

          <h3 className="text-2xl font-bold mt-10">VDA variable speed screw compressors</h3>
          <SpecTable head={vdaHead} rows={vdaRows} minWidth={980} />
          <p className="text-gray-500 text-sm mt-4 max-w-4xl">
            * DV versions include a 200 L air receiver and a refrigeration dryer (dryer supply 230 V, 50 Hz, 1 phase;
            130 W for VDA 3, 250 W for VDA 4 and VDA 5.5). All VDA compressors: 400 V, 50 Hz, 3 phase. Actual electricity
            savings depend on the existing compressor, compressed air consumption profile, operating pressure and
            operating mode.
          </p>

          <h3 className="text-2xl font-bold mt-14">VDM variable speed screw compressors</h3>
          <SpecTable head={vdmHead} rows={vdmRows} minWidth={900} />
          <p className="text-gray-500 text-sm mt-4 max-w-4xl">
            All VDM compressors: 400 V, 50 Hz, 3 phase. Air flow rate measured according to ISO 1217 ed. 4, Annex E (2009).
            Specifications may change, so contact TechnoCore to confirm the exact model, voltage and options for your
            installation.
          </p>
        </div>
      </section>

      <SystemBlock />

      <AppGrid
        title="Where screw compressors are used"
        items={[
          "Manufacturing plants",
          "Engineering & machining",
          "Plastics & packaging",
          "Food & beverage (with treatment)",
          "Woodworking & joinery",
          "Automotive & fabrication",
        ]}
      />

      <OtherTypes current="screw" />

      <IrelandCoverage product="screw compressors and compressed air treatment equipment" />

      <FaqSection title="Screw compressor FAQ" faqs={faqs} />

      <CtaSection
        title="Need a screw compressor for your plant?"
        text="Send your air demand, pressure and supply voltage and we will reply with a suitable model and quotation."
      />
    </SiteLayout>
  );
}
