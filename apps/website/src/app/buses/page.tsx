import { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { FaWhatsapp } from "react-icons/fa6";
import { VEHICLES_DATA } from "@/data/vehicles";

export const metadata: Metadata = {
  title: "Isuzu Buses Kenya Prices 2026 | 29, 33, 51 & 67 Seater Buses | Edwin Kibirai",
  description: "Official 2026 Isuzu Bus price guide in Kenya: NMR 29-seater, NQR 33-seater PSV matatus, FRR 90 51-seater school buses, and FVR 67-seater coaches. Up to 95% asset financing with Edwin Kibirai.",
  keywords: [
    "Isuzu bus Kenya", "Isuzu 33 seater price Kenya", "Isuzu school bus Kenya", "Isuzu PSV bus Kenya",
    "Isuzu FRR bus price Kenya", "Isuzu NQR bus price", "Isuzu 51 seater bus price Kenya", "Isuzu 67 seater bus price Kenya",
    "Isuzu matatu price Kenya", "Isuzu bus financing Kenya", "Isuzu school bus financing"
  ],
  alternates: {
    canonical: "https://www.edwinkibiraisuzusales.co.ke/buses/",
  },
  openGraph: {
    title: "Isuzu Buses Kenya Prices 2026 | 29, 33, 51 & 67 Seaters",
    description: "Official 2026 Isuzu Bus price guide in Kenya: NMR, NQR 33-seater PSV matatus, FRR 90 51-seater school buses & FVR 67-seater coaches.",
    url: "https://www.edwinkibiraisuzusales.co.ke/buses/",
    type: "website",
    locale: "en_KE",
    images: [{ url: "/vehicles/frr90-bus.webp", alt: "Isuzu Buses Kenya" }],
  },
};

export default function BusesHub() {
  const busFaqs = [
    {
      q: "How much is an Isuzu 33-seater bus in Kenya in 2026?",
      a: "A complete Isuzu 33-seater bus (NQR / FRR chassis with accredited body fabrication from LSHS, Banbros, or Mastermind) ranges between Ksh 7,200,000 and Ksh 8,400,000 depending on PSV vs institutional trim, high-back reclining seats, CCTV, and audio/visual setup.",
    },
    {
      q: "How much is an Isuzu 51-seater school bus in Kenya?",
      a: "A new Isuzu FRR 90 51-seater school bus built to full Ministry of Transport / NTSA standards (yellow exterior, speed governor, 3-point seatbelts, emergency exits) ranges from Ksh 10,500,000 to Ksh 12,800,000 complete.",
    },
    {
      q: "How much is an Isuzu 67-seater bus in Kenya?",
      a: "An Isuzu FVR 34 67-seater heavy passenger coach ranges from Ksh 14,500,000 to Ksh 18,500,000 complete with high-tensile body construction, dual-circuit air brakes, and underfloor luggage compartments.",
    },
    {
      q: "How does school bus asset financing work in Kenya?",
      a: "Edwin Kibirai partners with Co-operative Bank, Equity Bank, KCB, and NCBA to offer termly installment repayment plans aligned with school fee collection terms. Schools can access up to 95% asset financing with tenures of up to 60 months.",
    },
  ];

  const busSchemas = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": busFaqs.map((faq) => ({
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
          "name": "Buses",
          "item": "https://www.edwinkibiraisuzusales.co.ke/buses/",
        },
      ],
    },
  ];

  const busCategories = [
    {
      id: "bus-nmr-26",
      seats: "25 - 29 Seater",
      chassis: "Isuzu NMR 85H / NPS 81H (4x4)",
      engine: "4JJ1 / 4HK1-TCN Turbo Diesel",
      power: "130 HP - 150 HP",
      useCase: "Hotel shuttles, luxury private charters, primary school mini-buses, remote tour transfers (4WD).",
      features: "High maneuverability in tight estate streets, lower initial investment, low fuel consumption.",
    },
    {
      id: "bus-nqr-33",
      seats: "31 - 33 Seater (Kenya's #1 Choice)",
      chassis: "Isuzu NQR 81K / Isuzu FRR 90 Bus Chassis",
      engine: "4HK1-TCC (5.2L Turbo Intercooled)",
      power: "190 HP @ 2,600 rpm | 510 Nm Torque",
      useCase: "Standard Kenya school bus, urban PSV matatus (Nairobi CBD & suburban routes), staff corporate shuttles.",
      features: "Robust rear air brakes or hydraulic assist, heavy leaf springs built for rough terrain, high resale value.",
    },
    {
      id: "bus-frr90n-51",
      seats: "45 - 51 Seater",
      chassis: "Isuzu FVR 34S / FVR 90 Bus Chassis",
      engine: "6HK1-TCN 7.8L 6-Cylinder Heavy Diesel",
      power: "240 HP @ 2,400 rpm | 706 Nm",
      useCase: "Secondary schools & colleges, inter-county transport, corporate staff fleets, faith-based organizations.",
      features: "Extra underfloor luggage space, heavy-duty chassis rails, dual circuit air brakes with ABS.",
    },
    {
      id: "bus-fvr34-67-4x2",
      seats: "62 - 67 Seater (Heavy Capacity)",
      chassis: "Isuzu FVR 34 Bus / Heavy Inter-City Chassis",
      engine: "6HK1-TCS Heavy Commercial Powertrain",
      power: "240 HP - 280 HP",
      useCase: "Large national boarding schools, universities, mass PSV long-distance routes (Nairobi - Western - Coast).",
      features: "Maximum passenger earning capacity per trip, heavy-duty suspension, speed governor ready, NTSA compliant.",
    },
  ];

  return (
    <div className="bg-white min-h-screen text-[#1a1a1a]">
      <Navbar />
      {/* Structured Schema Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(busSchemas) }}
      />

      {/* Hero Section */}
      <section className="bg-[#141414] text-white py-10 sm:py-12 px-4 sm:px-6 border-b-4 border-[#D62B2B]">
        <div className="max-w-7xl mx-auto">
          <span className="inline-block bg-[#D62B2B] text-white font-black tracking-widest text-[10px] uppercase px-3 py-1 mb-3">
            National Transport &amp; Safety Authority (NTSA) Ready
          </span>
          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight mb-4 leading-tight">
            Isuzu Buses in Kenya <span className="text-[#FF6B6B] block">25, 33, 51 &amp; 67 Seater Chassis</span>
          </h1>
          <p className="text-sm sm:text-base text-gray-200 max-w-3xl leading-relaxed mb-6">
            Kenya&apos;s market leader in institutional school transport and PSV passenger operations. Powered by Isuzu 4HK1 and 6HK1 diesel engines with NTSA-certified coachbuilders.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/get-quote/"
              className="bg-[#D62B2B] hover:bg-[#b82222] text-white font-black text-xs uppercase tracking-wider px-6 py-3.5 min-h-[44px] rounded-lg inline-flex items-center transition-colors"
            >
              Get Bus Quotation
            </Link>
            <Link
              href="/loan-calculator/"
              className="bg-white text-[#141414] hover:bg-gray-100 font-black text-xs uppercase tracking-wider px-6 py-3.5 min-h-[44px] rounded-lg inline-flex items-center transition-colors"
            >
              Calculate School / PSV Finance
            </Link>
          </div>
        </div>
      </section>

      {/* Capacity Grid */}
      <section className="py-12 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="mb-8">
          <span className="text-[#D62B2B] font-black text-[10px] uppercase tracking-widest">Seating Configurations</span>
          <h2 className="text-2xl sm:text-3xl font-black uppercase text-[#141414] mt-1">
            Choose Your Bus Capacity
          </h2>
          <p className="text-gray-600 text-xs sm:text-sm mt-1">
            Tailored for Kenyan asphalt and upcountry murram routes with official warranty and genuine spare parts nationwide.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {busCategories.map((bus, idx) => (
            <div key={idx} className="border border-gray-200 border-t-4 border-t-[#D62B2B] rounded-xl p-5 sm:p-6 bg-white shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center gap-2 mb-3">
                  <span className="bg-[#141414] text-white font-black text-[11px] uppercase px-3 py-1 rounded">
                    {bus.seats}
                  </span>
                  <span className="text-[11px] font-bold text-gray-600">{bus.power}</span>
                </div>
                <h3 className="text-lg sm:text-xl font-black text-[#141414] mb-1">{bus.chassis}</h3>
                <p className="text-xs text-[#D62B2B] font-bold mb-3">Engine: {bus.engine}</p>

                <div className="space-y-2 text-xs text-gray-700 border-t border-gray-100 pt-3 mb-4">
                  <div>
                    <strong className="text-[#141414]">Applications:</strong> {bus.useCase}
                  </div>
                  <div>
                    <strong className="text-[#141414]">Engineering:</strong> {bus.features}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-gray-100">
                <Link
                  href={`/vehicles/${bus.id}/`}
                  className="bg-[#141414] hover:bg-[#D62B2B] text-white font-black text-center text-[11px] uppercase tracking-wider py-2.5 min-h-[42px] rounded-lg inline-flex items-center justify-center transition-colors"
                >
                  Specs &amp; Price
                </Link>
                <a
                  href={buildWhatsAppUrl({
                    message: `Hi Edwin, I would like a complete quote for the ${bus.chassis} (${bus.seats}).`,
                    pagePath: `/vehicles/${bus.id}/`,
                    productTitle: bus.chassis,
                    imagePath: VEHICLES_DATA[bus.id]?.heroImage,
                  })}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#15803d] hover:bg-[#166534] text-white font-black text-[11px] uppercase tracking-wider py-2.5 min-h-[42px] rounded-lg inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <FaWhatsapp size={14} /> WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* School Bus Special Scheme */}
      <section className="py-12 px-4 sm:px-6 bg-[#f8f9fa] border-t border-b border-gray-200">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7">
            <span className="inline-block bg-[#D62B2B] text-white px-3 py-1 text-[10px] font-black uppercase tracking-widest mb-3">
              Kenya School Bus Financing Program
            </span>
            <h2 className="text-2xl sm:text-3xl font-black uppercase text-[#141414]">
              Institutional Finance For Schools &amp; Churches
            </h2>
            <p className="text-xs sm:text-sm text-gray-700 mt-2.5 leading-relaxed">
              Partnered with Co-op Bank, Equity, KCB &amp; NCBA for termly repayment schedules aligned with school fee collections — up to 95% financing over up to 60 months.
            </p>
            <ul className="mt-4 space-y-1.5 text-xs text-gray-800 font-semibold">
              <li>— Termly payment alignment during school holidays</li>
              <li>— Complete NTSA safety package (3-point seatbelts, speed governors, exits)</li>
              <li>— Ministry-compliant yellow exterior finish &amp; inspection</li>
            </ul>
          </div>
          <div className="lg:col-span-5 bg-white p-6 rounded-xl shadow-sm border border-gray-200 border-t-4 border-t-[#D62B2B]">
            <h3 className="text-lg font-black text-[#141414] uppercase mb-1.5">School &amp; Institutional Desk</h3>
            <p className="text-xs text-gray-600 mb-5">Stamped proforma invoices for school board and ministry approval within 2 hours.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a
                href="tel:+254768351483"
                className="bg-[#D62B2B] hover:bg-[#b82222] text-white font-black text-xs uppercase tracking-wider py-3 px-4 min-h-[44px] rounded-lg inline-flex items-center justify-center transition-colors"
              >
                Call 0768 351 483
              </a>
              <a
                href={buildWhatsAppUrl({
                  message: "Hello Edwin, I would like a formal quotation for an Isuzu Bus (School / PSV).",
                  pagePath: "/buses/",
                })}
                target="_blank"
                rel="noreferrer"
                className="bg-[#15803d] hover:bg-[#166534] text-white font-black text-xs uppercase tracking-wider py-3 px-4 min-h-[44px] rounded-lg inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <FaWhatsapp size={14} /> WhatsApp Desk
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Sacco / PSV Section */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-red-600 font-bold text-xs uppercase tracking-widest">Public Service Vehicles</span>
            <h2 className="text-3xl md:text-4xl font-black uppercase text-gray-900 mt-2">
              PSV Sacco & Matatu Fleet Solutions
            </h2>
            <p className="text-sm text-gray-600 mt-3 leading-relaxed">
              Why do over 70% of Kenyan Matatu Saccos (Super Metro, 2NK, Lopha, Embassava, Metro Trans) rely on the Isuzu FRR and NQR?
            </p>
            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-3">
                <span className="text-red-600 font-black text-lg">01.</span>
                <div>
                  <strong className="text-sm text-gray-900 block">Lowest Operating Cost Per Passenger-Km</strong>
                  <span className="text-xs text-gray-600">The 4HK1 common-rail engine delivers optimal fuel returns even in severe stop-and-go Nairobi city traffic.</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-red-600 font-black text-lg">02.</span>
                <div>
                  <strong className="text-sm text-gray-900 block">Highest Resale Value in East Africa</strong>
                  <span className="text-xs text-gray-600">An Isuzu FRR or NQR maintains over 65% of its initial purchase value even after 5 years of commercial PSV service.</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-red-600 font-black text-lg">03.</span>
                <div>
                  <strong className="text-sm text-gray-900 block">Spare Parts Readily Available Everywhere</strong>
                  <span className="text-xs text-gray-600">From Nairobi to Lodwar, Kisumu to Mombasa, genuine consumables (filters, brake linings, clutch kits) are available off-the-shelf.</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-neutral-900 text-white p-8 rounded-2xl">
            <h3 className="text-2xl font-black uppercase mb-3">Certified Bus Fabricators</h3>
            <p className="text-xs text-gray-400 mb-6 leading-relaxed">
              We coordinate end-to-end fabrication with Kenya&apos;s leading NTSA-certified builders:
            </p>
            <div className="grid grid-cols-2 gap-3 text-xs font-bold text-gray-200 mb-8">
              <div className="bg-white/10 p-3 rounded text-center">Labh Singh Harnam Singh (LSHS)</div>
              <div className="bg-white/10 p-3 rounded text-center">Banbros Coachbuilders</div>
              <div className="bg-white/10 p-3 rounded text-center">Mastermind Coachbuilders</div>
              <div className="bg-white/10 p-3 rounded text-center">Central Motor Service</div>
            </div>
            <Link
              href="/contact/"
              className="block text-center bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase py-3.5 rounded transition"
            >
              Order Complete Turnkey Bus
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
