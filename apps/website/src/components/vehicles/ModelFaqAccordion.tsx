"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FaqItem {
  q: string;
  a: string;
}

export default function ModelFaqAccordion({
  title,
  faqs,
}: {
  title: string;
  faqs: FaqItem[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-200 bg-[#f8f9fa] flex items-center justify-between gap-4">
        <h3 className="text-sm sm:text-base font-black uppercase text-[#141414] tracking-tight">
          {title} — Quick Answers
        </h3>
        <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">
          Tap to expand
        </span>
      </div>

      <div className="divide-y divide-gray-200">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={faq.q}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex((prev) => (prev === idx ? null : idx))}
                className="w-full flex items-center justify-between gap-4 px-5 py-3.5 min-h-[48px] text-left hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <span className="font-bold text-xs sm:text-sm text-[#141414] leading-snug">
                  {faq.q}
                </span>
                <ChevronDown
                  size={16}
                  className={`flex-shrink-0 text-[#D62B2B] transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-5 pb-4 pt-0.5 text-xs sm:text-sm text-gray-700 leading-relaxed bg-gray-50/60">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
