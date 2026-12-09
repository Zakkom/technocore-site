// pages/_document.js
import { Html, Head, Main, NextScript } from 'next/document';
export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="icon" href="/favicon.ico" type="image/x-icon" />
        <meta name="theme-color" content="#000000" />
        <meta property="og:site_name" content="TechnoCore" />
        <meta property="og:locale" content="en_IE" />
        <meta property="og:image:alt" content="TechnoCore - industrial compressed air and gas systems in Ireland" />
        {/*
          No generic <meta name="description"> here on purpose.
          Each page sets its own unique description via next/head in its
          own <Head>. A description defined here would render before the
          page-level one in the final HTML, and search engines generally
          read the first occurrence — silently overriding every page's
          unique, keyword-targeted description with this one.
        */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": "https://www.technocore.ie/#organization",
              "name": "TechnoCore",
              "legalName": "TechnoCore Limited",
              "alternateName": "TechnoCore Industrial Engineering",
              "url": "https://www.technocore.ie",
              "foundingDate": "2025-06-20",
              "logo": "https://www.technocore.ie/logo.png",
              "image": "https://www.technocore.ie/images/preview.jpg",
              "email": "sales@technocore.ie",
              "telephone": "+353874386157",
              "description":
                "TechnoCore is an Irish industrial engineering company supplying compressed air systems, air compressors, dryers, filtration, nitrogen and oxygen generators and chillers across Ireland.",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "37 Haven Green",
                "addressLocality": "Newtownmountkennedy",
                "addressRegion": "Co. Wicklow",
                "postalCode": "A63 E7P4",
                "addressCountry": "IE"
              },
              "knowsAbout": [
                "Compressed air systems",
                "Air compressors",
                "Compressed air dryers",
                "Compressed air filtration",
                "Nitrogen generators",
                "Oxygen generators",
                "Industrial chillers"
              ],
              "sameAs": [
                "https://www.linkedin.com/company/technocore-ireland",
                "https://www.instagram.com/technocore.ie",
                "https://www.facebook.com/profile.php?id=61586598854615"
              ],
              "contactPoint": [
                {
                  "@type": "ContactPoint",
                  "telephone": "+353874386157",
                  "email": "sales@technocore.ie",
                  "contactType": "sales",
                  "areaServed": "IE",
                  "availableLanguage": ["English"]
                }
              ],
              "areaServed": [
                ...[
                  "Dublin",
                  "Wicklow",
                  "Kildare",
                  "Meath",
                  "Wexford",
                  "Carlow",
                  "Kilkenny",
                  "Tipperary",
                  "Laois",
                  "Cork",
                  "Limerick",
                  "Shannon",
                  "Galway",
                  "Waterford"
                ].map((name) => ({ "@type": "AdministrativeArea", name })),
                { "@type": "Country", "name": "Ireland" }
              ]
            })
          }}
        />
      </Head>
      <body className="bg-black text-white">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}