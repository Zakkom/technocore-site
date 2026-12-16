import { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import SiteLayout from "../../../components/SiteLayout";
import IrelandCoverage from "../../../components/IrelandCoverage";

const SITE = "https://www.technocore.ie";
const PAGE_URL = SITE + "/products/nitrogen/laser-cutting";

const TITLE =
  "Nitrogen for Laser Cutting Ireland | On-Site N₂ Assist Gas | TechnoCore";
const DESCRIPTION =
  "On-site nitrogen assist gas for fibre laser cutting in Ireland: purity by material, 10-20 bar supply, flow by nozzle size and a cylinder vs generator cost calculator.";

// Estimated nitrogen flow through a cutting nozzle (sonic/choked flow of an
// ideal gas, discharge coefficient 0.8, 20 °C, result in Nm3/h at 0 °C,
// 1.013 bar). It is an engineering estimate (about +/-20%); real consumption
// depends on nozzle geometry, stand-off and head losses.
function nozzleFlow(dMm, pBarG) {
  const gamma = 1.4;
  const R = 296.8;
  const T = 293;
  const Cd = 0.8;
  const rhoN = 1.2506;
  const area = Math.PI * Math.pow((dMm / 2) * 1e-3, 2);
  const p0 = (pBarG + 1.013) * 1e5;
  const m =
    Cd *
    area *
    p0 *
    Math.sqrt(gamma / (R * T)) *
    Math.pow(2 / (gamma + 1), (gamma + 1) / (2 * (gamma - 1)));
  return (m * 3600) / rhoN;
}

const NOZZLES = [1.5, 2.0, 2.5, 3.0, 3.5];
const PRESSURES = [10, 12, 15, 18, 20];

const purityRows = [
  {
    material: "Stainless steel",
    purity: "99.99% (≤100 ppm O₂)",
    note: "Common specification for bright, oxide-free edges. 99.999% only where the edge is visible and weld- or finish-critical.",
  },
  {
    material: "Aluminium and alloys",
    purity: "99.99%",
    note: "Prevents oxide film and dross discolouration on the cut face.",
  },
  {
    material: "Mild / galvanised steel with N₂",
    purity: "99.9% – 99.99%",
    note: "Oxide-free edge for painting, powder coating or welding. Lower purity can be enough where the edge is hidden.",
  },
  {
    material: "Thin mild steel on air assist",
    purity: "No nitrogen needed",
    note: "Clean, dry, oil-free compressed air can be used where some edge oxidation is acceptable. We supply the compressor, dryer and filters.",
  },
];

const steps = [
  { n: "01", t: "Air compressor", d: "Oil-lubricated or oil-free screw compressor sized for generator plus other air demand." },
  { n: "02", t: "Dryer & filtration", d: "Protects the adsorbent in the generator from water, oil and particles." },
  { n: "03", t: "PSA N₂ generator", d: "OMEGA AIR N-GEN, purity set to your actual requirement, typically 6-10 barg outlet." },
  { n: "04", t: "N₂ booster", d: "Raises nitrogen to the 15-20 bar (or more) the cutting head needs." },
  { n: "05", t: "Buffer storage", d: "High-pressure receiver covers peak demand so the generator can be sized for average flow." },
  { n: "06", t: "Laser machine", d: "Stable pressure and purity at the nozzle, on demand, with no cylinder changes." },
];

const faqs = [
  {
    q: "What purity of nitrogen is needed for laser cutting stainless steel?",
    a: "99.99% nitrogen (at most 100 ppm oxygen) is the usual specification for a bright, oxide-free edge on stainless steel. 99.999% is sometimes specified for visible, weld-critical edges. Ordering more purity than the job needs raises the cost per Nm³, so test cuts and your laser manufacturer's specification should set the figure.",
  },
  {
    q: "What is assist gas in laser cutting?",
    a: "Assist gas is the gas blown through the cutting nozzle to remove molten metal from the kerf and shield the cut from oxygen. Nitrogen is the standard inert assist gas for stainless steel and aluminium; oxygen is used for fast cutting of mild steel; compressed air is a lower-cost option where some oxidation is acceptable.",
  },
  {
    q: "How much nitrogen does a fibre laser use?",
    a: "It depends mainly on nozzle diameter and cutting pressure. As an engineering estimate, a 2.0 mm nozzle at 15 bar uses roughly 27 Nm³/h and a 3.0 mm nozzle at 15 bar roughly 61 Nm³/h while gas is flowing. Use the table and the calculator on this page, then confirm with your machine data.",
  },
  {
    q: "Can a nitrogen generator supply the 15-20 bar that a laser needs?",
    a: "A PSA nitrogen generator delivers nitrogen at roughly 6-10 barg. For higher cutting pressures the system adds a nitrogen booster and a high-pressure buffer receiver. TechnoCore quotes the generator, air treatment, booster and storage as one system sized to your lasers.",
  },
  {
    q: "Is an on-site nitrogen generator cheaper than cylinders or bulk nitrogen?",
    a: "For regular cutting it usually is, because you pay for electricity and maintenance instead of delivered gas. At low volumes (roughly under 500 Nm³ per month) cylinders can be the more economical option. Enter your own gas price and usage in the calculator above to see the difference, and we will give you an honest answer either way.",
  },
  {
    q: "What size nitrogen generator do I need for two fibre lasers?",
    a: "Add the nitrogen flow of both machines to get peak demand, then consider how often both cut at full flow at the same time. With a high-pressure buffer receiver the generator can often be sized closer to average flow than to the sum of the peaks. Send us your nozzle sizes, pressures and hours of use and we will size it.",
  },
  {
    q: "Can I use compressed air instead of nitrogen for laser cutting?",
    a: "For some thin mild steel and non-critical work, yes. Air is cheaper but its oxygen content causes oxidation and discolouration, so it is not suited to bright stainless or aluminium edges. High-pressure air cutting also needs clean, dry, oil-free air, which means correct compressor, dryer and filter selection.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE },
    { "@type": "ListItem", position: 2, name: "Products", item: SITE + "/products" },
    { "@type": "ListItem", position: 3, name: "Nitrogen Generators", item: SITE + "/products/nitrogen" },
    { "@type": "ListItem", position: 4, name: "Nitrogen for Laser Cutting", item: PAGE_URL },
  ],
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "On-site nitrogen generation for laser cutting",
  name: "Nitrogen for Laser Cutting",
  url: PAGE_URL,
  provider: { "@id": SITE + "/#organization" },
  areaServed: { "@type": "Country", name: "Ireland" },
  description: DESCRIPTION,
};

const num = (v) => {
  const n = parseFloat(String(v).replace(",", "."));
  return Number.isFinite(n) ? n : 0;
};

const fmt = (n, d = 0) =>
  Number.isFinite(n)
    ? n.toLocaleString("en-IE", { maximumFractionDigits: d, minimumFractionDigits: d })
    : "-";

const inputCls =
  "w-full bg-gray-800 border border-green-500/60 focus:border-green-400 outline-none rounded-lg px-4 py-3 text-white placeholder:text-gray-400";

function Field({ label, hint, children }) {
  return (
    <label className="block">
      <span className="block text-sm font-semibold text-gray-200">{label}</span>
      {children}
      {hint ? <span className="block text-xs text-gray-500 mt-1">{hint}</span> : null}
    </label>
  );
}

function Calculator() {
  const [nozzle, setNozzle] = useState("2.0");
  const [pressure, setPressure] = useState("15");
  const [known, setKnown] = useState("");
  const [lasers, setLasers] = useState("1");
  const [hours, setHours] = useState("6");
  const [days, setDays] = useState("250");

  // nitrogen supply today
  const [mode, setMode] = useState("price");
  const [price, setPrice] = useState("0.50");
  const [unit, setUnit] = useState("pack12");
  const [content, setContent] = useState("108");
  const [refill, setRefill] = useState("");
  const [rental, setRental] = useState("");
  const [held, setHeld] = useState("3");
  const [delFee, setDelFee] = useState("");
  const [delPerMonth, setDelPerMonth] = useState("2");
  const [chgMin, setChgMin] = useState("10");
  const [labour, setLabour] = useState("");
  const [idleRate, setIdleRate] = useState("");

  // on-site generation
  const [kwh, setKwh] = useState("0.5");
  const [tariff, setTariff] = useState("0.25");
  const [maint, setMaint] = useState("0.02");
  const [capex, setCapex] = useState("");

  const estimated = nozzleFlow(num(nozzle), num(pressure));
  const perLaser = num(known) > 0 ? num(known) : estimated;
  const nLasers = Math.max(1, num(lasers));
  const peak = perLaser * nLasers;
  const annual = peak * num(hours) * num(days);
  const monthly = annual / 12;

  // cylinder / bundle supply, monthly
  const unitsPerMonth = num(content) > 0 ? monthly / num(content) : 0;
  const changeHours = (unitsPerMonth * num(chgMin)) / 60;
  const cyl = {
    gas: unitsPerMonth * num(refill),
    rental: num(held) * num(rental),
    delivery: num(delPerMonth) * num(delFee),
    labour: changeHours * num(labour),
    idle: changeHours * num(idleRate),
  };
  const cylMonth = cyl.gas + cyl.rental + cyl.delivery + cyl.labour + cyl.idle;
  const cylPerNm3 = monthly > 0 ? cylMonth / monthly : 0;

  const effectivePrice = mode === "cylinders" ? cylPerNm3 : num(price);
  const delivered = annual * effectivePrice;
  const runCostPerNm3 = num(kwh) * num(tariff) + num(maint);
  const onsite = annual * runCostPerNm3;
  const saving = delivered - onsite;
  const payback = num(capex) > 0 && saving > 0 ? (num(capex) / saving) * 12 : null;

  const pickUnit = (v) => {
    setUnit(v);
    if (v === "cyl50") setContent("9");
    if (v === "pack12") setContent("108");
  };

  const tab = (active) =>
    "px-4 py-2 rounded-lg text-sm font-semibold border transition " +
    (active
      ? "bg-green-500 text-black border-green-500"
      : "border-gray-700 text-gray-300 hover:border-green-500");

  const Row = ({ label, value, sub }) => (
    <div className="flex justify-between gap-4 border-b border-gray-800 pb-3">
      <dt className="text-gray-400">
        {label}
        {sub ? <span className="block text-xs text-gray-500">{sub}</span> : null}
      </dt>
      <dd className="font-bold">{value}</dd>
    </div>
  );

  return (
    <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-8">
      <div className="border border-gray-800 bg-[#081115] rounded-2xl p-6 md:p-8">
        <p className="text-green-400 font-semibold">1. Your laser and usage</p>

        <div className="grid sm:grid-cols-2 gap-5 mt-5">
          <Field label="Nozzle diameter">
            <select
              value={nozzle}
              onChange={(e) => setNozzle(e.target.value)}
              className={inputCls + " mt-1"}
            >
              {NOZZLES.map((n) => (
                <option key={n} value={n.toFixed(1)}>
                  {n.toFixed(1)} mm
                </option>
              ))}
            </select>
          </Field>

          <Field label="Cutting pressure (bar)">
            <input
              type="number"
              min="1"
              max="40"
              value={pressure}
              onChange={(e) => setPressure(e.target.value)}
              className={inputCls + " mt-1"}
            />
          </Field>

          <Field
            label="Or enter your known flow (Nm³/h)"
            hint="Optional. Overrides the nozzle estimate."
          >
            <input
              type="number"
              min="0"
              placeholder="e.g. 30"
              value={known}
              onChange={(e) => setKnown(e.target.value)}
              className={inputCls + " mt-1"}
            />
          </Field>

          <Field label="Number of lasers">
            <input
              type="number"
              min="1"
              value={lasers}
              onChange={(e) => setLasers(e.target.value)}
              className={inputCls + " mt-1"}
            />
          </Field>

          <Field label="Hours per day with gas flowing" hint="Gas-on time, not shift length.">
            <input
              type="number"
              min="0"
              max="24"
              value={hours}
              onChange={(e) => setHours(e.target.value)}
              className={inputCls + " mt-1"}
            />
          </Field>

          <Field label="Working days per year">
            <input
              type="number"
              min="0"
              max="365"
              value={days}
              onChange={(e) => setDays(e.target.value)}
              className={inputCls + " mt-1"}
            />
          </Field>
        </div>

        <p className="text-green-400 font-semibold mt-8">2. What nitrogen costs you today</p>

        <div className="flex flex-wrap gap-3 mt-4">
          <button type="button" onClick={() => setMode("price")} className={tab(mode === "price")}>
            I know my €/Nm³
          </button>
          <button type="button" onClick={() => setMode("cylinders")} className={tab(mode === "cylinders")}>
            Calculate from cylinders / bundles
          </button>
        </div>

        {mode === "price" ? (
          <div className="grid sm:grid-cols-2 gap-5 mt-5">
            <Field label="Delivered nitrogen price (€/Nm³)" hint="Total gas cost divided by Nm³ used. Example value, replace with yours.">
              <input
                type="number"
                step="0.01"
                min="0"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className={inputCls + " mt-1"}
              />
            </Field>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-5 mt-5">
            <Field label="Supply type" hint="Gas content is typical. Check your supplier's data.">
              <select
                value={unit}
                onChange={(e) => pickUnit(e.target.value)}
                className={inputCls + " mt-1"}
              >
                <option value="cyl50">Single 50 L cylinder, 200 bar</option>
                <option value="pack12">12-cylinder bundle</option>
                <option value="custom">Other (enter content)</option>
              </select>
            </Field>

            <Field label="Nitrogen per cylinder / bundle (Nm³)">
              <input
                type="number"
                min="0"
                step="0.5"
                value={content}
                onChange={(e) => {
                  setContent(e.target.value);
                  setUnit("custom");
                }}
                className={inputCls + " mt-1"}
              />
            </Field>

            <Field label="Price per refill (€)" hint="Gas only, from your invoice.">
              <input
                type="number"
                min="0"
                step="0.5"
                placeholder="From your invoice"
                value={refill}
                onChange={(e) => setRefill(e.target.value)}
                className={inputCls + " mt-1"}
              />
            </Field>

            <Field label="Rental per cylinder / bundle (€ per month)">
              <input
                type="number"
                min="0"
                step="0.5"
                placeholder="From your invoice"
                value={rental}
                onChange={(e) => setRental(e.target.value)}
                className={inputCls + " mt-1"}
              />
            </Field>

            <Field label="Cylinders / bundles held on site" hint="Full, in use and waiting for collection.">
              <input
                type="number"
                min="0"
                value={held}
                onChange={(e) => setHeld(e.target.value)}
                className={inputCls + " mt-1"}
              />
            </Field>

            <Field label="Delivery charge (€ per delivery)">
              <input
                type="number"
                min="0"
                step="0.5"
                placeholder="From your invoice"
                value={delFee}
                onChange={(e) => setDelFee(e.target.value)}
                className={inputCls + " mt-1"}
              />
            </Field>

            <Field label="Deliveries per month">
              <input
                type="number"
                min="0"
                value={delPerMonth}
                onChange={(e) => setDelPerMonth(e.target.value)}
                className={inputCls + " mt-1"}
              />
            </Field>

            <Field label="Time per cylinder / bundle change (minutes)">
              <input
                type="number"
                min="0"
                value={chgMin}
                onChange={(e) => setChgMin(e.target.value)}
                className={inputCls + " mt-1"}
              />
            </Field>

            <Field label="Labour cost (€ per hour)" hint="Optional. Operator time on each change.">
              <input
                type="number"
                min="0"
                value={labour}
                onChange={(e) => setLabour(e.target.value)}
                className={inputCls + " mt-1"}
              />
            </Field>

            <Field label="Laser idle value (€ per hour)" hint="Optional. Output lost while the machine waits.">
              <input
                type="number"
                min="0"
                value={idleRate}
                onChange={(e) => setIdleRate(e.target.value)}
                className={inputCls + " mt-1"}
              />
            </Field>
          </div>
        )}

        <p className="text-green-400 font-semibold mt-8">3. On-site generation assumptions (edit these)</p>

        <div className="grid sm:grid-cols-2 gap-5 mt-5">
          <Field label="Electricity (€/kWh)">
            <input
              type="number"
              step="0.01"
              min="0"
              value={tariff}
              onChange={(e) => setTariff(e.target.value)}
              className={inputCls + " mt-1"}
            />
          </Field>

          <Field
            label="Energy per Nm³ (kWh)"
            hint="Compressor, generator and booster together. Our quotation gives the figure for your system."
          >
            <input
              type="number"
              step="0.05"
              min="0"
              value={kwh}
              onChange={(e) => setKwh(e.target.value)}
              className={inputCls + " mt-1"}
            />
          </Field>

          <Field label="Service and spares (€/Nm³)">
            <input
              type="number"
              step="0.01"
              min="0"
              value={maint}
              onChange={(e) => setMaint(e.target.value)}
              className={inputCls + " mt-1"}
            />
          </Field>

          <Field
            label="System investment (€, optional)"
            hint="Enter the figure from your quotation to see the payback period."
          >
            <input
              type="number"
              min="0"
              placeholder="From your quotation"
              value={capex}
              onChange={(e) => setCapex(e.target.value)}
              className={inputCls + " mt-1"}
            />
          </Field>
        </div>
      </div>

      <div className="border border-green-500/40 bg-[#081115] rounded-2xl p-6 md:p-8 h-fit">
        <p className="text-green-400 font-semibold">Result</p>

        <dl className="mt-5 space-y-4">
          <Row
            label={num(known) > 0 ? "Flow per laser (entered)" : "Flow per laser (estimate)"}
            value={fmt(perLaser, 1) + " Nm³/h"}
          />
          <Row label="Peak demand, all lasers" value={fmt(peak, 1) + " Nm³/h"} />
          <Row label="Annual nitrogen" value={fmt(annual) + " Nm³"} />

          {mode === "cylinders" ? (
            <>
              <Row
                label="Cylinders / bundles used"
                value={fmt(unitsPerMonth, 1) + " per month"}
              />
              <Row
                label="One cylinder / bundle lasts"
                sub="At full flow, all lasers cutting"
                value={peak > 0 ? fmt((num(content) / peak) * 60, 0) + " min" : "-"}
              />
              <Row label="Gas refills" value={"€" + fmt(cyl.gas) + " / month"} />
              <Row label="Rental" value={"€" + fmt(cyl.rental) + " / month"} />
              <Row label="Delivery charges" value={"€" + fmt(cyl.delivery) + " / month"} />
              <Row label="Changeover labour" value={"€" + fmt(cyl.labour) + " / month"} />
              <Row label="Laser idle during changes" value={"€" + fmt(cyl.idle) + " / month"} />
              <Row
                label="Real cost per Nm³ today"
                sub="All cylinder costs divided by gas used"
                value={"€" + fmt(effectivePrice, 2)}
              />
            </>
          ) : null}

          <Row label="Delivered gas per year" value={"€" + fmt(delivered)} />
          <Row
            label="On-site running cost per year"
            sub={"€" + fmt(runCostPerNm3, 3) + " per Nm³"}
            value={"€" + fmt(onsite)}
          />

          <div className="flex justify-between gap-4 pt-1">
            <dt className="text-green-400 font-semibold">Indicative annual saving</dt>
            <dd className={"text-2xl font-bold " + (saving > 0 ? "text-green-400" : "text-yellow-400")}>
              €{fmt(saving)}
            </dd>
          </div>

          {payback !== null ? (
            <div className="flex justify-between gap-4">
              <dt className="text-gray-400">Simple payback</dt>
              <dd className="font-bold">{fmt(payback, 0)} months</dd>
            </div>
          ) : null}
        </dl>

        {mode === "cylinders" && num(refill) <= 0 ? (
          <p className="mt-6 text-sm text-yellow-300 leading-relaxed">
            Enter the refill price (and rental and delivery charges) from your gas
            invoice to see your real cost per Nm³.
          </p>
        ) : null}

        {monthly > 0 && monthly < 500 ? (
          <p className="mt-6 text-sm text-yellow-300 leading-relaxed">
            At about {fmt(monthly)} Nm³ per month, cylinders are often still the more
            economical option. A generator pays back mainly on regular, higher usage.
          </p>
        ) : null}

        <p className="mt-6 text-xs text-gray-500 leading-relaxed">
          Indicative only. Flow uses a nozzle estimate (about ±20%) unless you enter
          your own figure. Default values are illustrative assumptions, not a
          quotation. Replace them with your invoice and tariff figures. Final sizing,
          purity and price are confirmed in our quotation.
        </p>

        <a
          href="#enquiry"
          className="inline-block mt-6 bg-green-500 hover:bg-green-400 text-black px-6 py-3 rounded-lg font-semibold transition"
        >
          Get this checked for your laser
        </a>
      </div>
    </div>
  );
}

export default function NitrogenLaserCuttingPage() {
  return (
    <SiteLayout>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={PAGE_URL} />

        <meta property="og:type" content="website" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:image" content={SITE + "/images/nitrogen-hero.png"} />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <meta name="twitter:image" content={SITE + "/images/nitrogen-hero.png"} />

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
          alt="On-site nitrogen generation system supplying assist gas to fibre laser cutting machines"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-6 py-24 w-full">
          <div className="max-w-3xl">
            <nav className="text-xs text-gray-400 mb-5" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-green-400">Home</Link>
              {" › "}
              <Link href="/products" className="hover:text-green-400">Products</Link>
              {" › "}
              <Link href="/products/nitrogen" className="hover:text-green-400">Nitrogen</Link>
              {" › "}
              <span className="text-gray-300">Laser cutting</span>
            </nav>

            <p className="text-green-400 font-semibold uppercase tracking-[0.2em] text-sm">
              Assist Gas · On-Site Nitrogen
            </p>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight mt-4">
              Nitrogen for
              <span className="block text-green-400">Laser Cutting</span>
            </h1>

            <p className="text-gray-200 text-lg md:text-xl leading-relaxed mt-6 max-w-2xl">
              Replace cylinder and bulk nitrogen with an on-site generator sized
              to your fibre lasers. Know the purity, pressure and flow your
              assist gas actually needs, and calculate what delivered nitrogen
              costs you today.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <a
                href="#calculator"
                className="bg-green-500 hover:bg-green-400 text-black px-7 py-3 rounded-lg font-semibold transition"
              >
                Calculate your cost
              </a>

              <a
                href="#enquiry"
                className="border border-green-500 text-green-400 hover:bg-green-500 hover:text-black px-7 py-3 rounded-lg font-semibold transition"
              >
                Send your laser details
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* REQUIREMENTS */}
      <section className="bg-black py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <p className="text-green-400 uppercase tracking-wider font-semibold text-sm">
              What the laser needs
            </p>

            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              Three numbers decide the nitrogen system
            </h2>

            <p className="text-gray-300 mt-6 text-lg leading-relaxed">
              Nitrogen is the standard assist gas for stainless steel and
              aluminium: it clears molten metal from the kerf and keeps oxygen
              away from the hot edge. Fibre lasers cut fast, so the gas supply
              has to hold purity, pressure and flow together, shift after shift.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {[
              ["Purity", "99.9 – 99.999%", "Set by material and edge requirement. 99.99% covers most stainless and aluminium work. Over-specifying purity raises the cost of every Nm³."],
              ["Pressure", "8 – 20+ bar", "Roughly 8-14 bar for stainless, up to about 20 bar on thick sections, and higher for thick mild steel with nitrogen. A PSA generator delivers 6-10 barg, so a booster closes the gap."],
              ["Flow", "20 – 80 Nm³/h", "Per machine while gas is flowing, driven by nozzle diameter and pressure. See the table below, then size for peak or use buffer storage."],
            ].map(([t, v, d]) => (
              <div key={t} className="border border-gray-800 bg-[#081115] rounded-2xl p-7">
                <p className="text-green-400 font-semibold">{t}</p>
                <p className="text-3xl font-bold mt-3">{v}</p>
                <p className="text-gray-400 mt-4 leading-relaxed">{d}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-10 items-center mt-14">
            <figure className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-green-500/40">
              <Image
                src="/images/laser-cutting.jpg"
                alt="Fibre laser cutting head cutting sheet metal with nitrogen assist gas"
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
              />
            </figure>
            <div>
              <p className="text-green-400 font-semibold uppercase tracking-wider text-sm">
                At the nozzle
              </p>
              <h3 className="text-2xl md:text-3xl font-bold mt-3">
                The gas decides the edge
              </h3>
              <p className="text-gray-300 mt-4 leading-relaxed">
                With nitrogen the cut is made by the laser alone and the gas
                blows the molten metal out of the kerf. No oxide forms on the
                edge, so stainless and aluminium parts come off the machine
                bright and ready to weld, powder coat or bend.
              </p>
              <p className="text-gray-400 mt-4 leading-relaxed">
                That is why purity, pressure and flow have to stay stable for
                the whole shift: a drop at the nozzle shows up as dross or a
                dull edge on the part.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PURITY TABLE */}
      <section className="bg-[#050a0d] py-20 px-6 border-y border-gray-800">
        <div className="max-w-7xl mx-auto">
          <p className="text-green-400 uppercase tracking-wider font-semibold text-sm">
            Purity by material
          </p>

          <h2 className="text-3xl md:text-4xl font-bold mt-3">
            Which nitrogen purity for which metal
          </h2>

          <div className="mt-10 overflow-x-auto">
            <table className="w-full text-left border border-gray-800">
              <thead className="bg-[#0b141a] text-gray-300 text-sm">
                <tr>
                  <th className="p-4">Material</th>
                  <th className="p-4">Typical assist gas purity</th>
                  <th className="p-4">Notes</th>
                </tr>
              </thead>
              <tbody>
                {purityRows.map((r) => (
                  <tr key={r.material} className="border-t border-gray-800 align-top">
                    <td className="p-4 font-semibold">{r.material}</td>
                    <td className="p-4 text-green-400 font-semibold whitespace-nowrap">{r.purity}</td>
                    <td className="p-4 text-gray-400">{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-gray-500 text-sm mt-4 max-w-3xl">
            Typical industry practice, not a guarantee. Your laser manufacturer's
            specification and test cuts set the final requirement. An on-site
            generator can be set to the purity you need, while delivered gas is
            usually supplied at one fixed high purity.
          </p>
        </div>
      </section>

      {/* FLOW TABLE */}
      <section className="bg-black py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-green-400 uppercase tracking-wider font-semibold text-sm">
            Nitrogen consumption
          </p>

          <h2 className="text-3xl md:text-4xl font-bold mt-3">
            How much nitrogen a cutting nozzle uses
          </h2>

          <p className="text-gray-300 mt-5 max-w-3xl leading-relaxed">
            Estimated flow in Nm³/h while gas is flowing, by nozzle diameter and
            cutting pressure. Lasers do not cut every minute of every hour, so
            annual use follows your real gas-on time (see the calculator).
          </p>

          <div className="mt-10 overflow-x-auto">
            <table className="w-full text-left border border-gray-800">
              <thead className="bg-[#0b141a] text-gray-300 text-sm">
                <tr>
                  <th className="p-4">Nozzle</th>
                  {PRESSURES.map((p) => (
                    <th key={p} className="p-4">{p} bar</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {NOZZLES.map((d) => (
                  <tr key={d} className="border-t border-gray-800">
                    <td className="p-4 font-semibold">{d.toFixed(1)} mm</td>
                    {PRESSURES.map((p) => (
                      <td key={p} className="p-4 text-gray-300">
                        {Math.round(nozzleFlow(d, p))}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-gray-500 text-sm mt-4 max-w-3xl">
            Engineering estimate (sonic flow through the nozzle, discharge
            coefficient 0.8), about ±20%. Actual consumption depends on nozzle
            geometry, stand-off and head losses. Use your machine data where you
            have it.
          </p>
        </div>
      </section>

      {/* SYSTEM */}
      <section className="bg-[#050a0d] py-20 px-6 border-y border-gray-800">
        <div className="max-w-7xl mx-auto">
          <p className="text-green-400 uppercase tracking-wider font-semibold text-sm">
            The complete system
          </p>

          <h2 className="text-3xl md:text-4xl font-bold mt-3">
            From compressed air to the cutting nozzle
          </h2>

          <p className="text-gray-300 mt-5 max-w-3xl leading-relaxed">
            The generator is one link in a chain. TechnoCore supplies{" "}
            <Link href="/products/nitrogen" className="text-green-400 hover:text-green-300 underline underline-offset-4">
              OMEGA AIR N-GEN PSA nitrogen generators
            </Link>{" "}
            and quotes the surrounding{" "}
            <Link href="/products/compressors" className="text-green-400 hover:text-green-300 underline underline-offset-4">
              compressor
            </Link>
            ,{" "}
            <Link href="/products/air-dryers" className="text-green-400 hover:text-green-300 underline underline-offset-4">
              dryer
            </Link>{" "}
            and{" "}
            <Link href="/products/filtration" className="text-green-400 hover:text-green-300 underline underline-offset-4">
              filtration
            </Link>
            , booster and buffer storage as one package.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-gray-800 border border-gray-800 mt-10">
            {steps.map((s) => (
              <div key={s.n} className="bg-[#081115] p-7">
                <p className="text-green-500 text-xs font-bold tracking-[0.2em]">{s.n}</p>
                <h3 className="text-xl font-semibold mt-3">{s.t}</h3>
                <p className="text-gray-400 mt-2 leading-relaxed text-sm">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CALCULATOR */}
      <section id="calculator" className="bg-black py-20 px-6 scroll-mt-24">
        <div className="max-w-7xl mx-auto">
          <p className="text-green-400 uppercase tracking-wider font-semibold text-sm">
            Cost calculator
          </p>

          <h2 className="text-3xl md:text-4xl font-bold mt-3">
            Delivered nitrogen vs on-site generation
          </h2>

          <p className="text-gray-300 mt-5 mb-10 max-w-3xl leading-relaxed">
            Enter your nozzle and pressure (or your known flow), how long gas
            flows each day and what you pay for nitrogen today. The calculator
            compares your annual gas bill with the running cost of an on-site
            system.
          </p>

          <Calculator />
        </div>
      </section>

      {/* WHEN NOT */}
      <section className="bg-[#050a0d] py-20 px-6 border-y border-gray-800">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12">
          <div>
            <p className="text-green-400 uppercase tracking-wider font-semibold text-sm">
              Straight answer
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              When a generator is not the right answer
            </h2>
          </div>

          <div className="text-gray-300 leading-relaxed space-y-4">
            <p>
              A generator pays back on regular nitrogen use. If you cut
              stainless only now and then, or use under roughly 500 Nm³ a
              month, cylinders can be cheaper and simpler. If your work is thin
              mild steel where a little oxidation is acceptable, clean dry air
              may be enough.
            </p>
            <p>
              Tell us what you cut and how often. If a generator does not make
              sense, we will say so, and we can still supply the{" "}
              <Link href="/products/compressors" className="text-green-400 hover:text-green-300 underline underline-offset-4">
                compressor
              </Link>
              ,{" "}
              <Link href="/products/air-dryers" className="text-green-400 hover:text-green-300 underline underline-offset-4">
                dryer
              </Link>{" "}
              and{" "}
              <Link href="/products/filtration" className="text-green-400 hover:text-green-300 underline underline-offset-4">
                filters
              </Link>{" "}
              for an air-assist setup.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-black py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <p className="text-green-400 uppercase tracking-wider font-semibold text-sm">
            FAQ
          </p>

          <h2 className="text-3xl md:text-4xl font-bold mt-3">
            Nitrogen for laser cutting: common questions
          </h2>

          <div className="mt-10 divide-y divide-gray-800 border-y border-gray-800">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="cursor-pointer font-semibold list-none flex justify-between gap-4">
                  {f.q}
                  <span className="text-green-400 group-open:rotate-45 transition">+</span>
                </summary>
                <p className="text-gray-300 leading-relaxed mt-3">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ENQUIRY */}
      <section id="enquiry" className="bg-black py-20 px-6 border-t border-green-500/30 scroll-mt-24">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-[0.8fr_1.2fr] gap-12">
          <div>
            <p className="text-green-400 uppercase tracking-wider font-semibold text-sm">
              Laser cutting enquiry
            </p>

            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              Send your laser details
            </h2>

            <p className="text-gray-300 mt-5 leading-relaxed">
              Tell us the machine, materials and what you pay for nitrogen
              today. We will size the system and send an indicative quotation.
            </p>

            <div className="mt-8 space-y-2 text-gray-300">
              <a href="mailto:sales@technocore.ie" className="block hover:text-green-400">
                sales@technocore.ie
              </a>
              <a href="tel:+353874386157" className="block hover:text-green-400">
                +353 87 438 6157
              </a>
            </div>
          </div>

          <form
            action="https://api.web3forms.com/submit"
            method="POST"
            className="border border-green-500/50 bg-gray-900 rounded-2xl p-6 md:p-8"
          >
            <input type="hidden" name="access_key" value="e03d7d9e-dae5-4631-a549-b15e9e45c508" />
            <input type="hidden" name="subject" value="Laser cutting nitrogen enquiry - TechnoCore" />
            <input type="hidden" name="from_name" value="TechnoCore Website" />
            <input type="hidden" name="redirect" value="https://www.technocore.ie/thanks" />
            <input
              type="checkbox"
              name="botcheck"
              style={{ display: "none" }}
              tabIndex={-1}
              autoComplete="off"
            />

            <div className="grid sm:grid-cols-2 gap-5">
              <input name="name" required aria-label="Name" placeholder="Name *" className={inputCls} />
              <input name="company" aria-label="Company" placeholder="Company" className={inputCls} />
              <input type="email" name="email" required aria-label="Email" placeholder="Email *" className={inputCls} />
              <input name="phone" aria-label="Phone" placeholder="Phone" className={inputCls} />
              <input name="lasers" aria-label="Lasers" placeholder="Lasers (number, kW, make)" className={inputCls} />
              <input name="materials" aria-label="Materials" placeholder="Materials and thicknesses" className={inputCls} />
              <input name="nozzle_pressure" aria-label="Nozzle and pressure" placeholder="Nozzle size / cutting pressure" className={inputCls} />
              <input name="current_supply" aria-label="Current nitrogen supply" placeholder="Current supply and monthly use" className={inputCls} />

              <div className="sm:col-span-2">
                <textarea
                  name="message"
                  rows={4}
                  aria-label="Message"
                  placeholder="Anything else we should know"
                  className={inputCls}
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 bg-green-500 hover:bg-green-400 text-black px-8 py-3 rounded-lg font-semibold transition"
            >
              Send laser details →
            </button>

            <p className="text-xs text-gray-500 mt-4">
              By submitting this form, you agree to our{" "}
              <Link href="/privacy-policy" className="underline hover:text-gray-300">
                Privacy Policy
              </Link>
              .
            </p>
          </form>
        </div>
      </section>

      <IrelandCoverage product="nitrogen systems for laser cutting" />
    </SiteLayout>
  );
}
