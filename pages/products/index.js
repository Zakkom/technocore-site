import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import SiteLayout from "../../components/SiteLayout";

const items = [
  {
    key: "compressors",
    title: "Air Compressors",
    desc: "Piston · Screw · Oil-free · Sized with dryers & filtration",
    href: "/products/compressors",
    img: "/images/compressors/screw-vda.jpg",
  },
  {
    key: "nitrogen",
    title: "Nitrogen Generators",
    desc: "PSA up to 99.999% N₂ · Skid & containerised · Sizing & quotes",
    href: "/products/nitrogen",
    img: "/images/n2-generator.jpg",
  },
  {
    key: "oxygen",
    title: "Oxygen Generators",
    desc: "PSA up to 95% O₂ · Skid & containerised · On-site supply",
    href: "/products/oxygen",
    img: "/images/o2-skid.jpg",
  },
  {
    key: "ref-dryers",
    title: "Refrigerated Air Dryers",
    desc: "+3 °C PDP · 20–13,200 m³/h",
    href: "/products/air-dryers/refrigerated",
    img: "/images/rdp-dryer.jpg",
  },
  {
    key: "ads-dryers",
    title: "Desiccant (Adsorption) Air Dryers",
    desc: "To −40 °C PDP · Heatless & heat-regenerated",
    href: "/products/air-dryers/adsorption",
    img: "/images/HPR-DRY.jpg",
  },
  {
    key: "filtration",
    title: "Compressed Air Filtration",
    desc: "Coalescing · Particulate · Carbon · Replacement elements",
    href: "/products/filtration",
    img: "/images/filtration-units.jpg",
  },
  {
    key: "paint",
    title: "Paint Booth Air Preparation",
    desc: "Dryers · Multi-stage filters · Point-of-use air",
    href: "/products/paint-booth",
    img: "/images/paint-booth.jpg",
  },
  {
    key: "chillers",
    title: "Industrial Chillers",
    desc: "Process cooling · Compact to large industrial · Install & service",
    href: "/products/chillers",
    img: "/images/chiller-pci.jpg",
  },
  {
    key: "monitoring",
    title: "Air Quality & Monitoring",
    desc: "Dew point · Flow · Leak detection · Air purity",
    href: "/products/air-quality-monitoring",
    img: "/images/monitoring/os-551-p6.jpg",
  },
];

const itemListJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "TechnoCore product ranges",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.title,
    url: `https://www.technocore.ie${it.href}`,
  })),
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.technocore.ie/" },
    { "@type": "ListItem", position: 2, name: "Products", item: "https://www.technocore.ie/products" },
  ],
};

export default function ProductsIndex() {
  return (
    <SiteLayout>
      <Head>
        <title>Compressed Air & Gas Equipment Ireland | Products | TechnoCore</title>
        <meta name="description" content="Industrial compressed air and gas equipment in Ireland: air compressors, nitrogen and oxygen generators, air dryers, filtration, chillers and air quality monitoring. Request a quote from TechnoCore." />
        <link rel="canonical" href="https://www.technocore.ie/products" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Compressed Air & Gas Equipment Ireland | Products | TechnoCore" />
        <meta property="og:description" content="Air compressors, nitrogen and oxygen generators, air dryers, filtration, chillers and monitoring for Irish industry." />
        <meta property="og:url" content="https://www.technocore.ie/products" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      </Head>

      <div className="relative">
  {/* общий фон (не фото продукции) */}
  <div
    className="h-48 md:h-72 bg-cover bg-center"
    style={{ backgroundImage: "url('/images/top-bg.jpg')" }}
  />
  {/* логотип по центру поверх */}
  <div className="absolute inset-0 flex items-center justify-center">
    <div className="relative h-16 md:h-24 w-40 md:w-56 drop-shadow-[0_5px_15px_rgba(0,0,0,0.6)]">
      <Image
        src="/logo.png"
        alt="TechnoCore"
        fill
        sizes="224px"
        className="object-contain"
      />
    </div>
  </div>
</div>

<header className="text-center px-4 pt-6 pb-2">
  <h1 className="text-3xl md:text-4xl font-bold">
    Industrial Compressed Air & Gas Equipment in Ireland
  </h1>
  <p className="text-green-400 mt-2 text-lg md:text-xl">
    Compressors · Nitrogen & Oxygen Generators · Air Dryers · Filtration · Chillers
  </p>
  <p className="text-gray-300 mt-3 max-w-3xl mx-auto">
    TechnoCore is an Irish engineering supplier of compressed air and gas systems: air compressors,
    PSA nitrogen and oxygen generators, dryers, filtration, chillers and monitoring, sized and quoted
    for your process. See our{" "}
    <Link href="/compressed-air-treatment-ireland" className="text-green-400 underline">
      compressed air treatment
    </Link>{" "}
    page for complete systems, or{" "}
    <Link href="/contact" className="text-green-400 underline">
      request a quote
    </Link>.
  </p>
</header>

      <main className="bg-black px-6 py-10">
        <h2 className="text-3xl md:text-4xl font-bold text-green-400 text-center mb-8">
          Product Ranges
        </h2>

        <div className="max-w-7xl mx-auto grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it) => (
            <article key={it.key} className="bg-gray-900 border border-green-500 rounded overflow-hidden flex flex-col">
              <div className="relative w-full h-44 md:h-52 lg:h-56">
                <Image
                  src={it.img}
                  alt={it.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5 grow">
                <h2 className="text-lg font-semibold text-green-400">{it.title}</h2>
                <p className="text-gray-300 mt-2">{it.desc}</p>
              </div>
              <div className="p-5 pt-0">
                <Link href={it.href} className="inline-block bg-green-500 hover:bg-green-600 text-black px-4 py-2 rounded">
                  Learn more
                </Link>
              </div>
            </article>
          ))}
        </div>
      </main>

      {/* нижнее фоновое фото узкое, чтобы не «ломало» десктоп */}
      <div
        className="h-40 md:h-56 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/bottom-bg.jpg')" }}
      />
    </SiteLayout>
  );
}
