import Head from "next/head";
import TechnoCoreLanding from "../components/TechnoCoreLanding";

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.technocore.ie/#organization",
      name: "TechnoCore Limited",
      alternateName: "TechnoCore",
      url: "https://www.technocore.ie",
      logo: "https://www.technocore.ie/logo.png",
      email: "sales@technocore.ie",
      foundingDate: "2025-06-20",
      description:
        "Irish supplier of compressed air treatment, nitrogen and oxygen generators, filtration, dryers and industrial chillers (OMEGA AIR equipment).",
      identifier: {
        "@type": "PropertyValue",
        name: "CRO Number",
        value: "791230",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Newtownmountkennedy",
        addressRegion: "Co. Wicklow",
        addressCountry: "IE",
      },
      areaServed: { "@type": "Country", name: "Ireland" },
    },
    {
      "@type": "WebSite",
      "@id": "https://www.technocore.ie/#website",
      url: "https://www.technocore.ie",
      name: "TechnoCore",
      inLanguage: "en-IE",
      publisher: { "@id": "https://www.technocore.ie/#organization" },
    },
  ],
};

export default function Home() {
  return (
    <>
      <Head>
        <title>Compressed Air, Nitrogen & Oxygen Generators Ireland | TechnoCore</title>
        <meta
          name="description"
          content="Supplier of OMEGA AIR compressed air dryers, filters, nitrogen and oxygen generators and industrial chillers in Ireland. Wicklow-based. Request a quote."
        />
        <meta name="robots" content="index, follow" />

        {/* Canonical */}
        <link rel="canonical" href="https://www.technocore.ie/" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="TechnoCore" />
        <meta property="og:locale" content="en_IE" />
        <meta property="og:title" content="TechnoCore | Industrial Compressed Air & Gas Equipment in Ireland" />
        <meta
          property="og:description"
          content="Compressed air treatment, nitrogen and oxygen generators, filtration, dryers and chillers for Irish industry."
        />
        <meta property="og:url" content="https://www.technocore.ie/" />
        <meta property="og:image" content="https://www.technocore.ie/images/preview.jpg" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="TechnoCore | Industrial Compressed Air & Gas Equipment in Ireland" />
        <meta
          name="twitter:description"
          content="Nitrogen and oxygen generators, dryers, filtration and chillers for industry across Ireland."
        />
        <meta name="twitter:image" content="https://www.technocore.ie/images/preview.jpg" />

        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </Head>

      <TechnoCoreLanding />
    </>
  );
}
