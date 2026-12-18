import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import FaqAccordion from "@/components/home/FaqAccordion";
import { KENYA_SEO_FAQS } from "@/data/seo-faqs";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { FaChevronRight, FaPhone, FaWhatsapp } from "react-icons/fa6";

export const metadata: Metadata = {
  title: "Isuzu Kenya FAQs | Prices, Bank Financing & Warranty | Edwin Kibirai",
  description:
    "Verified answers to top Kenyan Isuzu buyer questions: D-Max & FRR 90 prices, 100% bank asset finance documents, school & PSV bus pricing, 3-year warranty, and 47-county delivery.",
  alternates: {
    canonical: "https://www.edwinkibiraisuzusales.co.ke/faq/",
  },
};

export default function FAQPage() {
  return (
    <main className="min-h-screen bg-[#f8f9fa] flex flex-col">
      <Navbar />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: KENYA_SEO_FAQS.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.a,
              },
            })),
          }),
        }}
      />

      {/* Compact Sticky-Flush Header */}
      <section className="bg-[#141414] text-white py-10 sm:py-12 px-4 sm:px-6 border-b-4 border-[#D62B2B]">
        <div className="max-w-7xl mx-auto">
          <nav className="flex items-center gap-2 text-[10px] font-bold uppercase text-gray-300 tracking-widest mb-3">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <FaChevronRight size={9} />
            <span className="text-[#FF6B6B]">Buyer FAQs</span>
          </nav>

          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight mb-3">
            Frequently Asked <span className="text-[#FF6B6B]">Questions</span>
          </h1>
          <p className="text-gray-200 text-sm sm:text-base max-w-2xl leading-relaxed">
            Clear answers to what Kenyan drivers, businesses, and fleet operators search most — 2026 Isuzu prices, bank asset finance, NTSA bus builds, warranty, and nationwide delivery.
          </p>
        </div>
      </section>

      {/* Collapsible FAQ Accordion */}
      <section className="flex-1 py-10 sm:py-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto space-y-8">
          <FaqAccordion />

          <div className="bg-[#141414] text-white border border-white/10 rounded-xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div>
              <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight mb-1">
                Ready for an Official Proforma or Financing Check?
              </h2>
              <p className="text-gray-300 text-xs sm:text-sm max-w-xl">
                Speak directly with Edwin on Enterprise Road for tailored pricing, custom body fabrication quotes, and same-day bank proformas.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 flex-shrink-0">
              <a
                href="tel:0768351483"
                className="inline-flex items-center justify-center gap-2 bg-[#D62B2B] hover:bg-[#b82222] text-white px-5 py-3 min-h-[44px] rounded-lg text-xs font-black uppercase tracking-wider transition-colors"
              >
                <FaPhone size={12} /> 0768 351 483
              </a>
              <a
                href={buildWhatsAppUrl({
                  message: "Hi Edwin, I was reviewing the Kenya Isuzu FAQs and need a formal quote.",
                  pagePath: "/faq/",
                })}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#15803d] hover:bg-[#166534] text-white px-5 py-3 min-h-[44px] rounded-lg text-xs font-black uppercase tracking-wider transition-colors"
              >
                <FaWhatsapp size={15} /> WhatsApp Desk
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
