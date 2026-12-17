"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { FaArrowRight, FaMapLocationDot, FaPhone, FaEnvelope, FaCircleCheck, FaWhatsapp, FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa6";

import { usePathname } from "next/navigation";
import { buildWhatsAppUrl, resolveProductFromPath } from "@/lib/whatsapp";

export default function Footer() {
  const pathname = usePathname();
  const resolvedWa = resolveProductFromPath(pathname);
  const footerWaUrl = buildWhatsAppUrl({
    message: "Hi Edwin, I am reaching out from your website footer and would like details on available Isuzu models.",
    pagePath: resolvedWa.normalizedPath,
    productTitle: resolvedWa.productTitle,
    imagePath: resolvedWa.imagePath,
  });
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    setError("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "footer" }),
      });

      if (!res.ok) {
        throw new Error("Failed to subscribe");
      }

      setIsSubscribed(true);
      setTimeout(() => {
        setEmail("");
        setIsSubscribed(false);
      }, 5000);
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <footer className="bg-[#141414] text-white pt-10 md:pt-12 pb-0 border-t-4 border-[#D62B2B]">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6 pb-8">

          {/* Brand Info with Logo (3 cols) */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-[#D62B2B] flex-shrink-0">
                <Image
                  src="/logo.jpg"
                  alt="Edwin Kibira Isuzu Sales"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-[#FF6B6B] font-black text-[10px] tracking-[0.2em] uppercase">Edwin Kibira</span>
                <span className="text-white font-black text-base tracking-[0.1em] uppercase leading-tight">
                  ISUZU <span className="text-[#FF6B6B]">SALES</span>
                </span>
              </div>
            </Link>
            <p className="text-gray-300 leading-relaxed text-xs">
              Authorized Isuzu sales partner on Enterprise Road, Nairobi — supplying brand-new D-Max pickups, mu-X SUVs, trucks, and buses across all 47 counties.
            </p>
            <div className="flex gap-2.5">
              <a href="https://www.facebook.com/share/1H61ocz1S5/" target="_blank" rel="noreferrer" aria-label="Facebook" className="w-11 h-11 rounded border border-white/20 flex items-center justify-center hover:bg-[#1877F2] hover:border-[#1877F2] transition-all text-white">
                <FaFacebookF size={15} />
              </a>
              <a href="https://www.instagram.com/edwinkibiraisuzu?igsh=Y21sYWwwNXF6aXB5" target="_blank" rel="noreferrer" aria-label="Instagram" className="w-11 h-11 rounded border border-white/20 flex items-center justify-center hover:bg-[#E4405F] hover:border-[#E4405F] transition-all text-white">
                <FaInstagram size={15} />
              </a>
              <a href="https://www.tiktok.com/@edwinkibiraisuzusales?_r=1&_t=ZS-98qpjrR3C8y" target="_blank" rel="noreferrer" aria-label="TikTok" className="w-11 h-11 rounded border border-white/20 flex items-center justify-center hover:bg-black hover:border-white/50 transition-all text-white">
                <FaTiktok size={15} />
              </a>
              <a
                href={footerWaUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="w-11 h-11 rounded border border-white/20 flex items-center justify-center hover:bg-[#15803d] hover:border-[#15803d] transition-all text-white"
              >
                <FaWhatsapp size={15} />
              </a>
            </div>
          </div>

          {/* Vehicles & Prices (2 cols) */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <p className="text-xs font-black uppercase tracking-widest text-[#FF6B6B]">Vehicles</p>
            <div className="flex flex-col">
              {[
                { label: "2026 Price List", href: "/isuzu-prices-kenya/" },
                { label: "All Showroom Models", href: "/vehicles/" },
                { label: "Isuzu D-MAX", href: "/vehicles/d-max/" },
                { label: "Isuzu mu-X SUV", href: "/vehicles/mu-x/" },
                { label: "Commercial Trucks", href: "/trucks/" },
                { label: "Passenger Buses", href: "/buses/" },
                { label: "Book a Test Drive", href: "/book-test-drive/" },
              ].map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-gray-200 hover:text-[#FF6B6B] transition-colors text-xs font-medium flex items-center min-h-[36px] py-1"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Solutions & Guides (2 cols) */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <p className="text-xs font-black uppercase tracking-widest text-[#FF6B6B]">Solutions</p>
            <div className="flex flex-col">
              {[
                { label: "100% Asset Financing", href: "/asset-financing/" },
                { label: "Fleet & Corporate", href: "/fleet-sales/" },
                { label: "Truck Body Building", href: "/truck-body-building/" },
                { label: "Loan Calculator", href: "/loan-calculator/" },
                { label: "Kenya Delivery Hubs", href: "/locations/" },
                { label: "Ultimate Isuzu Guide", href: "/ultimate-isuzu-guide/" },
                { label: "Blog & Price Reports", href: "/blog/" },
              ].map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-gray-200 hover:text-[#FF6B6B] transition-colors text-xs font-medium flex items-center min-h-[36px] py-1"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Info (2 cols) */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <p className="text-xs font-black uppercase tracking-widest text-[#FF6B6B]">Contact</p>
            <div className="flex flex-col gap-1 text-xs">
              <div className="flex gap-2.5 items-start py-1.5">
                <FaMapLocationDot className="text-[#FF6B6B] flex-shrink-0 mt-0.5" size={14} />
                <p className="text-gray-200 font-medium leading-snug">
                  Enterprise Road,<br />
                  Industrial Area, Nairobi
                </p>
              </div>
              <a href="tel:+254768351483" className="flex gap-2.5 items-center min-h-[38px] text-gray-200 hover:text-[#FF6B6B] transition-colors font-medium">
                <FaPhone className="text-[#FF6B6B] flex-shrink-0" size={14} />
                <span>0768 351 483</span>
              </a>
              <a
                href={footerWaUrl}
                target="_blank"
                rel="noreferrer"
                className="flex gap-2.5 items-center min-h-[38px] text-gray-200 hover:text-[#FF6B6B] transition-colors font-medium"
              >
                <FaWhatsapp className="text-[#FF6B6B] flex-shrink-0" size={14} />
                <span>WhatsApp Desk</span>
              </a>
              <a href="mailto:edwin@cfg.co.ke" className="flex gap-2.5 items-center min-h-[38px] text-gray-200 hover:text-[#FF6B6B] transition-colors font-medium">
                <FaEnvelope className="text-[#FF6B6B] flex-shrink-0" size={14} />
                <span className="truncate">edwin@cfg.co.ke</span>
              </a>
            </div>
          </div>

          {/* Newsletter (3 cols) */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <p className="text-xs font-black uppercase tracking-widest text-[#FF6B6B]">Stay Updated</p>
            <p className="text-gray-300 text-xs leading-relaxed">
              Get new Isuzu price updates, stock arrivals, and bank asset finance offers.
            </p>

            {isSubscribed ? (
              <div className="bg-green-500/10 border border-green-500/20 p-3 flex items-center gap-2 text-green-400">
                <FaCircleCheck size={16} />
                <p className="font-bold text-xs">Subscribed successfully!</p>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
                <input
                  type="email"
                  id="footer-email-input"
                  aria-label="Your email address for newsletter updates"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  required
                  disabled={isLoading}
                  className="bg-white/5 border border-white/15 text-white placeholder:text-gray-400 px-3.5 py-2.5 focus:outline-none focus:border-[#D62B2B] transition-all w-full text-xs disabled:opacity-50"
                />
                {error && <p className="text-red-400 text-[10px] font-bold">{error}</p>}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="bg-[#D62B2B] hover:bg-[#b82222] text-white font-black uppercase tracking-widest text-[11px] px-4 py-2.5 transition-all w-full disabled:opacity-70 flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Subscribing...
                    </>
                  ) : (
                    "Subscribe"
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-white/10 py-4 flex flex-col sm:flex-row justify-between items-center gap-3 text-[11px] text-gray-300 font-medium">
          <p>&copy; {new Date().getFullYear()} Edwin Kibira Isuzu Sales · Authorized Isuzu Dealer — Kenya.</p>
          <div className="flex flex-wrap gap-5">
            <Link href="/faq/" className="hover:text-[#FF6B6B] transition-colors py-1.5 inline-flex items-center">FAQ</Link>
            <Link href="/privacy/" className="hover:text-[#FF6B6B] transition-colors py-1.5 inline-flex items-center">Privacy Policy</Link>
            <Link href="/terms/" className="hover:text-[#FF6B6B] transition-colors py-1.5 inline-flex items-center">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
