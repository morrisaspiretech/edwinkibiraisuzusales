"use client";

import { useState } from "react";
import Image from "next/image";
import { Play, X } from "lucide-react";

interface TikTokVideo {
  id: string;
  embedId: string;
  tag: string;
  title: string;
  thumbnailUrl: string;
}

const VIDEOS: TikTokVideo[] = [
  {
    id: "1",
    embedId: "7675848927463165202",
    tag: "New Arrival",
    title: "Brand New Isuzu Delivery",
    thumbnailUrl: "/tiktok/1.webp",
  },
  {
    id: "2",
    embedId: "7675446772679920917",
    tag: "Showroom",
    title: "Enterprise Rd Showroom",
    thumbnailUrl: "/tiktok/2.webp",
  },
  {
    id: "3",
    embedId: "7673221439557831957",
    tag: "D-Max 4x4",
    title: "Built for Kenya's Roads",
    thumbnailUrl: "/tiktok/3.webp",
  },
  {
    id: "4",
    embedId: "7672472169426734357",
    tag: "Handover",
    title: "Happy Customer Handover",
    thumbnailUrl: "/tiktok/4.webp",
  },
  {
    id: "5",
    embedId: "7670236623962918164",
    tag: "mu-X SUV",
    title: "7-Seater Luxury SUV",
    thumbnailUrl: "/tiktok/5.webp",
  },
];

export default function TikTokGallery() {
  const [activeVideo, setActiveVideo] = useState<TikTokVideo | null>(null);

  return (
    <>
      {/* Single-line strip: 5-column horizontal row on tablet/desktop, crisp 1-line horizontal scroll on mobile */}
      <div className="flex lg:grid lg:grid-cols-5 gap-3 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 snap-x snap-mandatory">
        {VIDEOS.map((video) => (
          <button
            key={video.id}
            type="button"
            onClick={() => setActiveVideo(video)}
            aria-label={`Play TikTok video: ${video.title}`}
            className="group relative flex-shrink-0 w-[160px] sm:w-[190px] lg:w-auto h-[180px] sm:h-[200px] bg-[#141414] overflow-hidden border border-white/15 hover:border-[#D62B2B] rounded-lg text-left cursor-pointer snap-start transition-colors focus:outline-none focus:ring-2 focus:ring-[#D62B2B]"
          >
            <Image
              src={video.thumbnailUrl}
              alt={video.title}
              fill
              loading="lazy"
              className="object-cover object-center opacity-80 group-hover:scale-105 transition-transform duration-300"
              sizes="(max-width: 1024px) 190px, 20vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/35 to-black/20 z-10" />

            <div className="absolute top-2.5 right-2.5 z-20 w-7 h-7 rounded-full bg-[#D62B2B] flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
              <Play size={12} className="text-white fill-white ml-0.5" />
            </div>

            <div className="absolute bottom-2.5 left-2.5 right-2.5 z-20">
              <span className="inline-block text-[9px] font-black uppercase tracking-widest text-[#FF6B6B] leading-none mb-1">
                {video.tag}
              </span>
              <p className="text-white font-bold text-xs leading-tight line-clamp-1">
                {video.title}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightweight on-demand TikTok Modal Player */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-[120] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative w-full max-w-sm bg-[#141414] border border-white/20 rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
              <div className="min-w-0 pr-3">
                <span className="text-[10px] font-black uppercase tracking-widest text-[#FF6B6B] block">
                  {activeVideo.tag}
                </span>
                <p className="text-xs font-bold text-white truncate">{activeVideo.title}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#D62B2B] text-white flex items-center justify-center transition-colors flex-shrink-0"
              >
                <X size={16} />
              </button>
            </div>
            <div className="relative w-full h-[540px] bg-black">
              <iframe
                src={`https://www.tiktok.com/embed/v2/${activeVideo.embedId}`}
                className="w-full h-full border-none"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                title={activeVideo.title}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
