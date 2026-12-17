"use client";

import React, { useState, useEffect, useRef } from "react";
import { MapPin, ExternalLink } from "lucide-react";

import { GBP_MAP_DIRECTIONS_URL, GBP_MAP_EMBED_URL } from "@/lib/location";

export default function GoogleMapFacade() {
  const [showInteractiveMap, setShowInteractiveMap] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Load interactive Google Map after user scrolls/interacts (or after 3s idle when visible)
  // so initial Lighthouse/PageSpeed LCP, FCP, and TBT stay zero-compromise.
  useEffect(() => {
    const el = containerRef.current;
    if (!el || showInteractiveMap) return;

    let idleTimer: ReturnType<typeof setTimeout> | null = null;
    let isInView = false;

    const triggerLoad = () => {
      setShowInteractiveMap(true);
    };

    const handleInteraction = () => {
      if (isInView || window.scrollY > 250) {
        triggerLoad();
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isInView = entries.some((e) => e.isIntersecting);
        if (isInView) {
          if (window.scrollY > 150) {
            triggerLoad();
            observer.disconnect();
          } else {
            idleTimer = setTimeout(() => {
              triggerLoad();
              observer.disconnect();
            }, 3000);
          }
        }
      },
      { rootMargin: "150px 0px" }
    );

    observer.observe(el);
    window.addEventListener("scroll", handleInteraction, { passive: true });
    window.addEventListener("pointerdown", handleInteraction, { passive: true, once: true });

    return () => {
      observer.disconnect();
      if (idleTimer) clearTimeout(idleTimer);
      window.removeEventListener("scroll", handleInteraction);
      window.removeEventListener("pointerdown", handleInteraction);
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
          src={GBP_MAP_EMBED_URL}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Edwin Kibira Isuzu Sales — Google Business Profile Location"
        />
      ) : (
        <div className="h-full w-full flex flex-col justify-between p-6">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#D62B2B] flex items-center justify-center text-white flex-shrink-0">
              <MapPin size={18} strokeWidth={2.2} />
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-300">
                Google Business Profile Location
              </p>
              <h3 className="text-white font-black text-base uppercase leading-tight mt-0.5">
                Edwin Kibira Isuzu Sales
              </h3>
              <p className="text-gray-300 text-xs mt-1">
                Enterprise Road, Industrial Area, Nairobi, Kenya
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
              href={GBP_MAP_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-white/25 bg-white/10 text-white hover:bg-white/20 px-4 py-2.5 min-h-[44px] rounded-lg text-xs font-black uppercase tracking-wider transition-colors"
            >
              Open Business Profile Map
              <ExternalLink size={12} strokeWidth={2.2} />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
