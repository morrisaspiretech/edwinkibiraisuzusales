import { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import { VEHICLES_DATA } from "@/data/vehicles";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { FaPhone, FaWhatsapp, FaArrowRight, FaCalculator, FaCircleCheck } from "react-icons/fa6";

export const metadata: Metadata = {
  title: "Isuzu Prices in Kenya 2026: Complete Official Price List | Edwin Kibirai",
  description:
    "2026 Isuzu Kenya price list for brand-new D-Max pickups (from KES 3.89M), N-Series & FRR 90 trucks (from KES 3.61M), buses (26–67 seaters), MU-X SUVs & UD Quester prime movers. Call 0768 351 483.",
  keywords: [
    "Isuzu prices Kenya 2026",
    "Isuzu price list Kenya",
    "Isuzu truck price list Kenya",
    "Isuzu D-Max price Kenya 2026",
    "Isuzu FRR 90 price Kenya",
    "Isuzu NQR price Kenya",
    "Isuzu bus price Kenya",
    "Isuzu MU-X price Kenya",
  ],
  alternates: {
    canonical: "https://www.edwinkibiraisuzusales.co.ke/isuzu-prices-kenya/",
  },
  openGraph: {
    title: "Isuzu Prices in Kenya 2026: Complete Official Price List",
    description:
      "Compare verified 2026 showroom prices for all 29 brand-new Isuzu trucks, pickups, SUVs & buses in Nairobi, Kenya with up to 100% bank financing.",
    url: "https://www.edwinkibiraisuzusales.co.ke/isuzu-prices-kenya/",
    type: "website",
    locale: "en_KE",
    images: [{ url: "/vehicles/f-series-truck.webp", alt: "Isuzu Kenya 2026 Price List" }],
  },
};

export default function IsuzuPricesKenyaPage() {
  const allVehicles = Object.values(VEHICLES_DATA);
  const categories = ["Pickups", "SUVs", "Trucks", "Buses"] as const;

  const faqs = [
    {
      q: "What is the cheapest brand-new Isuzu vehicle in Kenya in 2026?",
      a: "Among commercial trucks, the Isuzu NLR 77E chassis starts around KES 3,612,000 (KES 3,923,000 with body). For pickups, the Isuzu D-Max TFR 87 Single Cab 4x2 1.9L starts around KES 3,890,000.",
    },
    {
      q: "Are these prices inclusive of VAT, NTSA registration, and body building?",
      a: "Chassis prices cover the factory cab-and-chassis from Isuzu East Africa with standard 3-year/100,000 km warranty. Complete turnkey packages include body fabrication (dropside, box body, tipper, or NTSA bus body), registration, and insurance quotes upon proforma request.",
    },
    {
      q: "How much deposit is required to finance a new Isuzu in Kenya?",
      a: "Through our partner banks (Co-op Bank, Equity, KCB, NCBA, Stanbic, Family Bank), qualified corporate buyers, SMEs, and SACCOs can access 90% to 100% asset financing (0% to 10% deposit) repayable over 48 to 72 months.",
    },
    {
      q: "How do I get an official proforma invoice for bank asset finance?",
      a: "Call or WhatsApp Edwin Kibirai directly on 0768 351 483 or submit a model request on our Get a Quote page. Official stamped proforma invoices are issued the same day for immediate bank processing.",
    },
  ];

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Official Isuzu Vehicles Price List Kenya 2026",
      numberOfItems: allVehicles.length,
      itemListElement: allVehicles.map((v, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: v.title,
        url: `https://www.edwinkibiraisuzusales.co.ke/vehicles/${v.id}/`,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.edwinkibiraisuzusales.co.ke/" },
        { "@type": "ListItem", position: 2, name: "Isuzu Prices Kenya", item: "https://www.edwinkibiraisuzusales.co.ke/isuzu-prices-kenya/" },
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-white text-[#1a1a1a] font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
      />
      <Navbar />

      <section className="bg-[#141414] text-white py-10 sm:py-12 px-4 sm:px-8 border-b-4 border-[#D62B2B]">
        <div className="max-w-7xl mx-auto">
          <span className="inline-block bg-[#D62B2B] text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 mb-4">
            Enterprise Road Showroom · Updated 2026 Benchmark
          </span>
          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight mb-4 leading-tight">
            Isuzu Prices in Kenya <span className="text-white border-b-4 border-[#D62B2B]">(2026 Official Guide)</span>
          </h1>
          <p className="text-gray-200 text-base sm:text-lg max-w-3xl leading-relaxed mb-8">
            Complete Kenyan showroom price guide covering all brand-new, zero-mileage Isuzu D-Max pickups, mu-X 7-seater SUVs, N-Series &amp; F-Series trucks, passenger buses, and UD Quester prime movers. Backed by Central Farmers Garage (CFG Ltd) and official Isuzu East Africa manufacturer warranty.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/get-quote/"
              className="inline-flex items-center gap-2 bg-[#D62B2B] hover:bg-[#b82222] text-white px-6 py-3.5 font-black text-xs uppercase tracking-widest transition-colors"
            >
              Request Stamped Proforma <FaArrowRight size={12} />
            </Link>
            <Link
              href="/loan-calculator/"
              className="inline-flex items-center gap-2 bg-white text-[#1a1a1a] hover:bg-gray-100 px-6 py-3.5 font-black text-xs uppercase tracking-widest transition-colors"
            >
              <FaCalculator size={13} /> Calculate Monthly Loan
            </Link>
            <a
              href={buildWhatsAppUrl({
                message: "Hi Edwin, please send me the latest 2026 Isuzu price list and stamped proforma.",
                pagePath: "/isuzu-prices-kenya/",
              })}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#15803d] hover:bg-[#166534] text-white px-6 py-3.5 font-black text-xs uppercase tracking-widest transition-colors"
            >
              <FaWhatsapp size={15} /> WhatsApp 0768 351 483
            </a>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-14 space-y-14">
        {categories.map((cat) => {
          const items = allVehicles.filter((v) => v.category === cat);
          return (
            <div key={cat} id={cat.toLowerCase()}>
              <div className="flex flex-wrap items-center justify-between gap-4 mb-5 border-b border-gray-200 pb-3">
                <div>
                  <span className="text-[#D62B2B] text-[10px] font-black uppercase tracking-widest">
                    Brand New · Zero Mileage
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black uppercase text-[#1a1a1a]">
                    Isuzu {cat} Prices in Kenya
                  </h2>
                </div>
                <Link
                  href={
                    cat === "Trucks"
                      ? "/trucks/"
                      : cat === "Buses"
                      ? "/buses/"
                      : cat === "Pickups"
                      ? "/vehicles/d-max/"
                      : "/vehicles/mu-x/"
                  }
                  className="text-xs font-black uppercase tracking-widest text-[#D62B2B] hover:underline flex items-center gap-1"
                >
                  Open {cat} Hub <FaArrowRight size={11} />
                </Link>
              </div>

              <div className="overflow-x-auto border border-gray-200 rounded-lg shadow-sm">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#1a1a1a] text-white uppercase text-[11px] tracking-wider">
                      <th className="py-3.5 px-4 font-black">Model</th>
                      <th className="py-3.5 px-4 font-black">Engine &amp; Drivetrain</th>
                      <th className="py-3.5 px-4 font-black">Capacity / Specs</th>
                      <th className="py-3.5 px-4 font-black">Kenya Showroom Price</th>
                      <th className="py-3.5 px-4 font-black text-right">Details &amp; Quote</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 bg-white">
                    {items.map((v) => {
                      const mainPrice =
                        v.price?.unitPrice ||
                        v.price?.chassisPrice ||
                        "Request Current Proforma";
                      const subPrice =
                        v.price?.withBodyPrice && !v.price?.unitPrice
                          ? `Complete w/ Body: ${v.price.withBodyPrice}`
                          : v.price?.chassisPrice && v.price?.unitPrice
                          ? `Chassis: ${v.price.chassisPrice}`
                          : null;
                      return (
                        <tr key={v.id} className="hover:bg-gray-50 transition-colors">
                          <td className="py-4 px-4 font-black text-[#1a1a1a]">
                            <Link href={`/vehicles/${v.id}/`} className="hover:text-[#D62B2B] underline-offset-2 hover:underline">
                              {v.title}
                            </Link>
                          </td>
                          <td className="py-4 px-4 text-gray-700">
                            {v.quickSpecs.engine} · {v.quickSpecs.transmission}
                          </td>
                          <td className="py-4 px-4 text-gray-700">
                            {v.quickSpecs.payload || v.quickSpecs.power}
                          </td>
                          <td className="py-4 px-4">
                            <span className="font-black text-[#D62B2B] block">{mainPrice}</span>
                            {subPrice && <span className="text-[11px] text-gray-600">{subPrice}</span>}
                          </td>
                          <td className="py-4 px-4 text-right whitespace-nowrap">
                            <Link
                              href={`/vehicles/${v.id}/`}
                              className="inline-block bg-[#1a1a1a] hover:bg-[#D62B2B] text-white px-3.5 py-2 text-[11px] font-black uppercase tracking-wider rounded transition-colors"
                            >
                              Specs &amp; Finance
                            </Link>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          );
        })}

        {/* Why Buy Through Edwin */}
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 sm:p-10">
          <h2 className="text-2xl font-black uppercase mb-6">Included With Every New Isuzu Purchase</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            {[
              {
                step: "01",
                title: "Official Isuzu East Africa Warranty",
                desc: "Every unit comes with full factory warranty and authorized 3S service center coverage nationwide.",
              },
              {
                step: "02",
                title: "Same-Day Bank Proforma Invoices",
                desc: "Prepared for Co-op Bank, Equity, KCB, NCBA, Stanbic, Family Bank & SACCO asset finance desks.",
              },
              {
                step: "03",
                title: "Turnkey Body Fabrication",
                desc: "From tippers and box bodies to NTSA 33/51/67-seater buses, delivered inspection-ready across 47 counties.",
              },
            ].map((item) => (
              <div key={item.title} className="bg-white p-6 rounded-xl border border-gray-200 border-t-4 border-t-[#D62B2B]">
                <span className="inline-block text-[10px] font-black uppercase tracking-widest text-[#D62B2B] mb-2">
                  BENEFIT {item.step}
                </span>
                <h3 className="font-black text-base uppercase text-[#141414] mb-1.5">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQs */}
        <div>
          <h2 className="text-2xl font-black uppercase mb-6">Isuzu Kenya Pricing FAQs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="bg-gray-50 border border-gray-200 rounded-lg p-5">
                <h3 className="font-black text-base text-[#1a1a1a] mb-2">{faq.q}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Banner */}
        <div className="bg-[#1a1a1a] text-white rounded-xl p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-black uppercase mb-1">Need Exact Turnkey Pricing Today?</h2>
            <p className="text-gray-300 text-sm">Speak directly with Edwin Kibirai at our Enterprise Road Nairobi desk.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="tel:0768351483" className="inline-flex items-center gap-2 bg-[#D62B2B] hover:bg-[#b82222] text-white px-6 py-3.5 font-black text-xs uppercase tracking-widest rounded">
              <FaPhone size={13} /> Call 0768 351 483
            </a>
            <Link href="/asset-financing/" className="inline-flex items-center gap-2 border border-white/30 hover:bg-white hover:text-black text-white px-6 py-3.5 font-black text-xs uppercase tracking-widest rounded transition-colors">
              View Bank Financing Guide
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
