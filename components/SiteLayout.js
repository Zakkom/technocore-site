// components/SiteLayout.js
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import CookieConsent from "./CookieConsent";
import SiteHeader from "./SiteHeader";

// Rendered on every page via SiteLayout, so adding a product link here
// closes the internal-linking gap between all product pages at once,
// instead of only on the homepage footer.
const solutions = [
  { label: "Nitrogen Generation", href: "/products/nitrogen" },
  { label: "Oxygen Generation", href: "/products/oxygen" },
  { label: "Air Compressors", href: "/products/compressors" },
  { label: "Piston Compressors", href: "/products/compressors/piston" },
  { label: "Screw Compressors", href: "/products/compressors/screw" },
  { label: "Oil-Free Compressors", href: "/products/compressors/oil-free" },
  { label: "Air Dryers", href: "/products/air-dryers" },
  { label: "Refrigerated Air Dryers", href: "/products/air-dryers/refrigerated" },
  { label: "Desiccant Air Dryers", href: "/products/air-dryers/adsorption" },
  { label: "Industrial Filtration", href: "/products/filtration" },
  { label: "Industrial Chillers", href: "/products/chillers" },
  { label: "Paint Booth Air Preparation", href: "/products/paint-booth" },
  { label: "Air Quality Monitoring", href: "/products/air-quality-monitoring" },
  { label: "Medical & Breathing Air", href: "/products/medical-breathing-air-treatment" },
  { label: "Compressed Air Treatment", href: "/compressed-air-treatment-ireland" },
  { label: "Compressed Air Testing", href: "/services/air-testing" },
  { label: "Nitrogen for Laser Cutting", href: "/products/nitrogen/laser-cutting" },
];

export default function SiteLayout({ children }) {
  const router = useRouter();
  const isHome = router.pathname === "/";
  return (
    <div className="min-h-screen bg-black text-white">
     {/* HEADER */}
<SiteHeader />
      {/* CONTENT */}
      {children}
      {/* Bottom background only on home */}
      {isHome && (
        <div
          className="h-32 md:h-44 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/bottom-bg.jpg')" }}
        />
      )}
      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-black py-14 text-gray-400 text-[15px]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10 text-left">
            <div>
              <Link href="/" className="flex items-center gap-3">
                <Image
                  src="/logo.png"
                  alt="TechnoCore logo"
                  width={72}
                  height={72}
                  className="w-[72px] h-[72px] object-contain"
                />
                <span>
                  <span className="block text-white font-bold text-2xl leading-none">TechnoCore</span>
                  <span className="block text-[10px] uppercase tracking-[0.23em] text-gray-400 mt-1.5">Industrial Engineering</span>
                </span>
              </Link>
              <p className="mt-6 max-w-sm leading-relaxed text-gray-400">
                Industrial compressed air, gas generation, filtration,
                cooling and engineered utility systems in Ireland.
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.15em] text-gray-200 mb-5">Solutions</p>
              <ul className="space-y-3">
                {solutions.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="hover:text-green-400">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.15em] text-gray-200 mb-5">Company</p>
              <ul className="space-y-3">
                <li>
                  <Link href="/products" className="hover:text-green-400">
                    All Products
                  </Link>
                </li>
                <li>
                  <a href="/#gallery" className="hover:text-green-400">
                    Gallery
                  </a>
                </li>
                <li>
                  <Link href="/about" className="hover:text-green-400">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-green-400">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/privacy-policy" className="hover:text-green-400">
                    Privacy Policy
                  </Link>
                </li>
		<li>
                 <Link href="/returns-policy" className="hover:text-green-400">
                  Returns & Refunds Policy
                  </Link>
		</li>
                <li>
                  <Link href="/terms-and-conditions" className="hover:text-green-400">
                    Terms & Conditions
                  </Link>
                </li>

                <li>
                  <button
                    type="button"
                    onClick={() =>
                      window.dispatchEvent(
                        new Event("technocore:open-cookie-settings")
                      )
                    }
                    className="hover:text-green-400"
                  >
                    Cookie Settings
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.15em] text-gray-200 mb-5">Contact</p>
              <ul className="space-y-3">
                <li>
                  <a href="tel:+353874386157" className="hover:text-green-400">
                    +353 87 438 6157
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:sales@technocore.ie"
                    className="hover:text-green-400"
                  >
                    sales@technocore.ie
                  </a>
                </li>
                <li className="text-gray-400">
                  Newtownmountkennedy, Co. Wicklow, Ireland
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-10 pt-6 text-center">
            <p className="text-sm text-gray-400">
              Based in Newtownmountkennedy, Co. Wicklow · Supporting
              industrial customers throughout Ireland
            </p>
            <p className="mt-2">
              © {new Date().getFullYear()} TechnoCore. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
<CookieConsent />
    </div>
  );
}
