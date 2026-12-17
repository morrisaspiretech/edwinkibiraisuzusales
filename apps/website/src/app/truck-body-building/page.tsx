import { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";

export const metadata: Metadata = {
  title: "Isuzu Truck & Bus Body Building Kenya (NTSA & KEBS) | Edwin Kibirai",
  description:
    "Order turnkey Isuzu trucks and buses in Kenya complete with KEBS & NTSA certified body building: box bodies, cold-chain refrigerated trucks, tippers, fuel/water bowsers, 33-seater PSVs & 51-seater school buses.",
  keywords: [
    "Isuzu truck body building Kenya",
    "Isuzu refrigerated truck Kenya",
    "Isuzu box body truck price Kenya",
    "Isuzu tipper body Kenya",
    "Isuzu school bus body builders Kenya",
    "Isuzu water bowser Kenya",
  ],
  alternates: {
    canonical: "https://www.edwinkibiraisuzusales.co.ke/truck-body-building/",
  },
  openGraph: {
    title: "Isuzu Truck & Bus Body Building in Kenya | Complete Turnkey Units",
    description:
      "Turnkey Isuzu trucks and buses fabricated with Kenya's accredited body builders. Single financed invoice covering chassis and body.",
    url: "https://www.edwinkibiraisuzusales.co.ke/truck-body-building/",
    type: "website",
    locale: "en_KE",
    images: [{ url: "/vehicles/f-series-truck.webp", alt: "Isuzu Truck Body Building Kenya" }],
  },
};

export default function TruckBodyBuildingPage() {
  const bodies = [
    {
      code: "01",
      title: "Steel Box Bodies & Courier Vans",
      chassis: "NLR 77E, NMR 85H, NQR 81K, FRR 90N",
      href: "/vehicles/n-series-nqr81/",
      desc: "Weatherproof mild-steel or aluminum-clad closed cargo bodies with rear double doors, side access, interior lashing rails, and aerodynamic wind deflectors for FMCG and courier fleets.",
    },
    {
      code: "02",
      title: "Refrigerated & Cold-Chain Units",
      chassis: "NLR 77E, NMR 85H, NQR 81K, FRR 90N",
      href: "/vehicles/n-series-nmr85/",
      desc: "High-density polyurethane insulated panels (-20°C deep freeze or +4°C chiller) fitted with Thermo King or Carrier cooling units for horticulture, dairy, meat, and pharma transport.",
    },
    {
      code: "03",
      title: "Hardox Hydraulic Tippers",
      chassis: "FVZ 34N (6x4), FVR 90L",
      href: "/vehicles/f-series-fvz34t/",
      desc: "10–16 CBM reinforced heavy-duty steel dump bodies with hydraulic tipping hoists engineered for quarries, ballast, sand, and highway construction projects.",
    },
    {
      code: "04",
      title: "Fuel & Water Bowsers / Tankers",
      chassis: "FRR 90N, FVR 90P, FVZ 34N",
      href: "/vehicles/f-series-fvr90p/",
      desc: "10,000L to 18,000L baffled epoxy-lined water tankers and EPRA-compliant multi-compartment petroleum tankers complete with calibration certificates.",
    },
    {
      code: "05",
      title: "Dropsides, Flatbeds & Curtainsiders",
      chassis: "NQR Xtra Long, FRR 90N, FVR 90L, FVZ 34T",
      href: "/vehicles/f-series-frr90n/",
      desc: "Folding hardwood or steel dropside cargo decks and fast-loading tautliner curtainsider bodies tailored for hardware, cement, beer/beverage crates, and agricultural produce.",
    },
    {
      code: "06",
      title: "NTSA PSV Matatus & School Buses",
      chassis: "NMR 26, NQR 29/33, FRR 90 51-Seater, FVR 67-Seater",
      href: "/buses/",
      desc: "Accredited fabrication (LSHS, Banbros, Mastermind) built to full NTSA speed governor, 3-point safety belt, emergency exit, and institutional livery standards.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#f8f9fa] text-[#141414] font-sans">
      <Navbar />

      <section className="bg-[#141414] text-white py-10 sm:py-12 px-4 sm:px-8 border-b-4 border-[#D62B2B]">
        <div className="max-w-7xl mx-auto">
          <span className="inline-block bg-[#D62B2B] text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 mb-4">
            KEBS &amp; NTSA Certified Fabrications · Nairobi
          </span>
          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight mb-4 leading-tight">
            Isuzu Truck &amp; Bus <span className="text-white border-b-4 border-[#D62B2B]">Body Building</span> Kenya
          </h1>
          <p className="text-gray-200 text-sm sm:text-base max-w-3xl leading-relaxed mb-7">
            Order your Isuzu cab-chassis and custom commercial body under one bank-financed proforma invoice. We coordinate end-to-end fabrication with Kenya&apos;s accredited body builders in Nairobi so your unit is delivered road-ready and warranty-compliant.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/get-quote/" className="inline-flex items-center gap-2 bg-[#D62B2B] hover:bg-[#b82222] text-white px-6 py-3.5 min-h-[44px] rounded-lg font-black text-xs uppercase tracking-widest transition-colors">
              Request Turnkey Quote <ArrowRight size={14} />
            </Link>
            <a
              href={buildWhatsAppUrl({
                message: "Hi Edwin, I need a quote for an Isuzu truck complete with custom body building.",
                pagePath: "/truck-body-building/",
              })}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#15803d] hover:bg-[#166534] text-white px-6 py-3.5 min-h-[44px] rounded-lg font-black text-xs uppercase tracking-widest transition-colors"
            >
              <FaWhatsapp size={15} /> WhatsApp Body Spec
            </a>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-12 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bodies.map((b) => (
            <div key={b.title} className="bg-white border border-gray-200 border-t-4 border-t-[#D62B2B] rounded-xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#D62B2B]">
                    Turnkey Fabrication
                  </span>
                  <span className="text-xs font-black text-gray-400">{b.code}</span>
                </div>
                <h2 className="text-lg font-black text-[#141414] uppercase mb-2 leading-snug">{b.title}</h2>
                <p className="text-xs font-bold text-gray-700 bg-gray-100 px-3 py-1.5 rounded mb-3">
                  Chassis: {b.chassis}
                </p>
                <p className="text-sm text-gray-600 leading-relaxed mb-6">{b.desc}</p>
              </div>
              <Link
                href={b.href}
                className="inline-flex items-center justify-center gap-2 bg-[#141414] hover:bg-[#D62B2B] text-white px-4 py-3 min-h-[44px] font-black text-xs uppercase tracking-widest rounded-lg transition-colors"
              >
                Explore Recommended Chassis <ArrowRight size={13} />
              </Link>
            </div>
          ))}
        </div>

        <div className="bg-[#141414] text-white rounded-xl p-6 sm:p-8 border-t-4 border-[#D62B2B]">
          <div className="mb-6">
            <span className="text-[10px] font-black uppercase tracking-widest text-[#D62B2B]">How Turnkey Ordering Works</span>
            <h2 className="text-xl sm:text-2xl font-black uppercase mt-1">From Chassis Allocation to Road Delivery</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: "STEP 01",
                title: "Single Bank Proforma",
                desc: "Banks finance both the Isuzu chassis and certified body fabrication together when quoted on one authorized dealer invoice.",
              },
              {
                step: "STEP 02",
                title: "Warranty Preservation",
                desc: "Accredited mounting by LSHS, Banbros, or Mastermind ensures your Isuzu East Africa chassis and electrical warranty stays valid.",
              },
              {
                step: "STEP 03",
                title: "NTSA Inspection Ready",
                desc: "Reflective chevrons, speed governor compliance, weight certificates, and logbook registration handled before handover.",
              },
            ].map((s) => (
              <div key={s.step} className="bg-white/5 border border-white/10 rounded-lg p-5">
                <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-white mb-2">
                  <CheckCircle2 size={15} className="text-[#D62B2B]" />
                  <span>{s.step}</span>
                </div>
                <h3 className="font-black uppercase text-base mb-1.5 text-white">{s.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
