import { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import { VEHICLES_DATA } from "@/data/vehicles";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { FaPhoneAlt } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa6";

export const metadata: Metadata = {
  title: "Isuzu Trucks Kenya Prices & Specs 2026 | Edwin Kibirai Isuzu Sales",
  description: "Official 2026 specs & price guide for Isuzu Trucks in Kenya. NLR 77E, NMR 85H, NQR 81K, NQR Xtra, NPS 81H, FRR 90N, FVR 90, FVZ Tipper & UD Quester prime movers in Nairobi.",
  keywords: [
    "Isuzu trucks Kenya", "Isuzu commercial vehicles Kenya", "Isuzu N-Series Kenya", "Isuzu F-Series Kenya",
    "Isuzu FRR90 price Kenya", "Isuzu NQR81K price", "Isuzu NMR85H price", "Isuzu NLR77E price", "Isuzu FVR90 price", "Isuzu FVZ34N Tipper",
    "UD Quester Kenya", "Isuzu truck financing Kenya", "Isuzu tipper Kenya", "Isuzu refrigerated truck Nairobi"
  ],
  alternates: {
    canonical: "https://www.edwinkibiraisuzusales.co.ke/trucks/",
  },
  openGraph: {
    title: "Isuzu Trucks Kenya Prices & Specs 2026 | Edwin Kibirai Isuzu Sales",
    description: "Official 2026 specs & price guide for Isuzu N-Series, F-Series, Tippers & UD Quester prime movers in Nairobi, Kenya.",
    url: "https://www.edwinkibiraisuzusales.co.ke/trucks/",
    type: "website",
    locale: "en_KE",
    images: [{ url: "/vehicles/f-series-truck.webp", alt: "Isuzu Commercial Trucks Kenya" }],
  },
};

export default function TrucksHub() {
  const truckFaqs = [
    {
      q: "How much is an Isuzu FRR 90 truck in Kenya in 2026?",
      a: "The Isuzu FRR 90 (11-tonne GVW, 7-8 tonne payload) chassis starts from approximately Ksh 6,800,000 to Ksh 7,600,000 before body building. Full packages with standard cargo or box bodies range from Ksh 7.5M to Ksh 8.5M. Asset financing is available from 10% deposit through Edwin Kibirai (0768 351 483).",
    },
    {
      q: "What is the price of an Isuzu NQR 81 truck in Kenya?",
      a: "The Isuzu NQR 81K (8.5-tonne GVW, 5.5-6 tonne payload) is priced from approx Ksh 4,775,000, while the extended chassis NQR Xtra Long is approx Ksh 5,250,000. Body fabrication options include dropside, box body, curtainsider, and refrigerated units.",
    },
    {
      q: "How much is an Isuzu NMR 85 and NLR 77 truck in Kenya?",
      a: "The Isuzu NLR 77E (4.5-tonne GVW, 2.5-3.0 tonne payload) starts around Ksh 3,850,000, while the Isuzu NMR 85H (5.5-tonne GVW, 3.5 tonne payload) starts around Ksh 4,350,000. Both qualify for up to 95% asset financing with Edwin Kibirai.",
    },
    {
      q: "What is the price of UD Quester prime movers in Kenya?",
      a: "UD Quester 6x4 tractor-only models: UD Quester GWE 420 MT is Ksh 14,000,000; UD Quester GWE 440 AMT is Ksh 15,900,000; UD Quester GWE 460 AMT is Ksh 16,450,000. All include factory warranty and nationwide service support.",
    },
    {
      q: "How do I get asset financing for an Isuzu commercial truck in Kenya?",
      a: "Edwin Kibirai partners with Co-operative Bank, Equity Bank, KCB, NCBA, Family Bank, and major transport SACCOs. You can obtain up to 80%–95% financing with repayment tenures between 12 and 60 months with minimal documentation.",
    },
  ];

  const lightDuty = [
    {
      id: "n-series-nlr",
      model: "Isuzu NLR 77 E",
      category: "Light Duty (N-Series)",
      engine: "4JH1-TC 3.0L Turbo Diesel",
      power: "130 HP @ 2,800 rpm | 380 Nm",
      gvw: "4,500 kg (4.5 Ton)",
      payload: "Approx 2.5 - 3.0 Ton",
      transmission: "5-Speed Manual (MYY5T)",
      idealFor: "Urban courier, bakery, FMCG distribution, narrow city access",
    },
    {
      id: "n-series-nmr85",
      model: "Isuzu NMR 85 H",
      category: "Light Duty (N-Series)",
      engine: "4JJ1-TC 3.0L Common Rail",
      power: "130 HP @ 2,800 rpm | 380 Nm",
      gvw: "5,500 kg (5.5 Ton)",
      payload: "Approx 3.5 Ton",
      transmission: "5-Speed Manual",
      idealFor: "Supermarket logistics, furniture transport, medium urban deliveries",
    },
    {
      id: "n-series-nqr81",
      model: "Isuzu NQR 81 K",
      category: "Light-to-Medium Duty (N-Series)",
      engine: "4HK1-TCN 5.2L Turbo Intercooled",
      power: "150 HP @ 2,600 rpm | 404 Nm",
      gvw: "8,500 kg (8.5 Ton)",
      payload: "Approx 5.5 - 6.0 Ton",
      transmission: "6-Speed Manual (MYY6S)",
      idealFor: "Hardware cargo, beverage distribution, medium box body logistics",
    },
    {
      id: "n-series-nqr-xtra",
      model: "Isuzu NQR Xtra Long",
      category: "High Volume Light Duty",
      engine: "4HK1-TCN 5.2L Turbo Intercooled",
      power: "150 HP @ 2,600 rpm | 404 Nm",
      gvw: "9,000 kg (9.0 Ton)",
      payload: "Approx 6.0 Ton (Extended Deck)",
      transmission: "6-Speed Manual",
      idealFor: "High volume, low density goods (mattresses, plastics, agricultural cartons)",
    },
    {
      id: "n-series-nps",
      model: "Isuzu NPS 81 H (4x4)",
      category: "All-Terrain 4WD Truck",
      engine: "4HK1-TCN 5.2L Turbo Diesel",
      power: "150 HP @ 2,600 rpm | 404 Nm",
      gvw: "7,500 kg (7.5 Ton 4x4)",
      payload: "Approx 4.5 Ton Off-Road",
      transmission: "5-Speed Manual with High/Low Transfer Case",
      idealFor: "Remote telecoms maintenance, power lines, NGO desert relief, safari support",
    },
  ];

  const mediumHeavyDuty = [
    {
      id: "f-series-frr90n",
      model: "Isuzu FRR 90 N",
      category: "Medium Duty King (F-Series)",
      engine: "4HK1-TCC 5.2L Turbo Intercooled",
      power: "190 HP @ 2,600 rpm | 510 Nm",
      gvw: "11,000 kg (11.0 Ton)",
      payload: "Approx 7.0 - 8.0 Ton",
      transmission: "6-Speed Manual (MZW6P)",
      idealFor: "Inter-county long haul, grain transport, 33-seater bus chassis, general cargo",
    },
    {
      id: "f-series-fvr90l",
      model: "Isuzu FVR 90 L / P",
      category: "Heavy Medium Duty (4x2)",
      engine: "6HK1-TCN 7.8L 6-Cylinder Diesel",
      power: "240 HP @ 2,400 rpm | 706 Nm",
      gvw: "15,000 kg - 18,000 kg",
      payload: "Approx 10.0 - 12.0 Ton",
      transmission: "6-Speed Manual",
      idealFor: "Heavy bulk cargo, medium fuel tankers, flatbeds with crane",
    },
    {
      id: "f-series-fvz34n",
      model: "Isuzu FTS 34 K / L (4x4)",
      category: "Severe-Duty 4WD Heavy Truck",
      engine: "6HK1-TCN 7.8L 6-Cylinder Turbo",
      power: "240 HP @ 2,400 rpm | 706 Nm",
      gvw: "14,000 kg (4x4 Heavy)",
      payload: "Approx 8.0 Ton Severe Duty",
      transmission: "6-Speed Manual with 4x4 Transfer Case",
      idealFor: "Military, disaster response, unpaved mining & drilling corridors",
    },
    {
      id: "f-series-fvz34n",
      model: "Isuzu FVZ 34 N Tipper",
      category: "Heavy Tipper Chassis (6x4)",
      engine: "6HK1-TCS 7.8L Heavy Duty Turbo",
      power: "280 HP @ 2,400 rpm | 882 Nm",
      gvw: "26,000 kg (26.0 Ton)",
      payload: "Approx 16.0 - 18.0 Ton (10-14 CBM)",
      transmission: "9-Speed Manual (ZF / Isuzu)",
      idealFor: "Quarries, sand harvesting, road construction, heavy ballast transport",
    },
    {
      id: "f-series-fvz34t",
      model: "Isuzu FVZ 34 T Cargo",
      category: "Heavy Long-Wheelbase Cargo (6x4)",
      engine: "6HK1-TCS 7.8L 6-Cylinder Turbo",
      power: "280 HP @ 2,400 rpm | 882 Nm",
      gvw: "26,000 kg (26.0 Ton)",
      payload: "Approx 16.0 - 18.0 Ton",
      transmission: "9-Speed Manual",
      idealFor: "Heavy agricultural haulage (tea, coffee, sugarcane), drop side and container chassis",
    },
    {
      id: "movers",
      model: "UD Quester GWE 460 AMT",
      category: "Extra Heavy Commercial (6x4 Tractor Only)",
      engine: "GH11E 10.8L Turbo Diesel (Euro 3/5)",
      power: "460 HP @ 1,800 rpm | 2,200 Nm",
      gvw: "Up to 80,000 kg Gross Combination Mass (GCM)",
      payload: "Ksh 16,450,000 (Tractor Only · Financing Available)",
      transmission: "ESCOT-E 12-Speed Automated Manual (AMT)",
      idealFor: "Northern Corridor cross-border transit, heavy 40ft container haulage, clinker & bulk cargo",
    },
    {
      id: "movers",
      model: "UD Quester GWE 440 AMT",
      category: "Extra Heavy Commercial (6x4 Tractor Only)",
      engine: "GH11E 10.8L Turbo Diesel (Euro 3/5)",
      power: "440 HP @ 1,800 rpm | 2,000 Nm",
      gvw: "Up to 80,000 kg Gross Combination Mass (GCM)",
      payload: "Ksh 15,900,000 (Tractor Only · Financing Available)",
      transmission: "ESCOT-E 12-Speed Automated Manual (AMT)",
      idealFor: "Mombasa-Nairobi-Kampala container freight, fuel tankers, cement & clinker haulage",
    },
    {
      id: "movers",
      model: "UD Quester GWE 420 MT",
      category: "Extra Heavy Commercial (6x4 Tractor Only)",
      engine: "GH11E 10.8L Turbo Diesel (Euro 3/5)",
      power: "420 HP @ 1,800 rpm | 2,000 Nm",
      gvw: "Up to 80,000 kg Gross Combination Mass (GCM)",
      payload: "Ksh 14,000,000 (Tractor Only · Financing Available)",
      transmission: "12-Speed Heavy Haulage Manual (MT)",
      idealFor: "Long-haul highway logistics, flatbed semi-trailers, heavy construction transport",
    },
  ];

  const applications = [
    { name: "Box Body & Courier", desc: "Dry freight transport with aerodynamic cab fairings and security roller shutters." },
    { name: "Refrigerated (Cold Chain)", desc: "Insulated polyurethane panels with Carrier or Thermo King refrigeration units down to -20°C." },
    { name: "Hydraulic Tipper", desc: "Hardox reinforced steel dump bodies for aggregate, ballast, sand, and excavation." },
    { name: "Fuel & Water Bowser", desc: "Epoxy-lined potable water tanks or multi-compartment certified petroleum tanks." },
    { name: "Dropside & Flatbed", desc: "Heavy hardwood or high-tensile steel folding dropsides for general open freight." },
    { name: "Curtainsider", desc: "Fast-loading tautliner bodies optimized for beverage crates and palletized distribution." },
  ];

  const truckSchemas = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": truckFaqs.map((faq) => ({
        "@type": "Question",
        "name": faq.q,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.a,
        },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.edwinkibiraisuzusales.co.ke/",
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Commercial Trucks",
          "item": "https://www.edwinkibiraisuzusales.co.ke/trucks/",
        },
      ],
    },
  ];

  return (
    <div className="bg-white min-h-screen text-[#1a1a1a]">
      <Navbar />
      {/* Structured Schema Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(truckSchemas) }}
      />

      {/* Hero Header */}
      <section className="bg-[#141414] text-white py-10 sm:py-12 px-4 sm:px-6 border-b-4 border-[#D62B2B]">
        <div className="max-w-7xl mx-auto">
          <span className="inline-block bg-[#D62B2B] text-white font-black tracking-widest text-[10px] uppercase px-3 py-1 mb-3">
            Authorized Dealer · Kenya &amp; East Africa
          </span>
          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight mb-4 leading-tight">
            Isuzu Commercial Trucks <span className="text-[#FF6B6B] block">N-Series, F-Series &amp; UD Quester</span>
          </h1>
          <p className="text-sm sm:text-base text-gray-200 max-w-3xl leading-relaxed mb-6">
            From 4.5-ton inner-city distribution vans to 26-ton heavy-duty construction tippers and cross-border 6x4 prime movers. Delivered road-ready with KEBS/NTSA bodies and up to 95% bank financing.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/get-quote/"
              className="bg-[#D62B2B] hover:bg-[#b82222] text-white font-black text-xs uppercase tracking-wider px-6 py-3.5 min-h-[44px] rounded-lg inline-flex items-center transition-colors"
            >
              Request Price List &amp; Quotation
            </Link>
            <Link
              href="/loan-calculator/"
              className="bg-white/10 hover:bg-white/20 text-white font-black text-xs uppercase tracking-wider px-6 py-3.5 min-h-[44px] rounded-lg border border-white/25 inline-flex items-center transition-colors"
            >
              Asset Financing (Up to 95%)
            </Link>
          </div>
        </div>
      </section>

      {/* Model Spec Section: Light Duty */}
      <section className="py-12 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="border-b border-gray-200 pb-4 mb-6">
          <span className="text-[#D62B2B] font-black text-[10px] uppercase tracking-widest">Payload 2.5T to 6.0T</span>
          <h2 className="text-2xl sm:text-3xl font-black uppercase text-[#141414] mt-1">
            Isuzu N-Series (Light Duty)
          </h2>
          <p className="text-gray-600 text-xs sm:text-sm mt-1">
            High-torque common-rail engines engineered for agility and the lowest operating cost per kilometer in urban logistics.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {lightDuty.map((truck, idx) => (
            <div key={idx} className="bg-white border border-gray-200 border-t-4 border-t-[#D62B2B] rounded-xl p-5 flex flex-col justify-between shadow-sm">
              <div>
                <div className="flex justify-between items-start gap-2 mb-1">
                  <h3 className="text-base sm:text-lg font-black text-[#141414] uppercase">{truck.model}</h3>
                  <span className="bg-[#141414] text-white font-black text-[10px] px-2.5 py-1 rounded flex-shrink-0">
                    {truck.gvw}
                  </span>
                </div>
                <p className="text-[11px] text-[#D62B2B] font-bold mb-3">{truck.category}</p>

                <div className="space-y-1.5 text-xs text-gray-700 border-t border-gray-100 pt-3 mb-4">
                  <div><strong>Engine:</strong> {truck.engine}</div>
                  <div><strong>Power &amp; Torque:</strong> {truck.power}</div>
                  <div><strong>Typical Payload:</strong> {truck.payload}</div>
                  <div><strong>Gearbox:</strong> {truck.transmission}</div>
                  <div className="pt-1 text-gray-600">
                    <strong>Best for:</strong> {truck.idealFor}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-3 border-t border-gray-100">
                <Link
                  href={`/vehicles/${truck.id}/`}
                  className="bg-[#141414] hover:bg-[#D62B2B] text-white font-black text-center text-[11px] uppercase tracking-wider py-2.5 min-h-[42px] rounded-lg inline-flex items-center justify-center transition-colors"
                >
                  Specs &amp; Price
                </Link>
                <a
                  href={buildWhatsAppUrl({
                    message: `Hi Edwin, I am requesting a quote and bank finance options for the ${truck.model}.`,
                    pagePath: `/vehicles/${truck.id}/`,
                    productTitle: truck.model,
                    imagePath: VEHICLES_DATA[truck.id]?.heroImage,
                  })}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#15803d] hover:bg-[#166534] text-white font-black text-[11px] uppercase tracking-wider py-2.5 min-h-[42px] rounded-lg inline-flex items-center justify-center gap-1 transition-colors"
                >
                  <FaWhatsapp size={13} /> Quote
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Model Spec Section: Medium & Heavy Duty */}
      <section className="py-12 px-4 sm:px-6 bg-[#f8f9fa] border-t border-b border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="border-b border-gray-200 pb-4 mb-6">
            <span className="text-[#D62B2B] font-black text-[10px] uppercase tracking-widest">Payload 7.0T to 26.0T+</span>
            <h2 className="text-2xl sm:text-3xl font-black uppercase text-[#141414] mt-1">
              Isuzu F-Series &amp; UD Quester Prime Movers
            </h2>
            <p className="text-gray-600 text-xs sm:text-sm mt-1">
              The backbone of East Africa&apos;s long-haul transport, heavy construction tippers, and 40ft container freight.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {mediumHeavyDuty.map((truck, idx) => (
              <div key={idx} className="bg-white border border-gray-200 border-t-4 border-t-[#141414] rounded-xl p-5 flex flex-col justify-between shadow-sm">
                <div>
                  <div className="flex justify-between items-start gap-2 mb-1">
                    <h3 className="text-base sm:text-lg font-black text-[#141414] uppercase">{truck.model}</h3>
                    <span className="bg-[#141414] text-white font-black text-[10px] px-2.5 py-1 rounded flex-shrink-0">
                      {truck.gvw}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#D62B2B] font-bold mb-3">{truck.category}</p>

                  <div className="space-y-1.5 text-xs text-gray-700 border-t border-gray-100 pt-3 mb-4">
                    <div><strong>Engine:</strong> {truck.engine}</div>
                    <div><strong>Power &amp; Torque:</strong> {truck.power}</div>
                    <div><strong>Payload / Price:</strong> {truck.payload}</div>
                    <div><strong>Transmission:</strong> {truck.transmission}</div>
                    <div className="pt-1 text-gray-600">
                      <strong>Commercial Role:</strong> {truck.idealFor}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-3 border-t border-gray-100">
                  <Link
                    href={`/vehicles/${truck.id}/`}
                    className="bg-[#141414] hover:bg-[#D62B2B] text-white font-black text-center text-[11px] uppercase tracking-wider py-2.5 min-h-[42px] rounded-lg inline-flex items-center justify-center transition-colors"
                  >
                    Specs &amp; Price
                  </Link>
                  <a
                    href={buildWhatsAppUrl({
                      message: `Hi Edwin, I am requesting a formal quote and financing options for the ${truck.model}.`,
                      pagePath: `/vehicles/${truck.id}/`,
                      productTitle: truck.model,
                      imagePath: VEHICLES_DATA[truck.id]?.heroImage,
                    })}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-[#15803d] hover:bg-[#166534] text-white font-black text-[11px] uppercase tracking-wider py-2.5 min-h-[42px] rounded-lg inline-flex items-center justify-center gap-1 transition-colors"
                  >
                    <FaWhatsapp size={13} /> Quote
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Body Building Section */}
      <section className="py-12 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="mb-6">
          <span className="text-[#D62B2B] font-black text-[10px] uppercase tracking-widest">Custom Fabrications</span>
          <h2 className="text-2xl sm:text-3xl font-black uppercase text-[#141414] mt-1">
            Isuzu Certified Truck Body Building
          </h2>
          <p className="text-gray-600 text-xs sm:text-sm mt-1 max-w-3xl">
            Turnkey fabrication in Nairobi with KEBS/NTSA-certified coachbuilders (LSHS, Banbros, Mastermind, Central Motor Service) financed together with your chassis.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {applications.map((app, idx) => (
            <div key={idx} className="p-5 rounded-xl border border-gray-200 bg-white">
              <span className="text-[10px] font-black text-[#D62B2B] uppercase tracking-widest block mb-1">
                0{idx + 1} · Body Option
              </span>
              <h3 className="text-sm sm:text-base font-black text-[#141414] uppercase mb-1.5">{app.name}</h3>
              <p className="text-xs text-gray-600 leading-relaxed">{app.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-[#141414] text-white rounded-xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-5">
          <div>
            <h3 className="text-lg sm:text-2xl font-black uppercase">Need A Custom Body Built For Your Fleet?</h3>
            <p className="text-xs sm:text-sm text-gray-300 mt-1 max-w-2xl">
              From hydraulic tail-lifts to fuel calibration tanks, cold-chain reefers, and mining dump beds, we prepare complete chassis-to-body compliance quotes.
            </p>
          </div>
          <Link
            href="/truck-body-building/"
            className="bg-[#D62B2B] hover:bg-[#b82222] text-white font-black text-xs uppercase tracking-wider px-6 py-3.5 min-h-[44px] rounded-lg inline-flex items-center whitespace-nowrap transition-colors"
          >
            View Body Options
          </Link>
        </div>
      </section>

      {/* Direct Contact Banner */}
      <section className="bg-[#141414] text-white py-12 px-4 sm:px-6 border-t-4 border-[#D62B2B]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black uppercase">Speak With Edwin Kibirai — Isuzu Truck Specialist</h2>
            <p className="text-gray-300 text-xs sm:text-sm mt-1">Enterprise Road, Industrial Area, Nairobi. Fleet delivery available across all 47 counties in Kenya.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="tel:+254768351483"
              className="flex items-center gap-2 bg-[#D62B2B] hover:bg-[#b82222] text-white font-black text-xs uppercase tracking-wider px-5 py-3 min-h-[44px] rounded-lg transition-colors"
            >
              <FaPhoneAlt size={12} /> Call 0768 351 483
            </a>
            <a
              href={buildWhatsAppUrl({
                message: "Hello Edwin, I am browsing the Isuzu Commercial Trucks hub and need pricing & asset financing details.",
                pagePath: "/trucks/",
              })}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 bg-[#15803d] hover:bg-[#166534] text-white font-black text-xs uppercase tracking-wider px-5 py-3 min-h-[44px] rounded-lg transition-colors"
            >
              <FaWhatsapp size={15} /> WhatsApp Desk
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
