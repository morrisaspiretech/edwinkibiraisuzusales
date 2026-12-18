"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import GoogleMapFacade from "@/components/home/GoogleMapFacade";
import { GBP_MAP_DIRECTIONS_URL } from "@/lib/location";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import {
  FaChevronRight,
  FaArrowRight,
  FaPhone,
  FaWhatsapp,
  FaCircleCheck,
  FaClock,
  FaMapLocationDot,
} from "react-icons/fa6";

const VALUES = [
  {
    num: "01",
    title: "Integrity First",
    desc: "Transparent proforma invoicing with zero hidden charges — honest model advice aligned to your route and budget.",
  },
  {
    num: "02",
    title: "Product Mastery",
    desc: "Detailed guidance on payloads, gearing, body builders, and bank asset finance requirements across every Isuzu class.",
  },
  {
    num: "03",
    title: "47-County Reach",
    desc: "Based on Enterprise Road in Nairobi with direct delivery to Mombasa, Nakuru, Kisumu, Eldoret, and nationwide.",
  },
  {
    num: "04",
    title: "After-Sales Care",
    desc: "Dedicated assistance on genuine Isuzu East Africa service intervals, warranty coverage, and spare parts support.",
  },
];

const MODELS = [
  {
    image: "/vehicles/grouped/batch3/3.jpeg",
    title: "Isuzu D-Max",
    subtitle: "Pickup Trucks",
    desc: "The #1 pickup in Kenya. Available in Single Cab, Space Cab, and Double Cab configurations with 4x2 and 4x4 drivetrains.",
    tags: ["Single Cab", "Double Cab", "4x4", "4x2"],
    link: "/vehicles/#pickups",
  },
  {
    image: "/vehicles/mu-x-1900cc-gallery/1.jpeg",
    title: "Isuzu mu-X",
    subtitle: "Premium SUV",
    desc: "A commanding 7-seater SUV with diesel power, premium interior, and legendary off-road capability. Kenya's best family SUV.",
    tags: ["7-Seater", "Turbo Diesel", "4x4", "Premium"],
    link: "/vehicles/#suvs",
  },
  {
    image: "/vehicles/n-series-truck.webp",
    title: "Isuzu N-Series",
    subtitle: "Commercial Trucks",
    desc: "NLR, NMR, NQR, and NPS trucks — the backbone of Kenyan logistics. Reliable, fuel-efficient, and built for the long haul.",
    tags: ["NLR 77", "NQR 81", "NPS 81H", "Fleet"],
    link: "/vehicles/#trucks",
  },
  {
    image: "/vehicles/frr90-bus.webp",
    title: "Isuzu Buses",
    subtitle: "Transport Solutions",
    desc: "FRR and FVR-based buses for school transport, SACCO routes, and private hire. Trusted by bus operators across Kenya.",
    tags: ["School Bus", "SACCO", "FRR 90", "FVR"],
    link: "/vehicles/#buses",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* ── HERO HEADER WITH STICKY BACKGROUND ── */}
      <header
        className="relative bg-[#141414] overflow-hidden border-b-4 border-[#D62B2B]"
        style={{ minHeight: 400, clipPath: "inset(0)" }}
      >
        <img
          src="/vehicles/grouped/batch3/3.jpeg"
          alt="Edwin Kibira Isuzu Dealership Nairobi"
          className="fixed inset-x-0 top-[64px] lg:top-[104px] h-[420px] w-full object-cover object-center opacity-40 pointer-events-none"
        />
        <div className="fixed inset-x-0 top-[64px] lg:top-[104px] h-[420px] bg-gradient-to-r from-[#141414] via-[#141414]/75 to-black/30 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-12 sm:py-16">
          <nav className="flex items-center gap-2 text-[10px] font-bold uppercase text-gray-300 mb-4 tracking-widest">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <FaChevronRight size={9} />
            <span className="text-[#FF6B6B]">About Us</span>
          </nav>

          <span className="inline-block bg-[#D62B2B] text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 mb-4">
            Our Story
          </span>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white uppercase tracking-tight leading-tight mb-4 max-w-3xl">
            Edwin Kibira <span className="text-[#FF6B6B]">Isuzu Sales</span>
          </h1>
          <p className="text-gray-200 text-sm sm:text-lg max-w-2xl font-medium leading-relaxed mb-7">
            Kenya&apos;s dedicated authorized Isuzu sales partner — serving drivers, schools, and logistics fleets with genuine zero-mileage vehicles and bank asset finance.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/vehicles/"
              className="inline-flex items-center gap-2 bg-[#D62B2B] hover:bg-[#b82222] text-white font-black uppercase text-xs tracking-wider px-6 py-3.5 min-h-[44px] rounded-lg transition-colors"
            >
              Browse Our Vehicles <FaArrowRight size={12} />
            </Link>
            <a
              href={buildWhatsAppUrl({
                message:
                  "Hi Edwin, I was reading about Edwin Kibira Isuzu Sales on your About page and would like to enquire about an Isuzu vehicle.",
                pagePath: "/about/",
              })}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#15803d] hover:bg-[#166534] text-white font-black uppercase text-xs tracking-wider px-6 py-3.5 min-h-[44px] rounded-lg transition-colors"
            >
              <FaWhatsapp size={15} /> WhatsApp Us
            </a>
          </div>
        </div>
      </header>

      {/* ── WHO WE ARE ── */}
      <section className="py-12 sm:py-16 px-4 sm:px-8 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div className="relative rounded-xl overflow-hidden bg-[#f8f9fa] border border-gray-200">
            <img
              src="/vehicles/mux-hero.png"
              alt="Isuzu mu-X on a Kenyan road"
              className="w-full h-[320px] sm:h-[400px] object-cover"
            />
            <div className="absolute bottom-0 right-0 bg-[#141414] text-white px-6 py-4">
              <p className="font-black text-sm uppercase tracking-wide">Authorised Dealer</p>
              <p className="text-[11px] uppercase tracking-widest text-[#FF6B6B] mt-0.5">
                Isuzu East Africa · CFG Ltd
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <span className="text-[#D62B2B] font-black text-[10px] uppercase tracking-widest block mb-1">
                Who We Are
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#141414] uppercase leading-tight">
                Your Trusted <span className="text-[#D62B2B]">Isuzu Partner</span> in Kenya
              </h2>
            </div>

            <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
              Edwin Kibira Isuzu Sales is an <strong className="text-[#141414]">authorised Isuzu sales consultancy</strong> working alongside Central Farmers Garage (CFG Ltd) on Enterprise Road, Nairobi. We supply the complete Isuzu range — D-Max pickups, mu-X 7-seater SUVs, N-Series &amp; F-Series commercial trucks, buses, and UD Quester prime movers.
            </p>
            <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
              We partner with Co-op Bank, Equity Bank, KCB, NCBA, and Stanbic to structure up to 100% asset financing for individuals, SMEs, schools, NGOs, and corporate transport operators across all 47 counties.
            </p>

            <div className="space-y-2.5 pt-2">
              {[
                "100% Genuine Isuzu Vehicles — Zero Mileage, Official Manufacturer Warranty",
                "Bank Asset Financing — 0% to 20% Deposit Across Major Kenyan Banks",
                "Turnkey Body Building — Box Bodies, Reefers, Tippers, Tankers & Buses",
                "Transparent Stamped Proforma Invoices — Zero Hidden Fees",
              ].map((point) => (
                <div key={point} className="flex items-start gap-2.5">
                  <FaCircleCheck size={15} className="text-[#D62B2B] flex-shrink-0 mt-0.5" />
                  <p className="text-gray-800 text-xs sm:text-sm font-semibold">{point}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── OUR CORE VALUES (COMPACT ARCHITECTURAL STRIP) ── */}
      <section className="py-12 px-4 sm:px-8 bg-[#f8f9fa] border-y border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6">
            <span className="text-[#D62B2B] font-black text-[10px] uppercase tracking-widest block mb-1">
              What Drives Us
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#141414] uppercase tracking-tight">
              Our <span className="text-[#D62B2B]">Core Values</span>
            </h2>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-gray-200">
            {VALUES.map((v) => (
              <div key={v.title} className="p-5 sm:p-6">
                <span className="text-xs font-black text-[#D62B2B] tracking-widest block mb-1.5">
                  {v.num}
                </span>
                <h3 className="text-sm font-black text-[#141414] uppercase mb-2">{v.title}</h3>
                <p className="text-gray-600 text-xs leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MODELS WE SELL ── */}
      <section className="py-12 sm:py-16 px-4 sm:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
            <div>
              <span className="text-[#D62B2B] font-black text-[10px] uppercase tracking-widest block mb-1">
                Showroom Range
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#141414] uppercase tracking-tight">
                The Full <span className="text-[#D62B2B]">Isuzu Range</span>
              </h2>
            </div>
            <Link
              href="/vehicles/"
              className="text-xs font-black uppercase tracking-wider text-[#D62B2B] hover:underline"
            >
              Browse All 29+ Models →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {MODELS.map((model) => (
              <Link
                key={model.title}
                href={model.link}
                className="bg-white border border-gray-200 border-t-4 border-t-[#D62B2B] rounded-xl hover:shadow-lg transition-all group overflow-hidden flex flex-col"
              >
                <div className="relative w-full h-44 bg-[#f5f5f5] overflow-hidden">
                  <Image
                    src={model.image}
                    alt={model.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4 sm:p-5 flex flex-col flex-grow">
                  <p className="text-[#D62B2B] font-black text-[10px] uppercase tracking-widest mb-1">
                    {model.subtitle}
                  </p>
                  <h3 className="text-base font-black text-[#141414] uppercase mb-1.5">{model.title}</h3>
                  <p className="text-gray-600 text-xs leading-relaxed mb-3 flex-grow">{model.desc}</p>
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-gray-100">
                    {model.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-gray-100 text-[#141414] rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT / SHOWROOM CTA ── */}
      <section className="bg-[#141414] border-t-4 border-[#D62B2B] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 lg:py-16">
          <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
            <div>
              <span className="inline-block bg-[#D62B2B] text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 mb-2.5">
                Get In Touch
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight">
                Ready To Own <span className="text-[#FF6B6B]">An Isuzu?</span>
              </h2>
            </div>
            <p className="text-gray-300 text-xs sm:text-sm max-w-md">
              Talk to our Enterprise Road Isuzu desk today — book an inspection, test drive, or request an official proforma invoice.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-5 bg-[#1b1b1e] border border-white/10 rounded-xl p-6 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                {[
                  {
                    icon: <FaMapLocationDot size={18} />,
                    label: "Showroom Address",
                    value: "Road A, off Enterprise Road, Nairobi",
                    href: GBP_MAP_DIRECTIONS_URL,
                  },
                  {
                    icon: <FaPhone size={16} />,
                    label: "Direct Phone",
                    value: "0768 351 483",
                    href: "tel:+254768351483",
                  },
                  {
                    icon: <FaWhatsapp size={18} />,
                    label: "WhatsApp Sales Desk",
                    value: "Chat With Edwin Now",
                    href: buildWhatsAppUrl({
                      message:
                        "Hi Edwin, I read your About page and am interested in purchasing an Isuzu vehicle.",
                      pagePath: "/about/",
                    }),
                    isWhatsApp: true,
                  },
                  {
                    icon: <FaClock size={16} />,
                    label: "Opening Hours",
                    value: "Mon–Fri 8AM–6PM · Sat 9AM–4PM",
                    href: null,
                  },
                ].map((item) => {
                  const inner = (
                    <div className="flex items-center gap-3.5 bg-black/30 border border-white/10 px-4 py-3.5 rounded-lg hover:border-[#D62B2B] transition-colors group">
                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 text-white ${
                          item.isWhatsApp ? "bg-[#15803d]" : "bg-[#D62B2B]"
                        }`}
                      >
                        {item.icon}
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                          {item.label}
                        </p>
                        <p className="text-white font-bold text-sm leading-snug truncate">{item.value}</p>
                      </div>
                      {item.href && (
                        <FaArrowRight
                          size={12}
                          className="ml-auto text-gray-400 group-hover:text-white flex-shrink-0"
                        />
                      )}
                    </div>
                  );
                  return item.href ? (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div key={item.label}>{inner}</div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-white/10">
                <Link
                  href="/get-quote/"
                  className="flex items-center justify-center gap-2 bg-[#D62B2B] hover:bg-[#b82222] text-white px-4 py-3 min-h-[44px] rounded-lg font-black uppercase text-xs tracking-wider transition-colors"
                >
                  Get a Quote <FaArrowRight size={12} />
                </Link>
                <a
                  href={buildWhatsAppUrl({
                    message: "Hi Edwin, I would like to enquire about an Isuzu vehicle.",
                    pagePath: "/about/",
                  })}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 bg-[#15803d] hover:bg-[#166534] text-white px-4 py-3 min-h-[44px] rounded-lg font-black uppercase text-xs tracking-wider transition-colors"
                >
                  <FaWhatsapp size={15} /> WhatsApp
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between gap-4">
              <GoogleMapFacade />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
