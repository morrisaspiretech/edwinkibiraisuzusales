"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { VEHICLES_DATA } from "@/data/vehicles";
import { ChevronLeft, ChevronRight } from "lucide-react";

const LINEUP_IDS = [
  "tfr87-4x2",
  "tfs87-double-manual",
  "tfs40-double-auto",
  "mu-x-3000cc",
  "n-series-nlr",
  "n-series-nqr81",
  "f-series-frr90n",
  "f-series-fvz34t",
  "bus-nqr-33",
  "bus-frr90n-51",
  "movers",
];

export default function MovingCatalog() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const vehicles = LINEUP_IDS.map((id) => VEHICLES_DATA[id]).filter(Boolean);

  const slide = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const step = Math.max(260, el.clientWidth * 0.72);
    el.scrollBy({ left: dir === "left" ? -step : step, behavior: "smooth" });
  };

  return (
    <section className="section-lazy py-10 bg-[#141414] border-y-4 border-[#D62B2B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Compact Header with Left/Right Scroll Arrows */}
        <div className="flex items-center justify-between gap-4 mb-5">
          <div>
            <span className="text-[#FF6B6B] font-black text-[10px] uppercase tracking-widest block mb-1">
              Showroom Lineup
            </span>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white uppercase tracking-tight">
              Explore Our <span className="text-[#FF6B6B]">Full Lineup</span>
            </h2>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              type="button"
              onClick={() => slide("left")}
              aria-label="Scroll lineup left"
              className="w-10 h-10 rounded-lg border border-white/25 bg-white/5 hover:bg-[#D62B2B] hover:border-[#D62B2B] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => slide("right")}
              aria-label="Scroll lineup right"
              className="w-10 h-10 rounded-lg border border-white/25 bg-white/5 hover:bg-[#D62B2B] hover:border-[#D62B2B] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* User-scrollable horizontal strip (touch swipe + mouse + arrow buttons) */}
        <div
          ref={scrollRef}
          className="flex gap-3.5 overflow-x-auto scrollbar-none snap-x snap-mandatory pb-2"
        >
          {vehicles.map((vehicle) => {
            const price = vehicle.price?.unitPrice || vehicle.price?.chassisPrice || null;
            return (
              <Link
                key={vehicle.id}
                href={`/vehicles/${vehicle.id}/`}
                aria-label={`View specs for Isuzu ${vehicle.title}`}
                className="group w-[220px] sm:w-[240px] flex-shrink-0 snap-start bg-white rounded-xl overflow-hidden border border-white/10 hover:border-[#D62B2B] transition-all flex flex-col"
              >
                <div className="relative aspect-[16/10] w-full bg-[#f5f5f5] p-3">
                  <Image
                    src={vehicle.heroImage}
                    alt={vehicle.title}
                    fill
                    loading="lazy"
                    className="object-contain p-2 group-hover:scale-105 transition-transform duration-300"
                    sizes="240px"
                  />
                  <span className="absolute top-2.5 left-2.5 bg-[#D62B2B] text-white text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded">
                    {vehicle.category}
                  </span>
                </div>

                <div className="p-3.5 flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="text-xs sm:text-sm font-black text-[#141414] uppercase leading-snug line-clamp-1 group-hover:text-[#D62B2B] transition-colors">
                      {vehicle.title}
                    </h3>
                    <p className="text-[11px] text-gray-600 mt-1 line-clamp-1">
                      {vehicle.quickSpecs.engine}
                    </p>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-gray-100 flex items-center justify-between gap-2">
                    <span className="text-xs font-black text-[#D62B2B] tabular-nums truncate">
                      {price || vehicle.quickSpecs.power}
                    </span>
                    <span className="text-[10px] font-black uppercase tracking-wider text-[#141414] group-hover:text-[#D62B2B] inline-flex items-center flex-shrink-0">
                      Specs <ChevronRight size={12} />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
