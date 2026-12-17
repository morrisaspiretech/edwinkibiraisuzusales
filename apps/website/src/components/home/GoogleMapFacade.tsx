"use client";

import React, { useState, useEffect, useRef } from "react";
import { MapPin, ExternalLink } from "lucide-react";

export default function GoogleMapFacade() {
  const [showInteractiveMap, setShowInteractiveMap] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Auto-load the real interactive Google Map once user scrolls near it
  // (keeps initial PageSpeed FCP/LCP fast while ensuring the map works automatically)
  useEffect(() => {
    const el = containerRef.current;
    if (!el || showInteractiveMap) return;

    const loadOnScrollOrView = () => {
      if (window.scrollY > 300) {
        setShowInteractiveMap(true);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShowInteractiveMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: "500px 0px" }
    );

    observer.observe(el);
    window.addEventListener("scroll", loadOnScrollOrView, { passive: true, once: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", loadOnScrollOrView);
    };
  }, [showInteractiveMap]);

  return (
    <div
      ref={containerRef}
      className="w-full rounded-xl overflow-hidden border border-white/15 bg-[#18181b] shadow-2xl relative"
      style={{ height: "320px" }}
    >
      {showInteractiveMap ? (
        <iframe
          src="https://maps.google.com/maps?width=100%25&height=100%25&hl=en&q=Isuzu%20East%20Africa,%20Enterprise%20Road,%20Nairobi+(Edwin%20Kibirai%20Isuzu%20Sales)&t=&z=15&ie=UTF8&iwloc=B&output=embed"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Edwin Kibirai Isuzu Sales — Enterprise Road, Nairobi"
        />
      ) : (
        <div className="h-full w-full flex flex-col justify-between p-6">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#D62B2B] flex items-center justify-center text-white flex-shrink-0">
              <MapPin size={18} strokeWidth={2.2} />
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-300">
                Enterprise Road Showroom
              </p>
              <h3 className="text-white font-black text-base uppercase leading-tight mt-0.5">
                Isuzu East Africa HQ / CFG Ltd
              </h3>
              <p className="text-gray-300 text-xs mt-1">
                Road A, off Enterprise Road, Industrial Area, Nairobi
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setShowInteractiveMap(true)}
              className="inline-flex items-center justify-center gap-2 bg-white text-[#141414] hover:bg-gray-100 px-4 py-2.5 min-h-[44px] rounded-lg text-xs font-black uppercase tracking-wider transition-colors cursor-pointer"
            >
              Show Live Map
            </button>
            <a
              href="https://maps.google.com/?q=Isuzu+East+Africa,+Enterprise+Road,+Nairobi"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-white/25 bg-white/10 text-white hover:bg-white/20 px-4 py-2.5 min-h-[44px] rounded-lg text-xs font-black uppercase tracking-wider transition-colors"
            >
              Directions in Google Maps
              <ExternalLink size={12} strokeWidth={2.2} />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
