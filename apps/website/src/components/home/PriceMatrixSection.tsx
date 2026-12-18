"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { VEHICLES_DATA } from "@/data/vehicles";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

type CategoryTab = "Featured" | "Pickups" | "Trucks" | "Buses" | "SUVs";

interface PriceRow {
  id: string;
  model: string;
  cat: Exclude<CategoryTab, "Featured">;
  engine: string;
  cap: string;
  price: string;
  finance: string;
  featured?: boolean;
}

const PRICE_ROWS: PriceRow[] = [
  { id: "tfr87-4x2", model: "D-Max TFR 87 Single Cab 4x2", cat: "Pickups", engine: "1.9L Diesel · 150 HP", cap: "1.2 Ton Payload", price: "From KES 3,890,000", finance: "0%–10% Deposit", featured: true },
  { id: "tfs87-4x4-manual", model: "D-Max TFS 87 Single Cab 4x4", cat: "Pickups", engine: "1.9L Diesel · 4x4", cap: "1.2 Ton Payload", price: "From KES 4,390,000", finance: "0%–10% Deposit" },
  { id: "tfs87-double-manual", model: "D-Max TFS 87 Double Cab 4x4", cat: "Pickups", engine: "1.9L BluePower 4x4", cap: "5 Seats + 1.0T", price: "From KES 5,850,000", finance: "Up to 100% Finance", featured: true },
  { id: "tfs40-double-auto", model: "D-Max TFS 40 3.0L Double Cab", cat: "Pickups", engine: "3.0L 4JJ3 · 190 HP", cap: "Flagship 4x4 Auto", price: "From KES 7,800,000", finance: "Up to 100% Finance" },
  { id: "n-series-nlr", model: "Isuzu NLR 77E Light Truck", cat: "Trucks", engine: "3.0L 4JH1 Turbo Diesel", cap: "2.5–3.0 Ton (4.5T GVW)", price: "From KES 3,850,000", finance: "Up to 95% Finance" },
  { id: "n-series-nmr85", model: "Isuzu NMR 85H Commercial", cat: "Trucks", engine: "3.0L 4JJ1 Common Rail", cap: "3.5 Ton (5.5T GVW)", price: "From KES 4,350,000", finance: "Up to 95% Finance" },
  { id: "n-series-nqr81", model: "Isuzu NQR 81K Medium Truck", cat: "Trucks", engine: "5.2L 4HK1 Turbo Diesel", cap: "5.5–6.0 Ton (8.5T GVW)", price: "From KES 4,775,000", finance: "Up to 95% Finance", featured: true },
  { id: "n-series-nqr-xtra", model: "Isuzu NQR Xtra Long", cat: "Trucks", engine: "5.2L 4HK1 Extended", cap: "6.0 Ton (9.0T GVW)", price: "From KES 5,250,000", finance: "Up to 95% Finance" },
  { id: "f-series-frr90n", model: "Isuzu FRR 90N Cargo Truck", cat: "Trucks", engine: "5.2L 4HK1 · 210 HP", cap: "7.0–8.0 Ton (11T GVW)", price: "From KES 6,800,000", finance: "Up to 95% Finance", featured: true },
  { id: "f-series-fvr90l", model: "Isuzu FVR 90 L / P Heavy", cat: "Trucks", engine: "7.8L 6HK1 Turbo Diesel", cap: "10–13 Ton (16T GVW)", price: "From KES 9,200,000", finance: "Asset Financing" },
  { id: "f-series-fvz34t", model: "Isuzu FVZ 34T Tipper 6x4", cat: "Trucks", engine: "7.8L 6HK1 · 280 HP", cap: "16 Ton (26T GVW)", price: "From KES 12,800,000", finance: "Asset Financing" },
  { id: "bus-nqr-33", model: "Isuzu NQR 33-Seater Bus", cat: "Buses", engine: "5.2L 4HK1 Turbo Diesel", cap: "33 Passengers (NTSA)", price: "From KES 7,200,000", finance: "SACCO / Bank Loan", featured: true },
  { id: "bus-frr90n-51", model: "Isuzu FRR 90 51-Seater Bus", cat: "Buses", engine: "5.2L 4HK1 · 210 HP", cap: "51 Students (School)", price: "From KES 10,500,000", finance: "Termly School Loan" },
  { id: "bus-fvr34-67-4x2", model: "Isuzu FVR 34 67-Seater Coach", cat: "Buses", engine: "7.8L 6HK1 Diesel", cap: "67 Passengers Coach", price: "From KES 14,900,000", finance: "Corporate Finance" },
  { id: "mu-x-1900cc", model: "Isuzu mu-X 1.9L LS-U 7-Seater", cat: "SUVs", engine: "1.9L BluePower Auto", cap: "7 Passengers · SUV", price: "From KES 8,200,000", finance: "Up to 100% Finance" },
  { id: "mu-x-3000cc", model: "Isuzu mu-X 3.0L LS-T 4x4", cat: "SUVs", engine: "3.0L 4JJ3 · 190 HP", cap: "7 Passengers · 4x4", price: "From KES 9,400,000", finance: "Up to 100% Finance", featured: true },
];

const TABS: CategoryTab[] = ["Featured", "Pickups", "Trucks", "Buses", "SUVs"];

export default function PriceMatrixSection() {
  const [activeTab, setActiveTab] = useState<CategoryTab>("Featured");

  const visibleRows =
    activeTab === "Featured"
      ? PRICE_ROWS.filter((r) => r.featured)
      : PRICE_ROWS.filter((r) => r.cat === activeTab);

  return (
    <section className="section-lazy py-10 sm:py-12 px-4 sm:px-6 bg-[#f8f9fa] border-b border-gray-200">
      <div className="max-w-7xl mx-auto">
        {/* Header + Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2.5 mb-1.5">
              <div className="h-1 w-8 bg-[#D62B2B]" />
              <span className="text-[#D62B2B] font-black text-[10px] uppercase tracking-widest">
                2026 Kenya Price List
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-[#141414] uppercase tracking-tight">
              Isuzu Showroom Prices in <span className="text-[#D62B2B]">Kenya</span>
            </h2>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-1 lg:pb-0">
            {TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`flex-shrink-0 px-3.5 py-2 min-h-[40px] rounded-lg text-[11px] font-black uppercase tracking-wider transition-colors cursor-pointer ${
                  activeTab === tab
                    ? "bg-[#141414] text-white"
                    : "bg-white border border-gray-200 text-gray-700 hover:border-[#D62B2B]"
                }`}
              >
                {tab === "Featured" ? "Top Models (6)" : tab}
              </button>
            ))}
          </div>
        </div>

        {/* Desktop Compact Table (Fits cleanly without horizontal clipping) */}
        <div className="hidden md:block bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#141414] text-white uppercase text-[10px] tracking-wider">
                <th className="py-3 px-4 font-black">Model</th>
                <th className="py-3 px-4 font-black">Engine &amp; Capacity</th>
                <th className="py-3 px-4 font-black">Price (KES)</th>
                <th className="py-3 px-4 font-black">Financing</th>
                <th className="py-3 px-4 font-black text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {visibleRows.map((row) => {
                const href = `/vehicles/${row.id}/`;
                const waHref = buildWhatsAppUrl({
                  message: `Hi Edwin, please share the 2026 official price and bank financing quote for the Isuzu ${row.model} (${row.price}).`,
                  pagePath: href,
                  productTitle: `Isuzu ${row.model}`,
                  imagePath: VEHICLES_DATA[row.id]?.heroImage,
                });
                return (
                  <tr key={row.id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-2.5 px-4 font-bold text-[#141414]">
                      <Link href={href} className="hover:text-[#D62B2B] hover:underline">
                        {row.model}
                      </Link>
                      <span className="block text-[10px] font-semibold text-gray-500 uppercase">
                        {row.cat}
                      </span>
                    </td>
                    <td className="py-2.5 px-4 text-gray-700 text-xs">
                      <span className="font-semibold text-[#141414] block">{row.engine}</span>
                      <span className="text-gray-500">{row.cap}</span>
                    </td>
                    <td className="py-2.5 px-4 font-black text-[#D62B2B] text-xs sm:text-sm tabular-nums whitespace-nowrap">
                      {row.price}
                    </td>
                    <td className="py-2.5 px-4 text-[#15803d] font-bold text-xs whitespace-nowrap">
                      {row.finance}
                    </td>
                    <td className="py-2.5 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <a
                          href={waHref}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`WhatsApp quote for ${row.model}`}
                          className="inline-flex items-center gap-1 bg-[#15803d] hover:bg-[#166534] text-white px-2.5 py-1.5 rounded-md text-[10px] font-black uppercase tracking-wider transition-colors"
                        >
                          <FaWhatsapp size={12} /> Quote
                        </a>
                        <Link
                          href={href}
                          className="inline-flex items-center gap-0.5 border border-gray-300 hover:border-[#141414] text-[#141414] px-2.5 py-1.5 rounded-md text-[10px] font-black uppercase tracking-wider transition-colors"
                        >
                          Specs <ChevronRight size={11} />
                        </Link>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile Compact Stack (Zero horizontal scrollbars or cut buttons) */}
        <div className="md:hidden space-y-2.5">
          {visibleRows.map((row) => {
            const href = `/vehicles/${row.id}/`;
            const waHref = buildWhatsAppUrl({
              message: `Hi Edwin, please share the 2026 official price and bank financing quote for the Isuzu ${row.model} (${row.price}).`,
              pagePath: href,
              productTitle: `Isuzu ${row.model}`,
              imagePath: VEHICLES_DATA[row.id]?.heroImage,
            });
            return (
              <div
                key={row.id}
                className="bg-white border border-gray-200 rounded-xl p-3.5 shadow-sm flex flex-col gap-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <span className="text-[10px] font-black uppercase tracking-wider text-gray-500">
                      {row.cat} · {row.cap}
                    </span>
                    <Link
                      href={href}
                      className="block font-black text-sm text-[#141414] hover:text-[#D62B2B] leading-snug"
                    >
                      {row.model}
                    </Link>
                  </div>
                  <span className="font-black text-xs text-[#D62B2B] whitespace-nowrap tabular-nums">
                    {row.price}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-gray-100">
                  <span className="text-[11px] font-bold text-[#15803d]">{row.finance}</span>
                  <div className="flex items-center gap-2">
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-1 bg-[#15803d] hover:bg-[#166534] text-white px-3 min-h-[38px] rounded-lg text-[10px] font-black uppercase tracking-wider"
                    >
                      <FaWhatsapp size={12} /> Quote
                    </a>
                    <Link
                      href={href}
                      className="inline-flex items-center justify-center gap-0.5 border border-gray-300 text-[#141414] px-3 min-h-[38px] rounded-lg text-[10px] font-black uppercase tracking-wider"
                    >
                      Specs <ChevronRight size={11} />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Compact Action & County Footer Bar */}
        <div className="mt-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3 bg-white border border-gray-200 rounded-xl p-4">
          <div className="flex flex-wrap gap-2">
            <Link
              href="/isuzu-prices-kenya/"
              className="inline-flex items-center gap-1 bg-[#D62B2B] hover:bg-[#b82222] text-white px-3.5 py-2 min-h-[40px] rounded-lg text-[11px] font-black uppercase tracking-wider transition-colors"
            >
              Full 29-Model Price List <ChevronRight size={12} />
            </Link>
            <Link
              href="/asset-financing/"
              className="inline-flex items-center bg-[#141414] hover:bg-[#D62B2B] text-white px-3.5 py-2 min-h-[40px] rounded-lg text-[11px] font-black uppercase tracking-wider transition-colors"
            >
              100% Bank Financing
            </Link>
            <Link
              href="/truck-body-building/"
              className="inline-flex items-center border border-gray-300 hover:border-[#D62B2B] text-[#141414] px-3.5 py-2 min-h-[40px] rounded-lg text-[11px] font-black uppercase tracking-wider transition-colors"
            >
              Body Building
            </Link>
          </div>
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-gray-600">
            <span className="font-black uppercase tracking-wider text-gray-500">Delivery Hubs:</span>
            {["nairobi", "mombasa", "nakuru", "kisumu", "eldoret", "thika"].map((city) => (
              <Link
                key={city}
                href={`/locations/${city}/`}
                className="capitalize font-bold text-[#141414] hover:text-[#D62B2B] hover:underline"
              >
                {city}
              </Link>
            ))}
            <Link href="/locations/" className="font-black text-[#D62B2B] hover:underline">
              + All 47 Counties
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
