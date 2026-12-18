"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { KENYA_SEO_FAQS, SeoFaqItem } from "@/data/seo-faqs";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { FaWhatsapp } from "react-icons/fa6";
import Link from "next/link";

const CATEGORIES: Array<"All" | SeoFaqItem["category"]> = [
  "All",
  "Pricing",
  "Financing",
  "Trucks & Buses",
  "Pickups & SUVs",
  "Delivery & Warranty",
];

export default function FaqAccordion({ compact = false }: { compact?: boolean }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [activeCat, setActiveCat] = useState<"All" | SeoFaqItem["category"]>("All");

  const filteredFaqs =
    activeCat === "All"
      ? compact
        ? KENYA_SEO_FAQS.slice(0, 8)
        : KENYA_SEO_FAQS
      : KENYA_SEO_FAQS.filter((f) => f.category === activeCat);

  const handleToggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <div>
      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-2 mb-5">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => {
              setActiveCat(cat);
              setOpenIndex(null);
            }}
            className={`flex-shrink-0 px-3.5 py-2 min-h-[38px] rounded-lg text-[11px] font-black uppercase tracking-wider transition-colors cursor-pointer ${
              activeCat === cat
                ? "bg-[#D62B2B] text-white"
                : "bg-white border border-gray-200 text-gray-700 hover:border-[#D62B2B]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Collapsible Accordion Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 items-start">
        {filteredFaqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={faq.q}
              className={`bg-white border rounded-xl transition-colors ${
                isOpen ? "border-[#D62B2B] shadow-sm" : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => handleToggle(idx)}
                className="w-full flex items-center justify-between gap-3 px-4 py-3.5 min-h-[52px] text-left cursor-pointer"
              >
                <div className="min-w-0">
                  <span className="block text-[10px] font-black uppercase tracking-widest text-[#D62B2B] mb-0.5">
                    {faq.category}
                  </span>
                  <span className="block font-bold text-[#141414] text-xs sm:text-sm leading-snug">
                    {faq.q}
                  </span>
                </div>
                <span
                  className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                    isOpen ? "bg-[#D62B2B] text-white" : "bg-gray-100 text-gray-600"
                  }`}
                >
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                  />
                </span>
              </button>

              {isOpen && (
                <div className="px-4 pb-4 pt-1 text-gray-700 text-xs sm:text-sm leading-relaxed border-t border-gray-100">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Compact Footer Actions */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 bg-white border border-gray-200 rounded-xl px-4 py-3.5">
        <p className="text-xs font-semibold text-gray-700">
          Need specific proforma pricing, body drawings, or bank terms?
        </p>
        <div className="flex flex-wrap gap-2.5">
          {compact && (
            <Link
              href="/faq/"
              className="inline-flex items-center justify-center px-4 py-2 min-h-[40px] border border-gray-300 hover:border-[#141414] text-[#141414] rounded-lg text-[11px] font-black uppercase tracking-wider transition-colors"
            >
              All 12 Buyer FAQs
            </Link>
          )}
          <a
            href={buildWhatsAppUrl({
              message: "Hi Edwin, I have a question regarding Isuzu vehicle pricing, specs, or asset financing in Kenya.",
              pagePath: compact ? "/" : "/faq/",
            })}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[40px] bg-[#15803d] hover:bg-[#166534] text-white rounded-lg text-[11px] font-black uppercase tracking-wider transition-colors"
          >
            <FaWhatsapp size={14} /> Ask Edwin on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
