import React from "react";
import SiteHeader from "./SiteHeader";
import Link from "next/link";
import Image from "next/image";
import CookieConsent from "./CookieConsent";

export default function TechnoCoreLanding() {
  const solutions = [
    {
      title: "Compressed Air Treatment",
      description:
        "Drying, filtration, condensate management and air quality solutions designed around your process requirements.",
      href: "/compressed-air-treatment-ireland",
      image: "/images/rdp-dryer.jpg",
      tag: "AIR QUALITY",
      alt: "Refrigerated compressed air dryer for industrial compressed air treatment",
      contain: true,
    },
    {
      title: "Nitrogen Generation",
      description:
        "On-site PSA nitrogen generation systems with purity up to 99.999%, from standalone units to complete skid and containerised packages.",
      href: "/products/nitrogen",
      image: "/images/n2-generator.jpg",
      tag: "ON-SITE N₂",
      alt: "PSA nitrogen generator for on-site industrial nitrogen supply",
      contain: true,
    },
    {
      title: "Oxygen Generation",
      description:
        "Industrial PSA oxygen generation solutions for reliable on-site gas supply and reduced dependence on delivered cylinders.",
      href: "/products/oxygen",
      image: "/images/o2-skid.jpg",
      tag: "ON-SITE O₂",
      alt: "Skid-mounted PSA oxygen generator for industrial use",
      contain: false,
    },
    {
      title: "Industrial Filtration",
      description:
        "Coalescing, particulate, activated carbon and specialist filtration for compressed air and industrial gases.",
      href: "/products/filtration",
      image: "/images/filtration-units.jpg",
      tag: "FILTRATION",
      alt: "Industrial compressed air filter housings",
      contain: true,
    },
    {
      title: "Industrial Cooling",
      description:
        "Process chillers and cooling systems for industrial equipment, manufacturing and production applications.",
      href: "/products/chillers",
      image: "/images/chiller-pci.jpg",
      tag: "PROCESS COOLING",
      alt: "Industrial process water chiller",
      contain: false,
    },
    {
      title: "Paint Booth Air Preparation",
      description:
        "Point-of-use compressed air filtration for spray painting, automotive refinishing and industrial coating applications.",
      href: "/products/paint-booth",
      image: "/images/paint-booth.jpg",
      tag: "SPRAY FINISHING",
      alt: "Compressed air filtration unit for spray paint booth",
      contain: true,
    },
  ];

  const engineeringSteps = [
    { number: "01", title: "Assess", text: "Understand process demand, pressure, purity and air quality requirements." },
    { number: "02", title: "Design", text: "Configure the system around operating conditions and future capacity." },
    { number: "03", title: "Supply", text: "Provide selected equipment and the complete required system package." },
    { number: "04", title: "Install", text: "Coordinate installation and integration into existing infrastructure." },
    { number: "05", title: "Commission", text: "Verify operation, controls, performance and system parameters." },
    { number: "06", title: "Support", text: "Provide practical technical support throughout system operation." },
  ];

  const industries = [
    { number: "01", title: "Pharmaceutical", lines: ["Clean compressed air", "Process gases", "Critical air quality"] },
    { number: "02", title: "Medical Devices", lines: ["Controlled manufacturing", "Clean utilities", "Process gases"] },
    { number: "03", title: "Food & Beverage", lines: ["Production air", "Packaging nitrogen", "Dry & filtered utilities"] },
    { number: "04", title: "Manufacturing", lines: ["Automation utilities", "Production air", "Reliable plant supply"] },
    { number: "05", title: "Laser Cutting", lines: ["High-purity nitrogen", "Assist gas for cutting", "Stable gas supply"], href: "/products/nitrogen/laser-cutting" },
    { number: "06", title: "Electronics", lines: ["Sensitive production", "Clean process air", "Inert gas systems"] },
    { number: "07", title: "Automotive", lines: ["Compressed air treatment", "Nitrogen applications", "Production utilities"] },
    { number: "08", title: "Process Industry", lines: ["Engineered utility packages", "Gas systems", "Demanding applications"] },
  ];

  const engineeredSystems = [
    { title: "Air Quality", text: "Pressure · Dew Point · ISO 8573-1" },
    { title: "Gas Generation", text: "Nitrogen · Oxygen · Purity" },
    { title: "Integration", text: "Skid · Container · Controls" },
    { title: "Lifecycle", text: "Design · Commissioning · Support" },
  ];

  const footerSolutions = [
    { label: "Compressed Air", href: "/compressed-air-treatment-ireland" },
    { label: "Nitrogen", href: "/products/nitrogen" },
    { label: "Oxygen", href: "/products/oxygen" },
    { label: "Air Compressors", href: "/products/compressors" },
    { label: "Piston Compressors", href: "/products/compressors/piston" },
    { label: "Screw Compressors", href: "/products/compressors/screw" },
    { label: "Oil-Free Compressors", href: "/products/compressors/oil-free" },
    { label: "Air Dryers", href: "/products/air-dryers" },
    { label: "Refrigerated Air Dryers", href: "/products/air-dryers/refrigerated" },
    { label: "Desiccant Air Dryers", href: "/products/air-dryers/adsorption" },
    { label: "Filtration", href: "/products/filtration" },
    { label: "Chillers", href: "/products/chillers" },
    { label: "Paint Booth Air Preparation", href: "/products/paint-booth" },
    { label: "Air Quality Monitoring", href: "/products/air-quality-monitoring" },
    { label: "Medical & Breathing Air", href: "/products/medical-breathing-air-treatment" },
  ];

  const footerCompany = [
    { label: "All Products", href: "/products" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Returns & Refunds Policy", href: "/returns-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
  ];

  const inputClass =
    "w-full bg-[#edf1ee] border border-black/15 px-4 py-3.5 text-black placeholder:text-gray-500 outline-none focus:border-green-700";

  return (
    <div className="min-h-screen bg-[#050806] text-white overflow-hidden">
      <style jsx global>{`
        html,
        body,
        #__next {
          margin: 0;
          background: #050806;
        }
      `}</style>

      <SiteHeader />

      <main>

      {/* HERO */}
      <section className="relative min-h-[760px] lg:min-h-[800px] flex items-center pt-[76px] lg:pt-[96px]">
        <div className="absolute inset-0">
          <Image
            src="/images/nitrogen-hero.png"
            alt="Nitrogen generator and compressed air treatment system installed at an industrial site in Ireland"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center brightness-[1.15]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/55 to-black/5" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050806]/95 via-transparent to-black/20" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <div className="max-w-3xl py-20">
            <div className="inline-flex items-center gap-3 mb-7">
              <span className="w-8 h-px bg-green-400" />
              <span className="text-green-400 text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase">
                Industrial Engineering · Ireland
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[68px] font-bold leading-[1.04] tracking-tight">
              Industrial Compressed Air
              <span className="block">&amp; Gas Systems</span>
              <span className="block text-green-400">for Ireland</span>
            </h1>

            <p className="mt-7 text-lg sm:text-xl text-gray-200 leading-relaxed max-w-2xl">
              Engineering, supply and integration of compressed air treatment,
              nitrogen and oxygen generation, filtration, cooling and complete
              industrial utility systems across Ireland.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row gap-4">
              <a
                href="#enquiry"
                className="inline-flex justify-center items-center bg-green-500 hover:bg-green-400 text-black font-semibold px-7 py-4 rounded-md transition"
              >
                Discuss Your Project
                <span className="ml-3">→</span>
              </a>

              <a
                href="#solutions"
                className="inline-flex justify-center items-center border border-white/30 hover:border-green-400 bg-black/20 text-white px-7 py-4 rounded-md transition"
              >
                Explore Solutions
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
              <span className="text-gray-300">Looking for equipment?</span>
              <Link href="/products/air-dryers" className="text-green-400 hover:text-green-300 underline underline-offset-4">Compressed Air Dryers</Link>
              <Link href="/products/air-dryers/refrigerated" className="text-green-400 hover:text-green-300 underline underline-offset-4">Refrigerated Dryers</Link>
              <Link href="/products/air-dryers/adsorption" className="text-green-400 hover:text-green-300 underline underline-offset-4">Desiccant Dryers</Link>
              <Link href="/products/filtration" className="text-green-400 hover:text-green-300 underline underline-offset-4">Air Filters</Link>
              <Link href="/products" className="text-green-400 hover:text-green-300 underline underline-offset-4">All Products</Link>
            </div>

            <div className="mt-14 pt-7 border-t border-white/20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl">
              {[
                ["Compressed Air", "Treatment & quality"],
                ["Nitrogen", "On-site generation"],
                ["Oxygen", "PSA systems"],
                ["Turnkey", "Integrated systems"],
              ].map(([title, text]) => (
                <div key={title}>
                  <div className="text-white font-semibold">{title}</div>
                  <div className="text-gray-400 text-sm mt-1">{text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="bg-[#d2d9d3] text-black">
        <div className="grid lg:grid-cols-2 min-h-[520px]">
          <div className="flex items-center">
            <div className="max-w-xl ml-auto px-8 lg:px-16 py-20 lg:py-24">
              <p className="text-green-700 font-bold text-sm uppercase tracking-[0.2em] mb-4">
                TechnoCore
              </p>

              <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-[1.06]">
                More than equipment.
                <span className="block text-green-700 mt-1">
                  Engineered around your process.
                </span>
              </h2>

              <p className="text-gray-700 text-lg leading-relaxed mt-7">
                Industrial utilities are rarely a single piece of equipment.
                Pressure, flow, dew point, filtration level, gas purity,
                installation conditions and operating cost all influence the
                final system.
              </p>

              <p className="text-gray-600 leading-relaxed mt-5">
                TechnoCore works with industrial customers to define the
                requirement, select suitable equipment and develop practical
                compressed air and gas solutions for real production environments.
              </p>

              <p className="text-gray-600 leading-relaxed mt-5">
                Equipment is supplied from the OMEGA AIR range, including
                dryers, filters, nitrogen and oxygen generators and chillers.
                TechnoCore is a supplier, not the manufacturer.
              </p>

              <Link
                href="/about"
                className="inline-flex mt-7 text-green-700 hover:text-green-600 font-bold"
              >
                About TechnoCore
                <span className="ml-2">→</span>
              </Link>
            </div>
          </div>

          <div className="relative min-h-[420px] lg:min-h-full">
            <Image
              src="/images/nitrogen-complete-system.png"
              alt="Complete compressed air and nitrogen generation system on a skid"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover brightness-[1.08]"
            />
            <div className="absolute inset-0 hidden lg:block bg-gradient-to-r from-[#d2d9d3]/88 via-[#d2d9d3]/20 to-transparent" />
          </div>
        </div>
      </section>

      {/* SOLUTIONS */}
      <section id="solutions" className="bg-[#07100b]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-28">
          <div className="flex flex-col lg:flex-row justify-between lg:items-end gap-8 mb-14">
            <div className="max-w-3xl">
              <p className="text-green-400 font-semibold text-sm uppercase tracking-[0.2em] mb-4">
                Our Solutions
              </p>

              <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
                Industrial air and gas systems
              </h2>

              <p className="text-gray-400 text-lg mt-5 leading-relaxed">
                From individual treatment components to complete generation and
                utility packages, systems are selected around the requirements
                of the application.
              </p>
            </div>

            <Link
              href="/products"
              className="text-green-400 font-semibold hover:text-green-300"
            >
              View all solutions →
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {solutions.map((solution) => (
              <Link
                key={solution.title}
                href={solution.href}
                className="group overflow-hidden border border-white/15 bg-[#0b130e]"
              >
                <div className="relative h-[280px] bg-[#dce2dd] overflow-hidden">
                  <Image
                    src={solution.image}
                    alt={solution.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className={
                      solution.contain
                        ? "object-contain p-6 transition duration-700 group-hover:scale-[1.03]"
                        : "object-cover brightness-[1.05] transition duration-700 group-hover:scale-105"
                    }
                  />
                </div>

                <div className="p-7 min-h-[220px]">
                  <span className="text-green-400 text-xs font-semibold tracking-[0.18em]">
                    {solution.tag}
                  </span>

                  <h3 className="text-2xl font-bold mt-3">{solution.title}</h3>

                  <p className="text-gray-300 mt-3 leading-relaxed">
                    {solution.description}
                  </p>

                  <div className="mt-6 text-white font-semibold group-hover:text-green-400 transition">
                    Explore solution
                    <span className="ml-2 inline-block group-hover:translate-x-1 transition-transform">
                      →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <span className="text-gray-400">Also:</span>
            <Link href="/products/compressors" className="text-green-400 hover:text-green-300 underline underline-offset-4">Air Compressors</Link>
            <Link href="/products/air-dryers" className="text-green-400 hover:text-green-300 underline underline-offset-4">Compressed Air Dryers</Link>
            <Link href="/products/air-quality-monitoring" className="text-green-400 hover:text-green-300 underline underline-offset-4">Air Quality Monitoring</Link>
            <Link href="/products/medical-breathing-air-treatment" className="text-green-400 hover:text-green-300 underline underline-offset-4">Medical &amp; Breathing Air Treatment</Link>
          </div>
        </div>
      </section>

      {/* ENGINEERING */}
      <section id="engineering" className="bg-[#c6cec7] text-black">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-28">
          <div className="grid lg:grid-cols-[0.65fr_1.35fr] gap-12 items-start">
            <div>
              <p className="text-green-700 font-bold text-sm uppercase tracking-[0.2em] mb-4">
                Engineering Approach
              </p>

              <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
                From requirement
                <span className="block text-green-700">to operating system</span>
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#aeb8b0] border border-[#aeb8b0]">
              {engineeringSteps.map((step) => (
                <div key={step.number} className="bg-[#d4dbd5] p-7 min-h-[220px]">
                  <div className="text-green-700 text-xs font-bold tracking-[0.18em]">
                    {step.number}
                  </div>
                  <div className="w-10 h-px bg-green-700 mt-5" />
                  <h3 className="text-xl font-bold mt-6">{step.title}</h3>
                  <p className="text-gray-700 text-sm mt-3 leading-relaxed">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section id="industries" className="bg-[#030504]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-28">
          <div className="max-w-3xl">
            <p className="text-green-400 font-semibold text-sm uppercase tracking-[0.2em] mb-4">
              Industries
            </p>

            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
              Built for industrial applications
            </h2>

            <p className="text-gray-400 text-lg mt-5">
              Different industries require different levels of air quality,
              gas purity, redundancy and system performance.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10 mt-14">
            {industries.map((industry) => {
              const Tag = industry.href ? Link : "div";
              const tagProps = industry.href ? { href: industry.href } : {};
              return (
              <Tag
                key={industry.number}
                {...tagProps}
                className="block bg-[#07100b] p-8 min-h-[245px] hover:bg-[#0b1710] transition"
              >
                <div className="text-green-500 text-xs font-bold tracking-[0.2em]">
                  {industry.number}
                </div>
                <div className="w-10 h-px bg-green-500 mt-5" />
                <h3 className="text-xl font-semibold mt-7">{industry.title}</h3>
                <div className="mt-5 space-y-2 text-gray-400 text-sm">
                  {industry.lines.map((line) => (
                    <div key={line}>{line}</div>
                  ))}
                  {industry.href && (
                    <div className="pt-2 text-green-400 font-semibold">
                      Nitrogen for laser cutting →
                    </div>
                  )}
                </div>
              </Tag>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY TECHNOCORE */}
      <section className="bg-[#cbd4cc] text-black">
        <div className="grid lg:grid-cols-2 min-h-[560px]">
          <div className="relative min-h-[430px] lg:min-h-full">
            <Image
              src="/images/top-bg.jpg"
              alt="Industrial plant and engineered utility system"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center brightness-[1.08] saturate-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/5 via-transparent to-[#cbd4cc]/88" />
          </div>

          <div className="flex items-center">
            <div className="max-w-xl px-8 lg:px-16 py-20">
              <p className="text-green-800 font-bold text-sm uppercase tracking-[0.2em]">
                Why TechnoCore
              </p>

              <h2 className="text-4xl md:text-5xl font-bold mt-4 tracking-tight leading-[1.07]">
                Technical selection.
                <span className="block text-green-700">Practical engineering.</span>
              </h2>

              <p className="text-gray-700 mt-6 text-lg leading-relaxed">
                We focus on building dependable industrial air and gas systems
                rather than simply supplying individual components.
              </p>

              <div className="mt-9 space-y-6">
                {[
                  ["Engineering Selection", "Equipment selected around application, demand and operating requirements."],
                  ["System Integration", "From individual components to complete integrated utility packages."],
                  ["Ireland-Based Support", "Technical support for industrial customers and projects across Ireland."],
                  ["Practical Solutions", "Solutions focused on reliability, efficiency and real production conditions."],
                ].map(([title, text]) => (
                  <div key={title} className="flex gap-4">
                    <div className="shrink-0 w-8 h-8 rounded-full border border-green-700 flex items-center justify-center text-green-700 font-bold">
                      ✓
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">{title}</h3>
                      <p className="text-gray-600 mt-1 leading-relaxed">{text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ENGINEERED SYSTEMS */}
      <section className="bg-[#030504] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-24">
          <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-14 lg:gap-20 items-start">
            <div>
              <p className="text-green-400 font-semibold text-sm uppercase tracking-[0.2em]">
                Engineered Systems
              </p>

              <h2 className="text-3xl md:text-5xl font-bold mt-4 tracking-tight leading-tight">
                Built around the
                <span className="block text-green-400">complete process.</span>
              </h2>

              <p className="text-gray-400 text-lg mt-6 leading-relaxed max-w-xl">
                Reliable industrial utilities depend on more than equipment
                selection. Performance comes from matching the complete system
                to the actual process requirement.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-px bg-white/10 border border-white/10">
              {engineeredSystems.map((item, index) => (
                <div key={item.title} className="bg-[#07100b] p-8 min-h-[180px]">
                  <div className="text-green-500 text-xs font-bold tracking-[0.2em]">
                    0{index + 1}
                  </div>
                  <h3 className="text-xl font-semibold mt-5">{item.title}</h3>
                  <p className="text-gray-400 mt-3 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* INDUSTRIAL IMAGE STRIP */}
      <section className="relative h-[240px] overflow-hidden">
        <Image
          src="/images/bottom-bg.jpg"
          alt="Industrial compressed air and gas installation"
          fill
          sizes="100vw"
          className="object-cover object-center brightness-[0.62] contrast-[1.08]"
        />
        <div className="absolute inset-0 bg-black/45" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 h-full flex items-center">
          <div>
            <p className="text-green-400 text-xs font-bold uppercase tracking-[0.22em]">
              Integrated Utility Systems
            </p>

            <h2 className="text-2xl md:text-4xl font-bold mt-3 text-white">
              Complete systems.
              <span className="text-green-400"> One engineered approach.</span>
            </h2>
          </div>
        </div>
      </section>

      {/* TECHNICAL ENQUIRY */}
      <section id="enquiry" className="bg-[#c7d0c8] text-black">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24">
          <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-14 lg:gap-20">
            <div>
              <p className="text-green-800 text-sm font-semibold uppercase tracking-[0.2em]">
                Technical Enquiry
              </p>

              <h2 className="text-4xl md:text-5xl font-bold mt-4 tracking-tight">
                Tell us about
                <span className="block text-green-700">your application.</span>
              </h2>

              <p className="text-gray-700 mt-6 text-lg leading-relaxed">
                Send us your process requirements and we can review the
                application and identify suitable equipment or system options.
              </p>

              <div className="mt-10 space-y-4 text-gray-700">
                <a href="mailto:sales@technocore.ie" className="block hover:text-green-700">
                  sales@technocore.ie
                </a>
                <a href="tel:+353874386157" className="block hover:text-green-700">
                  +353 87 438 6157
                </a>
                <div>Newtownmountkennedy, Co. Wicklow · Ireland</div>
              </div>
            </div>

            <form
              action="https://api.web3forms.com/submit"
              method="POST"
              className="mt-8 max-w-xl mx-auto text-left"
            >
              <input type="hidden" name="access_key" value="e03d7d9e-dae5-4631-a549-b15e9e45c508" />
              <input type="hidden" name="subject" value="New Quotation Enquiry - TechnoCore" />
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
                <input name="name" required aria-label="Name" placeholder="Name *" className={inputClass} />
                <input name="company" aria-label="Company" placeholder="Company" className={inputClass} />
                <input type="email" name="email" required aria-label="Email" placeholder="Email *" className={inputClass} />
                <input name="phone" aria-label="Phone" placeholder="Phone" className={inputClass} />

                <div className="sm:col-span-2">
                  <select
                    name="interest"
                    required
                    aria-label="What do you need?"
                    className="w-full bg-[#edf1ee] border border-black/15 px-4 py-3.5 text-gray-700 outline-none focus:border-green-700"
                  >
                    <option value="">What do you need? *</option>
                    <option>Compressed Air Treatment</option>
                    <option>Nitrogen Generation</option>
                    <option>Oxygen Generation</option>
                    <option>Industrial Filtration</option>
                    <option>Air Dryer</option>
                    <option>Industrial Chiller</option>
                    <option>Turnkey System</option>
                    <option>Other / Technical Enquiry</option>
                  </select>
                </div>

                <input name="flow_capacity" aria-label="Flow / Capacity" placeholder="Flow / Capacity" className={inputClass} />
                <input name="operating_pressure" aria-label="Operating Pressure" placeholder="Operating Pressure" className={inputClass} />

                <div className="sm:col-span-2">
                  <textarea
                    name="message"
                    aria-label="Application / Requirements"
                    rows={5}
                    required
                    placeholder="Application / Requirements *"
                    className={inputClass}
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 bg-green-600 hover:bg-green-500 text-black font-semibold px-8 py-3.5 transition"
              >
                Send Technical Enquiry →
              </button>

              <p className="text-xs text-gray-600 mt-5">
                By submitting this form, you agree to our{" "}
                <Link href="/privacy-policy" className="underline hover:text-gray-900">
                  Privacy Policy
                </Link>
                .
              </p>
            </form>
          </div>
        </div>
      </section>

      </main>

      {/* FOOTER */}
      <footer className="bg-black border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-14">
          <div className="grid md:grid-cols-[1.5fr_1fr_1fr_1fr] gap-10">
            <div>
              <div className="flex items-center gap-2.5 overflow-visible">
                <div className="relative w-[110px] h-[58px] shrink-0 overflow-visible -ml-8">
                  <Image
                    src="/logo.png"
                    alt="TechnoCore"
                    width={132}
                    height={132}
                    className="absolute left-[-4px] top-1/2 -translate-y-1/2 w-[114px] h-[114px] max-w-none object-contain"
                  />
                </div>

                <div>
                  <div className="font-bold text-[27px]">TechnoCore</div>
                  <div className="text-[10px] tracking-[0.23em] uppercase text-gray-400 mt-1">
                    Industrial Engineering
                  </div>
                </div>
              </div>

              <p className="text-gray-400 mt-6 max-w-sm leading-relaxed">
                Industrial compressed air, gas generation, filtration,
                cooling and engineered utility systems in Ireland.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-gray-200">
                Solutions
              </h3>
              <div className="mt-5 space-y-3 text-gray-400">
                {footerSolutions.map((item) => (
                  <Link key={item.href} href={item.href} className="block hover:text-green-400">
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-gray-200">
                Company
              </h3>
              <div className="mt-5 space-y-3 text-gray-400">
                {footerCompany.map((item) => (
                  <Link key={item.href} href={item.href} className="block hover:text-green-400">
                    {item.label}
                  </Link>
                ))}

                <button
                  type="button"
                  onClick={() =>
                    window.dispatchEvent(new Event("technocore:open-cookie-settings"))
                  }
                  className="block hover:text-green-400"
                >
                  Cookie Settings
                </button>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-gray-200">
                Contact
              </h3>
              <div className="mt-5 space-y-3 text-gray-400">
                <a href="mailto:sales@technocore.ie" className="block hover:text-green-400">
                  sales@technocore.ie
                </a>
                <a href="tel:+353874386157" className="block hover:text-green-400">
                  +353 87 438 6157
                </a>
                <div>Newtownmountkennedy, Co. Wicklow, Ireland</div>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-7 border-t border-white/10 flex flex-col md:flex-row justify-between gap-3 text-sm text-gray-500">
            <p>© {new Date().getFullYear()} TechnoCore Limited. All rights reserved.</p>
            <p>
              Based in Newtownmountkennedy, Co. Wicklow · Supporting industrial
              customers throughout Ireland
            </p>
          </div>
        </div>
      </footer>

      <CookieConsent />
    </div>
  );
}
