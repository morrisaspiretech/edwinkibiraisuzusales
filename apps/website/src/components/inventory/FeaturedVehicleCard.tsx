import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FaChevronRight, FaWhatsapp } from "react-icons/fa6";
import { VEHICLES_DATA } from "@/data/vehicles";
import CompareCheckbox from "./CompareCheckbox";
import FavouriteButton from "./FavouriteButton";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface Props {
  v: {
    id: string;
    img: string;
    title: string;
    category: string;
    spec: string;
  };
}

export default function FeaturedVehicleCard({ v }: Props) {
  const vehicleData = VEHICLES_DATA[v.id];
  const price = vehicleData?.price;
  const priceLabel = price?.unitPrice ?? price?.chassisPrice ?? null;
  const priceSuffix = price?.withBodyPrice && !price?.unitPrice ? ` - ${price.withBodyPrice} w/body` : "";

  const waMessage = `Hi Edwin, I am interested in the Isuzu ${v.title}${priceLabel ? ` (${priceLabel})` : ""}. Is it currently in stock, and what are the financing options?`;
  const waUrl = buildWhatsAppUrl({
    message: waMessage,
    pagePath: `/vehicles/${v.id}/`,
    productTitle: `Isuzu ${v.title}`,
    imagePath: v.img,
  });

  return (
    <div className="group bg-white rounded-xl border border-gray-100 hover:border-transparent hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden relative">
      <Link
        href={`/vehicles/${v.id}/`}
        aria-label={`View full details for Isuzu ${v.title}`}
        className="absolute inset-0 z-0"
      />

      <div className="relative aspect-[16/10] bg-gradient-to-b from-[#f8f8f8] to-white p-4 z-10 pointer-events-none">
        <Image
          src={v.img}
          alt={v.title}
          fill
          loading="lazy"
          className="object-contain p-2 transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-[9px] font-black text-[#D62B2B] uppercase tracking-widest shadow-sm">
          {v.category}
        </div>
        <div className={`absolute top-3 right-3 px-2 py-1 rounded text-[9px] font-black uppercase tracking-widest shadow-sm text-white ${vehicleData?.availability === 'Order Only' ? 'bg-amber-800' :
            vehicleData?.availability === 'Limited Stock' ? 'bg-orange-800' :
              'bg-green-800'
          }`}>
          {vehicleData?.availability || 'In Stock'}
        </div>
        <div className="absolute top-12 right-3 pointer-events-auto">
          <FavouriteButton vehicleId={v.id} />
        </div>
      </div>

      <div className="p-4 sm:p-5 flex flex-col flex-1 bg-white border-t border-gray-100 z-10 pointer-events-none">
        <h3 className="text-sm font-black text-[#1a1a1a] uppercase mb-1 group-hover:text-[#D62B2B] transition-colors line-clamp-1">{v.title}</h3>
        <p className="text-xs text-gray-600 mb-3 line-clamp-2 leading-relaxed">{v.spec}</p>

        <div className="mt-auto">
          <div className="flex items-center justify-between gap-2 pb-3 pointer-events-auto">
            {priceLabel ? (
              <div className="min-w-0">
                <span className="text-[#D62B2B] font-black text-sm tabular-nums block truncate">{priceLabel}</span>
                {priceSuffix && <span className="text-[10px] text-gray-600 font-semibold block truncate">{priceSuffix}</span>}
              </div>
            ) : (
              <span className="text-[11px] font-bold uppercase text-gray-600">Request Price</span>
            )}
            <CompareCheckbox vehicleId={v.id} />
          </div>

          <div className="pt-3 border-t border-gray-100 grid grid-cols-2 gap-2 pointer-events-auto">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Chat on WhatsApp about ${v.title}`}
              className="inline-flex items-center justify-center gap-1.5 bg-[#15803d] hover:bg-[#166534] text-white px-3 py-2.5 min-h-[44px] rounded-lg text-[10px] font-black uppercase tracking-wider transition-colors shadow-sm"
            >
              <FaWhatsapp size={14} />
              <span>WhatsApp</span>
            </a>
            <Link
              href={`/vehicles/${v.id}/`}
              className="inline-flex items-center justify-center gap-1.5 bg-[#1a1a1a] hover:bg-[#D62B2B] text-white px-3 py-2.5 min-h-[44px] rounded-lg text-[10px] font-black uppercase tracking-wider transition-colors shadow-sm"
              title={`View specs for Isuzu ${v.title}`}
              aria-label={`View specifications for Isuzu ${v.title}`}
            >
              <span>Specs</span>
              <FaChevronRight size={10} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
