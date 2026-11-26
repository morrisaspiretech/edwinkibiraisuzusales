"use client";

import React, { useState } from "react";
import { FaLocationDot, FaArrowUpRightFromSquare, FaMap } from "react-icons/fa6";

export default function GoogleMapFacade() {
  const [showInteractiveMap, setShowInteractiveMap] = useState(false);

  if (showInteractiveMap) {
    return (
      <div className="w-full rounded-lg overflow-hidden border border-white/10 shadow-2xl" style={{ height: "280px" }}>
        <iframe
          src="https://maps.google.com/maps?width=100%25&height=100%25&hl=en&q=Isuzu%20East%20Africa,%20Enterprise%20Road,%20Nairobi+(Edwin%20Kibira%20Isuzu%20Sales)&t=&z=15&ie=UTF8&iwloc=B&output=embed"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Edwin Kibira Isuzu Sales Location"
        />
      </div>
    );
  }

  return (
    <div
      className="w-full rounded-lg overflow-hidden border border-white/15 shadow-2xl bg-gradient-to-br from-[#1f242d] via-[#14171d] to-[#0d0f13] relative flex flex-col justify-between p-6"
      style={{ height: "280px" }}
    >
      {/* Subtle grid pattern simulating a map */}
      <div
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.15) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative z-10 flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-[#D62B2B] flex items-center justify-center text-white shadow-lg shadow-[#D62B2B]/30 flex-shrink-0">
            <FaLocationDot size={18} />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-[#FF6B6B]">
              Showroom Location
            </p>
            <h4 className="text-white font-black text-base uppercase leading-tight">
              Isuzu East Africa HQ
            </h4>
            <p className="text-gray-300 text-xs mt-0.5">
              Enterprise Road, Industrial Area, Nairobi
            </p>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex flex-wrap items-center gap-3 mt-auto">
        <button
          type="button"
          onClick={() => setShowInteractiveMap(true)}
          className="inline-flex items-center justify-center gap-2 bg-white text-[#1a1a1a] hover:bg-gray-100 px-4 py-3 min-h-[44px] rounded text-xs font-black uppercase tracking-wider transition-colors cursor-pointer"
        >
          <FaMap size={13} />
          Load Interactive Map
        </button>
        <a
          href="https://maps.google.com/?q=Isuzu+East+Africa,+Enterprise+Road,+Nairobi"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 border border-white/25 bg-white/10 text-white hover:bg-white/20 px-4 py-3 min-h-[44px] rounded text-xs font-black uppercase tracking-wider transition-colors"
        >
          Open Google Maps
          <FaArrowUpRightFromSquare size={11} />
        </a>
      </div>
    </div>
  );
}
