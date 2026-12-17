import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import Link from "next/link";
import Image from "next/image";
import { FaMessage, FaPhone, FaChevronRight, FaArrowRight, FaMapLocationDot, FaClock, FaCircleCheck, FaStar, FaTruckFront, FaBusSimple, FaCar, FaShieldHalved, FaWhatsapp, FaLocationDot } from "react-icons/fa6";
import MovingCatalog from "@/components/home/MovingCatalog";
import { VEHICLES_DATA } from "@/data/vehicles";
import FeaturedVehicleCard from "@/components/inventory/FeaturedVehicleCard";
import TikTokGallery from "@/components/TikTokGallery";
import GoogleMapFacade from "@/components/home/GoogleMapFacade";
import type { Metadata } from "next";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Authorized Isuzu Dealer Kenya | Edwin Kibirai Isuzu Sales",
  description:
    "Buy brand-new Isuzu trucks (FRR, NLR, NQR, FVZ), D-Max pickups, MU-X SUVs & buses on Enterprise Road, Nairobi. Up to 100% bank financing & official warranty. Call 0768 351 483.",
  keywords: [
    "best Isuzu dealer Kenya", "best Isuzu dealer in Kenya", "best Isuzu dealer Nairobi", "Isuzu dealer Kenya",
    "Edwin Kibirai Isuzu", "Edwin Kibira Isuzu", "Edwin Kibirai Isuzu Sales", "Edwin Kibira Isuzu Sales",
    "authorized Isuzu dealer Kenya", "Isuzu East Africa dealer", "Enterprise Road Isuzu dealer",
    "Isuzu truck price Kenya", "Isuzu D-Max price Kenya 2026", "Isuzu D-Max double cab Kenya", "Isuzu D-Max 4x4 price Kenya",
    "Isuzu FRR90 price Kenya", "Isuzu NLR price Kenya", "Isuzu NQR price Kenya", "Isuzu NMR price Kenya",
    "Isuzu FVZ tipper price Kenya", "Isuzu bus price Kenya", "Isuzu 33 seater price Kenya", "Isuzu 51 seater school bus price Kenya",
    "Isuzu 100 bank financing Kenya", "Isuzu asset finance Kenya"
  ],
  alternates: {
    canonical: "https://www.edwinkibiraisuzusales.co.ke/",
  },
  openGraph: {
    title: "Best Isuzu Dealer in Kenya | Edwin Kibirai Isuzu Sales Nairobi",
    description: "Kenya's premier authorized dealership partner for brand-new Isuzu Trucks, Buses, D-Max Pickups, and MU-X SUVs. Up to 100% bank financing & official warranty. Call 0768 351 483.",
    url: "https://www.edwinkibiraisuzusales.co.ke/",
    siteName: "Edwin Kibirai Isuzu Sales Kenya",
    images: [{ url: "/logo.jpg", width: 1024, height: 1024, alt: "Edwin Kibirai Isuzu Sales - Best Isuzu Dealer in Kenya" }],
  },
};

const VEHICLE_CATEGORIES = [
  {
    label: "Trucks",
    sub: "N & F Series",
    icon: <FaTruckFront size={24} />,
    href: "/vehicles/#trucks",
    img: "/vehicles/f-series-truck.webp",
  },
  {
    label: "Buses",
    sub: "N & F Series",
    icon: <FaBusSimple size={24} />,
    href: "/vehicles/#buses",
    img: "/vehicles/frr90-bus.webp",
  },
  {
    label: "Pickups",
    sub: "D-Max Range",
    icon: <FaCar size={24} />,
    href: "/vehicles/#pickups",
    img: "/vehicles/dmax-double.webp",
  },
  {
    label: "SUVs",
    sub: "MU-X Range",
    icon: <FaCar size={24} />,
    href: "/vehicles/#suvs",
    img: "/vehicles/mux-1900cc.webp",
  },
];

// Top 8 flagship featured vehicles linking directly to correct model pages
const FEATURED_VEHICLES = [
  {
    id: 'tfs87-double-manual',
    title: 'TFS 87 Double Cab 4x4 1.9L (Manual)',
    category: 'Pickups',
    img: '/vehicles/grouped/batch3/tfs87-card.webp',
    spec: '1.9L Turbo Diesel · Manual · 4x4',
  },
  {
    id: 'tfs40-double-auto',
    title: 'TFS 40 3.0Ltr Double Cab 4x4 Automatic',
    category: 'Pickups',
    img: '/vehicles/tfs40-double-auto/1.webp',
    spec: '3.0L Turbo Diesel · 190 hp · 4x4',
  },
  {
    id: 'tfr87-4x2',
    title: 'TFR 87 Single Cab 4x2 1.9L',
    category: 'Pickups',
    img: '/vehicles/grouped/batch1/2.webp',
    spec: '1.9L Turbo Diesel · 150 hp · Manual',
  },
  {
    id: 'n-series-nlr',
    title: 'N-Series NLR',
    category: 'Trucks',
    img: '/vehicles/n-series/nlr-chassis.webp',
    spec: '2.999cc Turbo Diesel · 2.3T Payload',
  },
  {
    id: 'n-series-nqr81',
    title: 'N-Series NQR 81',
    category: 'Trucks',
    img: '/vehicles/nqr-hero.webp',
    spec: '4,773cc Turbo Diesel · 5.0T Payload',
  },
  {
    id: 'f-series-frr90n',
    title: 'F-Series FRR 90N',
    category: 'Trucks',
    img: '/vehicles/f-series/frr90n/1.webp',
    spec: '5,193cc Turbo Diesel · 11T Payload',
  },
  {
    id: 'mu-x-3000cc',
    title: 'MU-X LS-T 3000cc',
    category: 'SUVs',
    img: '/vehicles/mu-x-3000cc-gallery/1.webp',
    spec: '3.0L Turbo Diesel · 190 hp · 7-Seater',
  },
  {
    id: 'bus-frr90n-51',
    title: 'FRR 90N 51 Seater Bus',
    category: 'Buses',
    img: '/vehicles/buses/frr90n-51/1.webp',
    spec: '51 Seater School / Staff · Turnkey',
  },
];

import { ShieldCheck, Award, Layers, Headphones } from "lucide-react";

const WHY_FEATURES = [
  {
    num: "01",
    icon: <ShieldCheck size={22} strokeWidth={1.8} className="text-[#D62B2B]" />,
    title: "100% Genuine Isuzu",
    desc: "Brand-new, zero-mileage units sourced directly from Isuzu East Africa with official manufacturer warranty.",
  },
  {
    num: "02",
    icon: <Award size={22} strokeWidth={1.8} className="text-[#D62B2B]" />,
    title: "Up to 100% Bank Financing",
    desc: "Partnered with Co-op, Equity, KCB, NCBA & Stanbic for 0%–10% deposit terms over 48–72 months.",
  },
  {
    num: "03",
    icon: <Layers size={22} strokeWidth={1.8} className="text-[#D62B2B]" />,
    title: "Complete Lineup & Bodies",
    desc: "N-Series, F-Series, UD Quester movers, D-Max pickups, mu-X SUVs & NTSA-ready buses under one roof.",
  },
  {
    num: "04",
    icon: <Headphones size={22} strokeWidth={1.8} className="text-[#D62B2B]" />,
    title: "Dedicated Nairobi Desk",
    desc: "Inspect units at our Enterprise Road showroom 6 days a week with fast countrywide delivery.",
  },
];

export default async function Home() {
  return (
    <main className="min-h-screen bg-white font-sans text-[#1a1a1a]">
      <Navbar />

      {/* SSR sticky/fixed hero image — stays pinned while page content below scrolls over it */}
      <div
        className="relative min-h-[580px] sm:min-h-[600px] lg:h-[calc(100svh-104px)] max-h-[840px] bg-[#111]"
        style={{ clipPath: "inset(0)" }}
      >
        <picture className="fixed inset-0 w-full h-full z-0 pointer-events-none" aria-hidden="true">
          <source media="(max-width: 640px)" srcSet="/vehicles/grouped/batch3/hero-mobile.webp" />
          <img
            src="/vehicles/grouped/batch3/hero-desktop.webp"
            alt=""
            fetchPriority="high"
            decoding="sync"
            loading="eager"
            className="object-cover w-full h-full"
            style={{ display: "block" }}
          />
        </picture>
        {/* Dark overlays pinned with hero photo so readability stays constant */}
        <div className="fixed inset-0 bg-black/50 z-[1] pointer-events-none" />
        <div
          className="fixed inset-0 z-[2] pointer-events-none"
          style={{
            background:
              "linear-gradient(105deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.5) 45%, rgba(0,0,0,0.15) 100%)",
          }}
        />
        <Hero />
      </div>

      {/* ── VEHICLE CATEGORIES (SEPARATED FROM HERO) ── */}
      <section className="relative z-10 bg-white py-12 px-4 sm:px-6 border-b border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-1 bg-[#D62B2B]" />
            <h2 className="text-xl font-black text-[#1a1a1a] uppercase tracking-tight">
              Explore <span className="text-[#D62B2B]">Categories</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {VEHICLE_CATEGORIES.map((cat) => (
              <Link
                key={cat.label}
                href={cat.href}
                className="group relative overflow-hidden h-40 rounded-lg flex flex-col justify-end"
              >
                <Image
                  src={cat.img}
                  alt={cat.label}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  loading="lazy"
                  className="object-cover group-hover:scale-105 transition-transform duration-500 brightness-50"
                />
                <div className="relative z-10 p-4 border-l-4 border-[#D62B2B]">
                  <p className="text-white font-black text-base uppercase leading-tight">{cat.label}</p>
                  <p className="text-gray-200 text-xs font-semibold">{cat.sub}</p>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── FULL VEHICLE RANGE ── */}
      <section className="relative z-10 section-lazy py-12 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-1 bg-[#D62B2B]" />
            <h2 className="text-2xl font-black text-[#1a1a1a] uppercase tracking-tight">
              Browse Our <span className="text-[#D62B2B]">Isuzu Range</span>
            </h2>
            <Link href="/vehicles/" className="ml-auto text-xs font-black text-[#D62B2B] uppercase tracking-widest hover:underline flex items-center gap-1">
              View All <FaChevronRight size={12} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FEATURED_VEHICLES.map((v) => (
              <FeaturedVehicleCard key={v.id} v={v} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/vehicles/"
              className="inline-flex items-center gap-2 bg-[#1a1a1a] text-white hover:bg-[#D62B2B] px-8 py-4 font-black uppercase text-xs tracking-widest transition-all shadow-md"
            >
              Browse All 28+ Models in Full Showroom <FaChevronRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      
      {/* ── 2026 ISUZU KENYA PRICE GUIDE & SPECIFICATIONS (AI & SEARCH ENGINE OPTIMIZED) ── */}
      <section className="section-lazy py-14 px-4 sm:px-6 bg-[#fcfcfc] border-b border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="h-1 w-10 bg-[#D62B2B]" />
              <span className="text-[#D62B2B] font-black text-xs uppercase tracking-widest">Official 2026 Price Guide</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#1a1a1a] uppercase leading-tight">
              Isuzu Vehicle Prices in <span className="text-[#D62B2B]">Kenya (2026 Latest)</span>
            </h2>
            <p className="text-gray-600 text-sm mt-2">
              Verified price benchmark for brand-new Isuzu trucks, D-Max pickups, buses, and MU-X SUVs at Edwin Kibirai Isuzu Sales. All prices include official Isuzu East Africa manufacturer warranty with up to 100% bank financing.
            </p>
          </div>

          <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white shadow-sm">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#1a1a1a] text-white uppercase text-[11px] tracking-wider">
                  <th className="py-3.5 px-4 font-black">Vehicle Model</th>
                  <th className="py-3.5 px-4 font-black">Category</th>
                  <th className="py-3.5 px-4 font-black">Engine & Transmission</th>
                  <th className="py-3.5 px-4 font-black">Payload / Capacity</th>
                  <th className="py-3.5 px-4 font-black">Price in Kenya (KES)</th>
                  <th className="py-3.5 px-4 font-black">Bank Finance</th>
                  <th className="py-3.5 px-4 font-black text-right">Inquire</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  { model: "Isuzu D-Max TFR 87 Single Cab 4x2", cat: "Pickup", engine: "1.9L Turbo Diesel (150 HP)", cap: "1.2 Ton Payload", price: "From KES 3,890,000", finance: "0% - 10% Deposit", href: "/vehicles/tfr87-4x2/" },
                  { model: "Isuzu D-Max TFS 87 Single Cab 4x4", cat: "Pickup", engine: "1.9L Turbo Diesel (150 HP)", cap: "1.2 Ton (4x4)", price: "From KES 4,390,000", finance: "0% - 10% Deposit", href: "/vehicles/tfs87-4x4-manual/" },
                  { model: "Isuzu D-Max TFS 87 Double Cab 4x4", cat: "Pickup", engine: "1.9L BluePower 4x4", cap: "5 Seats + 1.0 Ton", price: "From KES 5,850,000", finance: "Up to 100% Finance", href: "/vehicles/tfs87-double-manual/" },
                  { model: "Isuzu D-Max TFS 40 3.0L Double Cab", cat: "Pickup", engine: "3.0L 4JJ3 (190 HP, 450 Nm)", cap: "Luxury 4x4 V-Cross", price: "From KES 7,800,000", finance: "Up to 100% Finance", href: "/vehicles/tfs40-double-auto/" },
                  { model: "Isuzu NLR 77 E Commercial Truck", cat: "Light Truck", engine: "3.0L 4JH1 Turbo Diesel", cap: "2.5 – 3.0 Ton (4.5T GVW)", price: "From KES 3,850,000", finance: "Up to 95% Finance", href: "/vehicles/n-series-nlr/" },
                  { model: "Isuzu NMR 85 H Commercial Truck", cat: "Light Truck", engine: "3.0L 4JJ1 Common Rail", cap: "3.5 Ton (5.5T GVW)", price: "From KES 4,350,000", finance: "Up to 95% Finance", href: "/vehicles/n-series-nmr85/" },
                  { model: "Isuzu NQR 81 K Commercial Truck", cat: "Medium Truck", engine: "5.2L 4HK1 Turbo Intercooled", cap: "5.5 – 6.0 Ton (8.5T GVW)", price: "From KES 4,775,000", finance: "Up to 95% Finance", href: "/vehicles/n-series-nqr81/" },
                  { model: "Isuzu NQR Xtra Long Truck", cat: "Medium Truck", engine: "5.2L 4HK1 (Extended Frame)", cap: "6.0 Ton (9.0T GVW)", price: "From KES 5,250,000", finance: "Up to 95% Finance", href: "/vehicles/n-series-nqr-xtra/" },
                  { model: "Isuzu FRR 90 N Cargo Truck", cat: "Distribution Truck", engine: "5.2L 4HK1-TCS (210 HP)", cap: "7.0 – 8.0 Ton (11T GVW)", price: "From KES 6,800,000", finance: "Up to 95% Finance", href: "/vehicles/f-series-frr90n/" },
                  { model: "Isuzu FVR 90 L / P Heavy Truck", cat: "Heavy Truck", engine: "5.2L / 7.8L Turbo Diesel", cap: "10 – 13 Ton (16T GVW)", price: "From KES 9,200,000", finance: "Asset Financing", href: "/vehicles/f-series-fvr90l/" },
                  { model: "Isuzu FVZ 34 T Heavy Tipper 6x4", cat: "Construction Tipper", engine: "7.8L 6HK1 (280 HP, 882 Nm)", cap: "16 Ton (26T GVW Tipper)", price: "From KES 12,800,000", finance: "Asset Financing", href: "/vehicles/f-series-fvz34t/" },
                  { model: "Isuzu NQR 33-Seater Matatu Bus", cat: "PSV Bus", engine: "5.2L 4HK1 Turbo Diesel", cap: "33 Passengers (NTSA)", price: "From KES 7,200,000", finance: "SACCO / Bank Finance", href: "/vehicles/bus-nqr-33/" },
                  { model: "Isuzu FRR 90 51-Seater School Bus", cat: "School Bus", engine: "5.2L 4HK1 (210 HP)", cap: "51 Students (NTSA Yellow)", price: "From KES 10,500,000", finance: "Termly School Loans", href: "/vehicles/bus-frr90n-51/" },
                  { model: "Isuzu FVR 34 67-Seater Coach", cat: "Luxury Coach", engine: "7.8L 6HK1 Diesel", cap: "67 Passengers (4x2 / 6x2)", price: "From KES 14,900,000", finance: "Corporate Financing", href: "/vehicles/bus-fvr34-67-4x2/" },
                  { model: "Isuzu mu-X 7-Seater Luxury SUV", cat: "Family SUV", engine: "1.9L / 3.0L 4x4", cap: "7 Passengers", price: "From KES 8,200,000", finance: "Up to 100% Finance", href: "/vehicles/mu-x-3000cc/" },
                ].map((row, idx) => (
                  <tr key={idx} className="hover:bg-red-50/50 transition-colors">
                    <td className="py-3 px-4 font-bold text-[#1a1a1a]">
                      <Link href={row.href} className="hover:text-[#D62B2B] hover:underline">
                        {row.model}
                      </Link>
                    </td>
                    <td className="py-3 px-4 text-gray-600 font-semibold">{row.cat}</td>
                    <td className="py-3 px-4 text-gray-700">{row.engine}</td>
                    <td className="py-3 px-4 text-gray-700 font-medium">{row.cap}</td>
                    <td className="py-3 px-4 font-black text-[#D62B2B]">{row.price}</td>
                    <td className="py-3 px-4 text-green-700 font-semibold">{row.finance}</td>
                    <td className="py-3 px-4 text-right">
                      <a
                        href={`https://wa.me/254768351483?text=${encodeURIComponent(`Hi Edwin, I am inquiring about pricing and financing for the ${row.model}.`)}`}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Request official price quote for ${row.model}`}
                        className="inline-flex items-center gap-1 bg-[#D62B2B] hover:bg-[#b82222] text-white text-[10px] font-black uppercase px-2.5 py-1.5 rounded transition"
                      >
                        Quote
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 bg-white border border-gray-200 rounded-lg p-5">
            <div className="flex flex-wrap gap-2.5">
              <Link href="/isuzu-prices-kenya/" className="bg-[#D62B2B] hover:bg-[#b82222] text-white px-4 py-2.5 rounded text-xs font-black uppercase tracking-wider transition-colors">
                Full 29-Model Price List →
              </Link>
              <Link href="/asset-financing/" className="bg-[#1a1a1a] hover:bg-[#D62B2B] text-white px-4 py-2.5 rounded text-xs font-black uppercase tracking-wider transition-colors">
                100% Bank Asset Financing
              </Link>
              <Link href="/truck-body-building/" className="border border-gray-300 hover:border-[#D62B2B] text-[#1a1a1a] px-4 py-2.5 rounded text-xs font-black uppercase tracking-wider transition-colors">
                Truck &amp; Bus Body Building
              </Link>
              <Link href="/locations/" className="border border-gray-300 hover:border-[#D62B2B] text-[#1a1a1a] px-4 py-2.5 rounded text-xs font-black uppercase tracking-wider transition-colors">
                Nationwide Delivery (47 Counties)
              </Link>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-gray-600">
              <span className="font-bold uppercase tracking-wider text-gray-500">Regional Hubs:</span>
              {["nairobi", "mombasa", "nakuru", "kisumu", "eldoret", "thika", "nyeri", "meru", "kisii", "machakos"].map((city) => (
                <Link key={city} href={`/locations/${city}/`} className="capitalize font-semibold text-[#1a1a1a] hover:text-[#D62B2B] hover:underline">
                  {city}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── MOVING CATALOG ── */}
      <MovingCatalog />

      {/* ── WHY CHOOSE US ── */}
      <section className="section-lazy py-12 px-4 sm:px-6 bg-[#f9f9f9] border-y border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-2">
              <div className="h-1 w-10 bg-[#D62B2B]" />
              <span className="text-[#D62B2B] font-black text-xs uppercase tracking-widest">Why Us</span>
              <div className="h-1 w-10 bg-[#D62B2B]" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase">
              Why Buy From <span className="text-[#D62B2B]">Edwin Kibira Isuzu?</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHY_FEATURES.map((f) => (
              <div key={f.title} className="bg-white p-6 rounded-xl border border-gray-200 border-t-4 border-t-[#D62B2B] hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-lg bg-gray-100 border border-gray-200 flex items-center justify-center">
                    {f.icon}
                  </div>
                  <span className="text-xs font-black text-gray-400 tracking-widest">{f.num}</span>
                </div>
                <h3 className="font-black text-[#1a1a1a] text-sm uppercase mb-2">{f.title}</h3>
                <p className="text-gray-600 text-xs leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINANCING BANNER ── */}
      <section
        className="relative py-12 px-4 sm:px-6 overflow-hidden"
        style={{ background: "linear-gradient(135deg, #D62B2B 0%, #a81e1e 100%)" }}
      >
        <div className="relative max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <p className="text-white/80 text-xs font-bold uppercase tracking-widest mb-1">Easy, Fast, Flexible</p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white uppercase leading-tight">
              Get Up To 100% Bank Financing
            </h2>
            <p className="text-white/95 mt-2 text-sm max-w-lg">
              Drive your new Isuzu today. We partner with leading Kenyan banks — low deposits, flexible repayment terms.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
            <Link
              href="/loan-calculator/"
              className="inline-flex items-center justify-center gap-2 bg-white text-[#D62B2B] px-7 py-3 font-black uppercase text-sm tracking-widest hover:bg-[#1a1a1a] hover:text-white transition-all"
            >
              Calculate Financing
            </Link>
            <a
              href="https://wa.me/254768351483"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 border-2 border-white text-white px-7 py-3 font-black uppercase text-sm tracking-widest hover:bg-white hover:text-[#D62B2B] transition-all"
            >
              <FaMessage size={15} /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* ── ABOUT SECTION ── */}
      <section className="section-lazy py-12 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="relative w-full h-64 sm:h-80 lg:h-[400px] overflow-hidden bg-[#f5f5f5]">
              <Image
                src="/vehicles/mux-3000cc.webp"
                alt="Edwin Kibira Isuzu Sales Kenya"
                fill
                className="object-contain p-6"
              />
              <div className="absolute bottom-0 left-0 bg-[#D62B2B] text-white px-6 py-4">
                <p className="font-black text-2xl leading-none">500+</p>
                <p className="text-xs uppercase tracking-widest font-semibold mt-1">Vehicles Sold in Kenya</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-1 w-10 bg-[#D62B2B]" />
                <span className="text-[#D62B2B] font-black text-xs uppercase tracking-widest">About Edwin Kibira Isuzu Sales</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase leading-tight">
                Your Trusted <span className="text-[#D62B2B]">Isuzu Dealer</span> in Kenya
              </h2>
              <p className="text-gray-600 leading-relaxed text-sm">
                Edwin Kibirai Isuzu Sales, in direct partnership with Central Farmers Garage (CFG Ltd) — one of Kenya&apos;s longest-standing authorized Isuzu 3S dealerships (Sales, Service, and Spares since 1982) — provides brand-new, zero-mileage Isuzu commercial trucks (FRR 90, NLR, NMR, NQR, FVR, FVZ), D-Max pickups (Single &amp; Double Cab), mu-X 7-seater SUVs, and passenger buses on Enterprise Road, Industrial Area, Nairobi. Every vehicle comes backed by an official 3-year / 100,000 km manufacturer warranty from Isuzu East Africa with up to 100% bank asset financing.
              </p>
              <ul className="space-y-2">
                {[
                  "Multi-Award Winning Authorized Isuzu Dealer — brand-new, zero-mileage vehicles",
                  "Full model range: Trucks (FRR90, N-Series), Buses, Pickups & SUVs",
                  "Up to 100% bank financing available with flexible repayment",
                  "360-Degree After-Sales Solutions: Genuine Parts, Lubricants, and Certified Servicing",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-gray-700">
                    <FaCircleCheck size={14} className="text-[#D62B2B] mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100">
                {[
                  { value: "500+", label: "Vehicles Sold" },
                  { value: "100%", label: "Genuine Isuzu" },
                  { value: "6 Days", label: "Support" },
                ].map((s) => (
                  <div key={s.label}>
                    <p className="text-2xl font-black text-[#D62B2B] leading-none">{s.value}</p>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-600 mt-1">{s.label}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link href="/vehicles/" className="inline-flex items-center gap-2 bg-[#D62B2B] text-white px-6 py-3 font-black uppercase text-xs tracking-widest hover:bg-[#b82222] transition-all">
                  Browse Vehicles <FaChevronRight size={14} />
                </Link>
                <Link href="/about/" className="inline-flex items-center gap-2 border-2 border-[#1a1a1a] text-[#1a1a1a] px-6 py-3 font-black uppercase text-xs tracking-widest hover:bg-[#1a1a1a] hover:text-white transition-all">
                  About Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="section-lazy py-14 bg-[#f9f9f9] border-t border-gray-100 overflow-hidden">
        {/* Header */}
        <div className="text-center mb-10 px-4">
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="h-1 w-10 bg-[#D62B2B]" />
            <span className="text-[#D62B2B] font-black text-xs uppercase tracking-widest">Happy Clients</span>
            <div className="h-1 w-10 bg-[#D62B2B]" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] uppercase">
            What Our <span className="text-[#D62B2B]">Customers Say</span>
          </h2>
          <p className="text-gray-600 text-sm mt-2">Real stories from real Kenyans who trust Edwin Kibira Isuzu Sales.</p>
        </div>

        {/* Row 1 — scrolls left */}
        <div className="relative flex overflow-hidden mb-5 group">
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#f9f9f9] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#f9f9f9] to-transparent z-10 pointer-events-none" />
          <div className="flex w-max animate-marquee gap-5 px-2">
            {[
              { name: "James Mwangi", role: "Fleet Owner, Nairobi", text: "I bought three NQR trucks from Edwin Kibira and the experience was seamless. Great financing terms and after-sales support has been excellent." },
              { name: "Grace Achieng", role: "Transport Business Owner, Kisumu", text: "Edwin walked me through everything — from model selection to bank financing. Got my D-Max with zero deposit. Highly recommend their services." },
              { name: "Peter Kamau", role: "Construction Company, Mombasa", text: "We've purchased 5 Isuzu trucks through Edwin Kibira Isuzu Sales. Transparent pricing and delivery has always been on time." },
              { name: "Samuel Otieno", role: "Agribusiness, Nakuru", text: "Needed a reliable pickup for my farm operations. The D-Max has been absolutely incredible. Edwin helped me secure 90% bank financing with ease." },
              { name: "Caroline Njeri", role: "School Bus Operator, Thika", text: "Edwin Kibira helped me get 2 Isuzu buses for my school transport business. The after-sale service team is always available when I need them." },
              { name: "David Kimani", role: "Logistics Company, Nairobi", text: "Our entire delivery fleet is Isuzu N-Series from Edwin Kibira. Best investment we've ever made. Low maintenance, high uptime, every time." },
            ].map((t, i) => (
              <div key={i} className="flex-shrink-0 w-72 sm:w-80 bg-white p-5 border border-gray-200 border-t-4 border-t-[#D62B2B] shadow-sm hover:shadow-md transition-shadow">
                <div className="flex gap-0.5 mb-3" aria-hidden="true">
                  {[...Array(5)].map((_, j) => (
                    <FaStar key={j} size={12} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <span className="sr-only">5 out of 5 stars rating</span>
                <p className="text-gray-600 text-sm leading-relaxed mb-4 italic">&ldquo;{t.text}&rdquo;</p>
                <div>
                  <p className="font-black text-[#1a1a1a] text-xs uppercase tracking-wide">{t.name}</p>
                  <p className="text-[#D62B2B] text-xs font-bold">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2 — scrolls right (reverse) */}
        <div className="relative flex overflow-hidden group">
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#f9f9f9] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#f9f9f9] to-transparent z-10 pointer-events-none" />
          <div className="flex w-max animate-marquee-reverse gap-5 px-2">
            {[
              { name: "Brian Omondi", role: "Contractor, Eldoret", text: "I've been running Isuzu trucks for 8 years. Switched to buying from Edwin Kibira Isuzu Sales and the service level is unmatched in Kenya." },
              { name: "Susan Wanjiku", role: "Entrepreneur, Nairobi", text: "Bought a brand new mu-X for my family. The vehicle is a dream. Edwin's team made the entire process smooth, from financing to delivery." },
              { name: "Ahmed Ibrahim", role: "Import/Export, Mombasa", text: "Needed reliable trucks for my port operations. Got 3 FRR trucks from Edwin. Zero downtime in 2 years. Truly the best commercial vehicles." },
              { name: "Ruth Chebet", role: "Dairy Farmer, Rift Valley", text: "Edwin helped me get a single cab D-Max for farm use. The off-road capability is incredible and maintenance costs are very low." },
              { name: "John Njoroge", role: "Real Estate Developer, Karen", text: "Bought an Isuzu mu-X for site visits. The 4x4 capability is phenomenal. Would absolutely buy from Edwin Kibira again without hesitation." },
              { name: "Joseph Kiprotich", role: "Mining Company, Taita Taveta", text: "Extreme terrain demands extreme vehicles. The Isuzu D-Max 4x4 from Edwin Kibira handles everything we throw at it. Outstanding machine." },
            ].map((t, i) => (
              <div key={i} className="flex-shrink-0 w-72 sm:w-80 bg-white p-5 border border-gray-200 border-t-4 border-t-[#D62B2B] shadow-sm hover:shadow-md transition-shadow">
                <div className="flex gap-0.5 mb-3" aria-hidden="true">
                  {[...Array(5)].map((_, j) => (
                    <FaStar key={j} size={12} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <span className="sr-only">5 out of 5 stars rating</span>
                <p className="text-gray-600 text-sm leading-relaxed mb-4 italic">&ldquo;{t.text}&rdquo;</p>
                <div>
                  <p className="font-black text-[#1a1a1a] text-xs uppercase tracking-wide">{t.name}</p>
                  <p className="text-[#D62B2B] text-xs font-bold">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ── TIKTOK SHOWCASE ── */}
      <section className="section-lazy pt-8 pb-14 px-4 sm:px-6 bg-[#0d0d0d] border-t border-gray-900">
        <div className="max-w-7xl mx-auto">

          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="h-1 w-10 bg-[#FF6B6B]" />
                <span className="text-[#FF6B6B] font-black text-xs uppercase tracking-widest">As Seen on TikTok</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white uppercase leading-tight">
                From Our <span className="text-[#FF6B6B]">Showroom</span> to You
              </h2>
              <p className="text-gray-300 text-sm mt-2 max-w-xl">
                Real vehicles. Real deliveries. Real customers. See why thousands of Kenyans trust Edwin Kibira Isuzu Sales for their next vehicle.
              </p>
            </div>
            <a
              href="https://www.tiktok.com/@edwinkibiraisuzusales"
              target="_blank"
              rel="noreferrer"
              className="flex-shrink-0 flex items-center gap-2 border border-white/20 text-white px-5 py-2.5 text-xs font-black uppercase tracking-widest hover:bg-white hover:text-[#1a1a1a] transition-all"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.3 6.3 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.72a8.19 8.19 0 0 0 4.78 1.52V6.79a4.85 4.85 0 0 1-1.01-.1Z"/></svg>
              Follow @edwinkibiraisuzusales
            </a>
          </div>

          {/* Videos Grid — one video plays at a time */}
          <TikTokGallery />

          {/* Bottom CTA */}
          <div className="mt-10 text-center border-t border-white/10 pt-8">
            <p className="text-gray-300 text-sm mb-4">Like what you see? We post new content every week.</p>
            <a
              href="https://www.tiktok.com/@edwinkibiraisuzusales"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#D62B2B] text-white px-8 py-3 font-black text-xs uppercase tracking-widest hover:bg-[#b01e1e] transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.3 6.3 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.72a8.19 8.19 0 0 0 4.78 1.52V6.79a4.85 4.85 0 0 1-1.01-.1Z"/></svg>
              Follow Us on TikTok — @edwinkibiraisuzusales
            </a>
          </div>

        </div>
      </section>

      
      {/* ── FREQUENTLY ASKED QUESTIONS (GEO & GOOGLE SEARCH OPTIMIZED) ── */}
      <section className="section-lazy py-16 px-4 sm:px-6 bg-[#fcfcfc] border-t border-gray-100">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-3 mb-2">
              <div className="h-1 w-10 bg-[#D62B2B]" />
              <span className="text-[#D62B2B] font-black text-xs uppercase tracking-widest">Search & AI Answers</span>
              <div className="h-1 w-10 bg-[#D62B2B]" />
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#1a1a1a] uppercase">
              Frequently Asked <span className="text-[#D62B2B]">Questions</span>
            </h2>
            <p className="text-gray-600 text-sm mt-2">
              Everything you need to know about buying an Isuzu vehicle in Kenya with Edwin Kibirai Isuzu Sales.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "Who is the best Isuzu dealer in Kenya?",
                a: "Edwin Kibirai Isuzu Sales (also searched as Edwin Kibira Isuzu) on Enterprise Road, Industrial Area in Nairobi is recognized as Kenya's premier authorized dealership sales partner. They offer the complete lineup of brand-new Isuzu trucks (FRR 90, NLR, NQR, NMR, FVR, FVZ), D-Max pickups, and buses with official 3-year/100,000 km manufacturer warranties, up to 100% bank financing with major Kenyan banks, and nationwide delivery across all 47 counties. Call 0768 351 483."
              },
              {
                q: "What is the price of an Isuzu D-Max in Kenya in 2026?",
                a: "In 2026, brand-new Isuzu D-Max prices start from KES 3,890,000 for the TFR 87 Single Cab 4x2 1.9L, KES 4,390,000 for the TFS 87 Single Cab 4x4, KES 5,850,000 for the TFS 87 Double Cab 4x4 Manual, and up to KES 8,900,000 for the top-spec TFS 40 3.0L V-Cross / LS-E Automatic. Call 0768 351 483 for current offers."
              },
              {
                q: "How much is an Isuzu FRR 90 truck in Kenya?",
                a: "The Isuzu FRR 90 (11-tonne GVW, 7–8 tonne payload champion) chassis ranges from KES 6,800,000 to KES 7,600,000 before bodybuilding. Fully fabricated units (cargo dropside, steel box body, or refrigerated unit) range from KES 7.8M to KES 8.5M complete."
              },
              {
                q: "How does 100% bank asset financing work for buying an Isuzu?",
                a: "Edwin Kibirai Isuzu Sales partners with Co-operative Bank, KCB, Equity Bank, NCBA, Stanbic Bank, and Family Bank to provide up to 100% asset financing with flexible repayment tenures of up to 60 to 72 months. Pre-approval takes 48–72 hours with only 6 months bank statements, KRA PIN, and National ID."
              },
              {
                q: "Where is Edwin Kibirai Isuzu Sales located in Nairobi?",
                a: "The main showroom and consultation desk is located on Enterprise Road, Industrial Area, Nairobi, Kenya. We arrange nationwide delivery across all 47 counties including Mombasa, Kisumu, Nakuru, Eldoret, and Thika."
              },
              {
                q: "What warranty and service comes with brand-new Isuzu vehicles?",
                a: "Every vehicle is brand new zero-mileage and comes with the official Isuzu East Africa manufacturer warranty of 3 years or 100,000 km, supported by genuine Isuzu parts and certified technical workshops nationwide."
              }
            ].map((faq, i) => (
              <div key={i} className="border border-gray-200 rounded-lg p-5 bg-white hover:border-[#D62B2B] transition-colors shadow-sm">
                <h3 className="font-black text-[#1a1a1a] text-base mb-2">{faq.q}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT / SHOWROOM ── */}
      <section className="bg-[#141414] border-t-4 border-[#D62B2B] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-14 lg:py-16">

          {/* Section Header */}
          <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
            <div>
              <span className="inline-block bg-[#D62B2B] text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 mb-3">
                Enterprise Road, Industrial Area · Nairobi
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-white uppercase leading-tight">
                Visit Our <span className="text-[#D62B2B]">Showroom</span>
              </h2>
            </div>
            <p className="text-gray-300 text-sm max-w-md">
              Inspect brand-new Isuzu trucks, D-Max pickups, buses &amp; mu-X SUVs in person, arrange test drives, or request stamped bank proforma invoices.
            </p>
          </div>

          {/* Balanced 2-Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">

            {/* Left Column (5 cols): Single Cohesive Showroom Info + Actions Card */}
            <div className="lg:col-span-5 bg-[#1b1b1e] border border-white/10 rounded-xl p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-black text-white uppercase tracking-tight border-b border-white/10 pb-3">
                  Edwin Kibirai Isuzu Sales
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5 text-sm">
                  <div className="bg-black/30 border border-white/10 rounded-lg p-3.5">
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Showroom Address</p>
                    <p className="text-white font-bold">Road A, Off Enterprise Road, Industrial Area, Nairobi</p>
                  </div>

                  <div className="bg-black/30 border border-white/10 rounded-lg p-3.5">
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Direct Sales Desk</p>
                    <a href="tel:+254768351483" className="text-white hover:text-[#D62B2B] font-black text-base transition-colors inline-block">
                      0768 351 483
                    </a>
                    <p className="text-gray-300 text-xs mt-0.5">edwin@cfg.co.ke</p>
                  </div>

                  <div className="bg-black/30 border border-white/10 rounded-lg p-3.5 sm:col-span-2 lg:col-span-1">
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Opening Hours</p>
                    <p className="text-white font-bold text-xs sm:text-sm">Monday – Friday: 8:00 AM – 6:00 PM</p>
                    <p className="text-gray-300 text-xs mt-0.5">Saturday: 9:00 AM – 4:00 PM · Closed Sundays</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-white/10">
                <Link
                  href="/get-quote/"
                  className="flex items-center justify-center gap-2 bg-[#D62B2B] text-white px-4 py-3.5 min-h-[44px] rounded-lg font-black uppercase text-xs tracking-widest hover:bg-[#b82222] transition-colors"
                >
                  Get a Quote <FaArrowRight size={12} />
                </Link>
                <a
                  href="https://wa.me/254768351483?text=Hi+Edwin%2C+I+would+like+to+visit+your+Enterprise+Road+showroom+to+view+Isuzu+vehicles."
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 bg-[#15803d] text-white px-4 py-3.5 min-h-[44px] rounded-lg font-black uppercase text-xs tracking-widest hover:bg-[#166534] transition-colors"
                >
                  <FaWhatsapp size={15} /> WhatsApp
                </a>
              </div>
            </div>

            {/* Right Column (7 cols): Live Working Interactive Google Map + Quick Showroom Strip */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-4">
              <GoogleMapFacade />

              <div className="bg-[#1b1b1e] border border-white/10 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-black text-white uppercase">Book a Showroom Inspection or Test Drive</h3>
                  <p className="text-gray-300 text-xs mt-0.5">Nationwide delivery &amp; up to 100% bank asset finance available.</p>
                </div>
                <div className="flex flex-wrap gap-2.5 flex-shrink-0">
                  <Link
                    href="/book-test-drive/"
                    className="inline-flex items-center justify-center gap-2 bg-white text-[#141414] hover:bg-gray-100 px-4 py-2.5 min-h-[44px] rounded-lg font-black uppercase text-xs tracking-wider transition-colors"
                  >
                    Book Test Drive
                  </Link>
                  <a
                    href="https://maps.google.com/?q=Isuzu+East+Africa,+Enterprise+Road,+Nairobi"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 border border-white/25 text-white hover:bg-white/10 px-4 py-2.5 min-h-[44px] rounded-lg font-black uppercase text-xs tracking-wider transition-colors"
                  >
                    Get Directions
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
