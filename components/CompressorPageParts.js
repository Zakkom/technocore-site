// components/CompressorPageParts.js
// Shared pieces for the /products/compressors hub and its sub-pages.
import Link from "next/link";
import Image from "next/image";
import { ArrowIcon, CheckIcon, QuoteButton, BulletList, faqLd } from "./DryerPageParts";

export { ArrowIcon, CheckIcon, QuoteButton, BulletList, faqLd };

export const SITE = "https://www.technocore.ie";

// trail = [["Air Compressors", "/products/compressors"], ["Piston", "/products/compressors/piston"]]
export const compressorBreadcrumbLd = (trail) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
    { "@type": "ListItem", position: 2, name: "Products", item: `${SITE}/products` },
    ...trail.map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 3,
      name,
      item: `${SITE}${path}`,
    })),
  ],
});

export const serviceLd = ({ serviceType, name, description, path }) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType,
  name,
  description,
  provider: { "@type": "Organization", name: "TechnoCore", url: SITE },
  areaServed: { "@type": "Country", name: "Ireland" },
  url: `${SITE}${path}`,
});

export const ProductImage = ({ src, alt, width, height, priority = false, className = "" }) => (
  <div className={`bg-white border border-gray-200 p-4 ${className}`}>
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      sizes="(max-width: 1024px) 100vw, 45vw"
      className="w-full h-auto"
    />
  </div>
);

export const Fact = ({ label, value, dark = false }) => (
  <div className={`border p-5 ${dark ? "border-white/10 bg-white/[0.03]" : "border-gray-200 bg-white"}`}>
    <p className={`text-xs uppercase tracking-[0.16em] font-semibold ${dark ? "text-gray-400" : "text-gray-500"}`}>{label}</p>
    <p className={`font-semibold mt-2 ${dark ? "text-white" : "text-black"}`}>{value}</p>
  </div>
);

export const SpecTable = ({ head, rows, minWidth = 900 }) => (
  <div className="mt-8 overflow-x-auto border border-gray-300">
    <table className="w-full border-collapse text-sm" style={{ minWidth }}>
      <thead>
        <tr className="bg-black text-white text-left">
          {head.map((h) => (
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

export const compressorTypes = [
  {
    key: "piston",
    title: "Piston Compressors",
    href: "/products/compressors/piston",
    image: "/images/compressors/piston-bi-bvi.jpg",
    width: 793,
    height: 597,
    text: "Belt-driven BI, BVI and silent BSIL compressors for workshops and general industry.",
  },
  {
    key: "screw",
    title: "Screw Compressors",
    href: "/products/compressors/screw",
    image: "/images/compressors/screw-vda.jpg",
    width: 777,
    height: 567,
    text: "Direct-driven variable speed VDA and VDM compressors for continuous duty.",
  },
  {
    key: "oil-free",
    title: "Oil-Free Compressors",
    href: "/products/compressors/oil-free",
    image: "/images/compressors/oil-free-xr.jpg",
    width: 636,
    height: 248,
    text: "XA scroll, XR screw and XS piston compressors where oil must be excluded.",
  },
];

export const OtherTypes = ({ current }) => (
  <section className="bg-white text-black">
    <div className="max-w-7xl mx-auto px-6 py-16">
      <h2 className="text-3xl md:text-4xl font-bold text-center">Other air compressor types</h2>
      <div className="grid md:grid-cols-2 gap-6 mt-10 max-w-5xl mx-auto">
        {compressorTypes
          .filter((t) => t.key !== current)
          .map((t) => (
            <Link
              key={t.key}
              href={t.href}
              className="group block border border-gray-200 bg-[#f7f8f7] hover:border-green-600 transition"
            >
              <div className="bg-white p-4 border-b border-gray-200">
                <Image
                  src={t.image}
                  alt={t.title}
                  width={t.width}
                  height={t.height}
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="w-full h-48 object-contain"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold">{t.title}</h3>
                <p className="text-gray-600 mt-2 leading-relaxed">{t.text}</p>
                <span className="inline-flex items-center gap-2 text-green-600 font-semibold mt-4">
                  View {t.title.toLowerCase()}
                  <ArrowIcon />
                </span>
              </div>
            </Link>
          ))}
      </div>
      <p className="text-center mt-8">
        <Link href="/products/compressors" className="text-green-700 underline">
          All air compressors
        </Link>
      </p>
    </div>
  </section>
);

// Dark hero with breadcrumb, H1, intro, four facts, CTA buttons and a product photo.
export const CompressorHero = ({ crumbs, h1a, h1b, intro, facts, image, cta, techAnchor }) => (
  <section className="relative bg-[#0d1412] text-white overflow-hidden">
    <div
      className="absolute inset-0 bg-cover bg-center opacity-25"
      style={{ backgroundImage: "url('/images/top-bg.jpg')" }}
    />
    <div className="relative max-w-7xl mx-auto px-6 py-16 lg:py-24 grid lg:grid-cols-[1.05fr_0.95fr] gap-12 items-center">
      <div>
        <nav aria-label="Breadcrumb" className="text-sm text-gray-400">
          <Link href="/" className="hover:text-green-400">Home</Link>
          <span className="mx-2">›</span>
          <Link href="/products" className="hover:text-green-400">Products</Link>
          {crumbs.map(([label, href]) => (
            <span key={label}>
              <span className="mx-2">›</span>
              {href ? (
                <Link href={href} className="hover:text-green-400">{label}</Link>
              ) : (
                <span className="text-gray-200">{label}</span>
              )}
            </span>
          ))}
        </nav>

        <h1 className="text-5xl md:text-6xl font-bold leading-[1.02] mt-6">
          {h1a}
          <span className="block text-green-400">{h1b}</span>
        </h1>

        <p className="text-gray-300 text-lg md:text-xl leading-relaxed mt-6 max-w-2xl">{intro}</p>

        <div className="grid grid-cols-2 gap-4 mt-8 max-w-xl">
          {facts.map(([label, value]) => (
            <Fact dark key={label} label={label} value={value} />
          ))}
        </div>

        <div className="flex flex-wrap gap-4 mt-9">
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 bg-green-500 hover:bg-green-400 text-black px-7 py-4 font-semibold transition"
          >
            {cta}
            <ArrowIcon />
          </Link>
          {techAnchor && (
            <a
              href={techAnchor}
              className="inline-flex items-center gap-3 border border-white/30 hover:border-green-400 text-white px-7 py-4 font-semibold transition"
            >
              Technical Data ↓
            </a>
          )}
          <a
            href="tel:+353874386157"
            className="inline-flex items-center gap-3 border border-white/30 hover:border-green-400 text-white px-7 py-4 font-semibold transition"
          >
            Call +353 87 438 6157
          </a>
        </div>
      </div>

      <ProductImage
        priority
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
      />
    </div>
  </section>
);

// Related equipment block used on every compressor page.
export const SystemBlock = () => (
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
              "Air quality needed: dryer, filters, oil-free",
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
);

export const FaqSection = ({ title, faqs }) => (
  <section className="bg-white text-black">
    <div className="max-w-5xl mx-auto px-6 py-20">
      <h2 className="text-3xl md:text-4xl font-bold text-center">{title}</h2>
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
);

export const CtaSection = ({ title, text }) => (
  <section className="bg-black text-white">
    <div className="max-w-7xl mx-auto px-6 py-16 text-center">
      <h2 className="text-3xl md:text-4xl font-bold">{title}</h2>
      <p className="text-gray-300 text-lg mt-5 max-w-2xl mx-auto">{text}</p>
      <QuoteButton dark label="Request a Quotation" />
    </div>
  </section>
);

export const AppGrid = ({ title, items, cols = "md:grid-cols-3" }) => (
  <section className="bg-white text-black">
    <div className="max-w-7xl mx-auto px-6 py-20">
      <h2 className="text-3xl md:text-4xl font-bold text-center">{title}</h2>
      <div className={`grid grid-cols-2 ${cols} gap-px bg-gray-300 mt-10 border border-gray-300`}>
        {items.map((item) => (
          <div key={item} className="bg-white px-5 py-7 text-center font-medium">
            {item}
          </div>
        ))}
      </div>
    </div>
  </section>
);
