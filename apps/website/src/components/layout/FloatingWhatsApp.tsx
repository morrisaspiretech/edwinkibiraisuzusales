"use client";

import React from "react";
import { FaWhatsapp } from "react-icons/fa6";
import { usePathname } from "next/navigation";
import { buildWhatsAppUrl, resolveProductFromPath } from "@/lib/whatsapp";

export default function FloatingWhatsApp() {
  const pathname = usePathname();

  const getWhatsAppHref = () => {
    const resolved = resolveProductFromPath(pathname);
    let message = "Hi Edwin, I'm interested in buying an Isuzu vehicle and would like to get more details.";

    if (resolved.normalizedPath === "/about/") {
      message = "Hi Edwin, I was reading about your dealership on the About page and I'm interested in purchasing an Isuzu.";
    } else if (resolved.normalizedPath === "/vehicles/") {
      message = "Hi Edwin, I'm looking at your Isuzu Vehicle Range online and I'd like to discuss pricing and options.";
    } else if (resolved.productTitle) {
      message = `Hi Edwin, I am interested in the ${resolved.productTitle} I saw on your website. Is it currently available for viewing/test drive?`;
    } else if (resolved.normalizedPath === "/get-quote/") {
      message = "Hi Edwin, I'm on the Get a Quote page and would like to request a custom quote for a vehicle.";
    } else if (resolved.normalizedPath === "/contact/") {
      message = "Hi Edwin, I'm reaching out from your contact page. I'd love to chat about your Isuzu vehicles.";
    }

    return buildWhatsAppUrl({
      message,
      pagePath: resolved.normalizedPath,
      productTitle: resolved.productTitle,
      imagePath: resolved.imagePath,
    });
  };

  return (
    <a
      href={getWhatsAppHref()}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-40 flex items-center justify-center w-12 h-12 bg-[#15803d] text-white rounded-full shadow-lg hover:scale-110 transition-transform duration-300 group"
      aria-label="Chat on WhatsApp"
    >
      {/* Ping animation ring */}
      <span className="absolute inline-flex h-full w-full rounded-full bg-[#15803d] opacity-30 animate-ping" />
      
      {/* Icon */}
      <FaWhatsapp size={28} className="relative z-10" />
      
      {/* Tooltip on hover */}
      <span className="absolute right-full mr-4 bg-white text-[#1a1a1a] text-xs font-bold px-3 py-2 rounded-md shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap border border-gray-100">
        Chat with us
      </span>
    </a>
  );
}
