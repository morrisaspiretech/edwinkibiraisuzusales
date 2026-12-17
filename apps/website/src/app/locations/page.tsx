import { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import { KENYA_LOCATIONS } from "@/data/locations";
import { FaLocationDot, FaArrowRight, FaTruckFast, FaPhone } from "react-icons/fa6";

export const metadata: Metadata = {
  title: "Isuzu Dealers Across Kenya — 47 Counties Delivery | Edwin Kibirai",
  description:
    "Buy brand-new Isuzu trucks, D-Max pickups, buses & MU-X SUVs anywhere in Kenya. Serving Nairobi, Mombasa, Nakuru, Kisumu, Eldoret, Thika, Nyeri, Meru, Kisii & Machakos with bank financing.",
  alternates: {
    canonical: "https://www.edwinkibiraisuzusales.co.ke/locations/",
  },
  openGraph: {
    title: "Isuzu Kenya Delivery & Regional Coverage | Edwin Kibirai Isuzu Sales",
    description:
      "Nationwide delivery and bank asset financing across all 47 Kenyan counties from our Enterprise Road Nairobi headquarters.",
    url: "https://www.edwinkibiraisuzusales.co.ke/locations/",
    type: "website",
    locale: "en_KE",
    images: [{ url: "/vehicles/f-series-truck.webp", alt: "Isuzu Nationwide Delivery Kenya" }],
  },
};

export default function LocationsIndexPage() {
  const cities = Object.values(KENYA_LOCATIONS);

  return (
    <main className="min-h-screen bg-white text-[#1a1a1a] font-sans">
      <Navbar />

      <section className="bg-[#141414] text-white py-10 sm:py-12 px-4 sm:px-8 border-b-4 border-[#D62B2B]">
        <div className="max-w-7xl mx-auto">
          <span className="inline-block bg-[#D62B2B] text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 mb-4">
            All 47 Counties · Nationwide Delivery &amp; Warranty
          </span>
          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight mb-4 leading-tight">
            Isuzu Kenya <span className="text-white border-b-4 border-[#D62B2B]">Regional Hubs</span>
          </h1>
          <p className="text-gray-200 text-base sm:text-lg max-w-3xl leading-relaxed">
            From our main Enterprise Road showroom in Nairobi, Edwin Kibirai Isuzu Sales arranges same-day bank proformas, NTSA registration, and insured delivery to every major city and county in Kenya.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {cities.map((loc) => (
            <Link
              key={loc.slug}
              href={`/locations/${loc.slug}/`}
              className="group bg-gray-50 border border-gray-200 hover:border-[#D62B2B] hover:bg-white hover:shadow-lg rounded-xl p-6 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 text-[#D62B2B] text-xs font-black uppercase tracking-widest mb-2">
                  <FaLocationDot size={13} /> {loc.region}
                </div>
                <h2 className="text-2xl font-black text-[#1a1a1a] uppercase group-hover:text-[#D62B2B] transition-colors mb-2">
                  Isuzu Dealer {loc.city}
                </h2>
                <p className="text-xs font-bold text-gray-600 mb-3 flex items-center gap-1.5">
                  <FaTruckFast className="text-[#D62B2B]" /> {loc.deliveryTime}
                </p>
                <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-3">
                  {loc.localContext}
                </p>
              </div>
              <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#D62B2B]">
                View {loc.city} Guide &amp; Models <FaArrowRight size={11} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          ))}
        </div>

        <div className="bg-[#1a1a1a] text-white rounded-xl p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h2 className="text-xl font-black uppercase mb-1">Outside These Major Hubs?</h2>
            <p className="text-gray-300 text-sm">We deliver brand-new Isuzu vehicles to Turkana, Garissa, Malindi, Kitale, Bungoma, and all 47 counties.</p>
          </div>
          <a href="tel:0768351483" className="inline-flex items-center gap-2 bg-[#D62B2B] hover:bg-[#b82222] text-white px-6 py-3.5 font-black text-xs uppercase tracking-widest rounded whitespace-nowrap">
            <FaPhone size={13} /> Call 0768 351 483
          </a>
        </div>
      </section>
    </main>
  );
}
