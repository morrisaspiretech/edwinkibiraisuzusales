import { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import { FaTruck, FaBus, FaSnowflake, FaWrench, FaWhatsapp, FaArrowRight } from "react-icons/fa6";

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
      title: "Steel Box Bodies & Courier Vans",
      chassis: "NLR 77E, NMR 85H, NQR 81K, FRR 90N",
      href: "/vehicles/n-series-nqr81/",
      desc: "Weatherproof mild-steel or aluminum-clad closed cargo bodies with rear double doors, side access, interior lashing rails, and aerodynamic wind deflectors for FMCG and courier fleets.",
    },
    {
      title: "Refrigerated & Cold-Chain Units",
      chassis: "NLR 77E, NMR 85H, NQR 81K, FRR 90N",
      href: "/vehicles/n-series-nmr85/",
      desc: "High-density polyurethane insulated panels (-20°C deep freeze or +4°C chiller) fitted with Thermo King or Carrier cooling units for horticulture, dairy, meat, and pharma transport.",
    },
    {
      title: "Hardox Hydraulic Tippers",
      chassis: "FVZ 34N (6x4), FVR 90L",
      href: "/vehicles/f-series-fvz34t/",
      desc: "10–16 CBM reinforced heavy-duty steel dump bodies with hydraulic tipping hoists engineered for quarries, ballast, sand, and highway construction projects.",
    },
    {
      title: "Fuel & Water Bowsers / Tankers",
      chassis: "FRR 90N, FVR 90P, FVZ 34N",
      href: "/vehicles/f-series-fvr90p/",
      desc: "10,000L to 18,000L baffled epoxy-lined water tankers and EPRA-compliant multi-compartment petroleum tankers complete with calibration certificates.",
    },
    {
      title: "Dropsides, Flatbeds & Curtainsiders",
      chassis: "NQR Xtra Long, FRR 90N, FVR 90L, FVZ 34T",
      href: "/vehicles/f-series-frr90n/",
      desc: "Folding hardwood or steel dropside cargo decks and fast-loading tautliner curtainsider bodies tailored for hardware, cement, beer/beverage crates, and agricultural produce.",
    },
    {
      title: "NTSA PSV Matatus & School Buses",
      chassis: "NMR 26, NQR 29/33, FRR 90 51-Seater, FVR 67-Seater",
      href: "/buses/",
      desc: "Accredited fabrication (LSHS, Banbros, Mastermind) built to full NTSA speed governor, 3-point safety belt, emergency exit, and institutional livery standards.",
    },
  ];

  return (
    <main className="min-h-screen bg-white text-[#1a1a1a] font-sans">
      <Navbar />

      <section className="bg-[#111] text-white pt-32 pb-16 px-4 sm:px-8 border-b-4 border-[#D62B2B]">
        <div className="max-w-7xl mx-auto">
          <span className="inline-block bg-[#D62B2B] text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 mb-4">
            KEBS &amp; NTSA Certified Fabrications · Nairobi
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight mb-5">
            Isuzu Truck &amp; Bus <span className="text-[#FF6B6B]">Body Building</span> Kenya
          </h1>
          <p className="text-gray-200 text-base sm:text-lg max-w-3xl leading-relaxed mb-8">
            Buy your Isuzu cab-chassis and custom commercial body under one bank-financed proforma invoice. We coordinate end-to-end fabrication with Kenya&apos;s top accredited body builders in Nairobi so your unit is delivered road-ready and warranty-compliant.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/get-quote/" className="inline-flex items-center gap-2 bg-[#D62B2B] hover:bg-[#b82222] text-white px-6 py-3.5 font-black text-xs uppercase tracking-widest">
              Request Turnkey Quote <FaArrowRight size={12} />
            </Link>
            <a
              href="https://wa.me/254768351483?text=Hi%20Edwin%2C%20I%20need%20a%20quote%20for%20an%20Isuzu%20truck%20complete%20with%20custom%20body%20building."
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#15803d] hover:bg-[#166534] text-white px-6 py-3.5 font-black text-xs uppercase tracking-widest"
            >
              <FaWhatsapp size={15} /> WhatsApp Body Spec
            </a>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {bodies.map((b) => (
            <div key={b.title} className="bg-gray-50 border border-gray-200 rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-[#D62B2B] text-xs font-black uppercase tracking-wider mb-2">
                  <FaWrench size={13} /> Turnkey Fabrication
                </div>
                <h2 className="text-xl font-black text-[#1a1a1a] uppercase mb-2">{b.title}</h2>
                <p className="text-xs font-bold text-[#D62B2B] mb-3">Recommended Chassis: {b.chassis}</p>
                <p className="text-sm text-gray-600 leading-relaxed mb-6">{b.desc}</p>
              </div>
              <Link
                href={b.href}
                className="inline-flex items-center justify-center gap-2 bg-[#1a1a1a] hover:bg-[#D62B2B] text-white px-4 py-3 font-black text-xs uppercase tracking-widest rounded transition-colors"
              >
                Explore Recommended Chassis <FaArrowRight size={11} />
              </Link>
            </div>
          ))}
        </div>

        <div className="bg-[#1a1a1a] text-white rounded-xl p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <FaTruck className="text-[#FF6B6B] mb-2" size={22} />
            <h3 className="font-black uppercase text-base mb-1">1. Single Bank Proforma</h3>
            <p className="text-gray-300 text-sm">Banks finance the chassis + body together when quoted on one authorized dealer invoice.</p>
          </div>
          <div>
            <FaSnowflake className="text-[#FF6B6B] mb-2" size={22} />
            <h3 className="font-black uppercase text-base mb-1">2. Warranty Preservation</h3>
            <p className="text-gray-300 text-sm">Certified mounting ensures Isuzu East Africa electrical and chassis warranties remain 100% valid.</p>
          </div>
          <div>
            <FaBus className="text-[#FF6B6B] mb-2" size={22} />
            <h3 className="font-black uppercase text-base mb-1">3. NTSA Inspection Ready</h3>
            <p className="text-gray-300 text-sm">Reflective chevrons, speed governors, and weight certificates handled prior to handover.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
