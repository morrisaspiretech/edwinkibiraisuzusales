"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronLeft, FaChevronRight, FaPhone, FaArrowRight, FaWhatsapp } from "react-icons/fa6";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { VEHICLES_DATA } from "@/data/vehicles";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

// We select 3 active flagship vehicles from our data to feature in the hero section
const featuredIds = ["tfs87-double-manual", "mu-x-3000cc", "f-series-frr90n"];

// Simple, lightweight text fade for fast mobile performance
const textContainerVariant = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.3 }
  }
};

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const pathname = usePathname();

  // Build dynamic slides from real vehicle data
  const slides = featuredIds.map((id) => {
    const vehicle = VEHICLES_DATA[id as keyof typeof VEHICLES_DATA];

    const firstSentence = vehicle.description.split(/\.\s+/)[0].replace(/\.$/, "");
    return {
      id: vehicle.id,
      eyebrow: `${vehicle.category} · Brand New`,
      title: "ISUZU",
      highlight: vehicle.title,
      subtitle: `${firstSentence}.`,
      body: vehicle.description,
      image: id === "tfs87-double-manual" ? "/vehicles/grouped/batch3/hero-desktop.webp" : vehicle.heroImage,
      cta: `Explore ${vehicle.category}`,
      ctaSecondary: "Get a Quote",
      link: `/vehicles/${vehicle.id}/`,
      linkSecondary: "/get-quote/",
      badge: "AVAILABLE NOW",
      specs: [
        { label: "Engine", value: vehicle.quickSpecs.engine },
        { label: "Power", value: vehicle.quickSpecs.power },
        { label: "Transmission", value: vehicle.quickSpecs.transmission },
      ]
    };
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  const current = slides[currentSlide];

  const getWhatsAppHref = () => {
    return buildWhatsAppUrl({
      message: `Hi Edwin, I was viewing the featured Isuzu ${current.highlight} on your website (${pathname || "/"}) and would like a formal quotation and availability details.`,
      pagePath: current.link,
      productTitle: `Isuzu ${current.highlight}`,
      imagePath: current.image,
    });
  };

  return (
    <section className="relative w-full min-h-[calc(100svh-64px)] lg:min-h-[calc(100svh-104px)] bg-transparent hero-section z-10 flex flex-col justify-between">

      {/* ── Background: Smooth Crossfade ── */}
      {/* Slide 0: SSR static image below renders directly with zero JS */}
      {/* Slides 1+: animates in smoothly over the SSR image */}
      <AnimatePresence mode="popLayout">
        {currentSlide > 0 && (
          <motion.div
            key={`bg-${currentSlide}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-x-0 top-[64px] lg:top-[104px] bottom-0 z-0 origin-center pointer-events-none bg-[#141414]"
          >
            <picture className="absolute inset-0 w-full h-full">
              <source media="(max-width: 640px)" srcSet={current.image} />
              <img
                src={current.image}
                alt={current.title + " " + current.highlight}
                loading="eager"
                decoding="async"
                className="object-cover object-[center_58%] w-full h-full"
              />
            </picture>
            {/* Consistent dark scrim on slides 1 & 2 so white text always reads cleanly over white vehicles */}
            <div className="absolute inset-0 bg-black/55 pointer-events-none" />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(105deg, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.58) 50%, rgba(0,0,0,0.22) 100%)",
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Progress bar (GPU-accelerated scaleX, zero forced reflows) ── */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-white/10 z-30">
        <motion.div
          key={`bar-${currentSlide}`}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 8, ease: "linear" }}
          style={{ transformOrigin: "left" }}
          className="h-full w-full bg-[#D62B2B]"
        />
      </div>

      {/* ── Content Container ── */}
      <div className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-5 sm:px-8 flex items-center justify-between gap-6 py-6 sm:py-8">

        {/* Left Side: Text Content */}
        <div className="max-w-2xl xl:max-w-3xl w-full pr-12 sm:pr-14">
          {/* Eyebrow badge */}
          <div className="flex flex-wrap items-center gap-3 mb-2.5 sm:mb-3">
            <span className="bg-[#D62B2B] text-white text-[10px] sm:text-xs font-black px-3.5 py-1.5 uppercase tracking-widest shadow-lg">
              {current.badge}
            </span>
            <span className="text-white/90 text-[10px] sm:text-xs font-bold uppercase tracking-widest">
              {current.eyebrow}
            </span>
          </div>

          {/* Main Title & Subtitle */}
          <div key={`text-${currentSlide}`} className="transition-opacity duration-300">
            {/* Single SEO-correct H1 — Google reads this as the page headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-[54px] font-black uppercase leading-[1.08] tracking-tight mb-2.5 sm:mb-3 drop-shadow-md">
              <span className="text-[11px] sm:text-xs font-black text-[#FF4D4D] tracking-[0.2em] uppercase block mb-1.5">
                Best Isuzu Dealer in Kenya · Enterprise Road Nairobi Showroom
              </span>
              <span className="text-white block">{current.title}</span>
              <span className="text-[#FF6B6B] block">{current.highlight}</span>
            </h1>

            <p className="text-white font-bold mb-1.5 sm:mb-2 text-base sm:text-lg xl:text-xl drop-shadow-md line-clamp-2">
              {current.subtitle}
            </p>

            <p className="text-gray-200 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-5 max-w-xl font-medium line-clamp-2">
              {current.body}
            </p>
          </div>

          {/* ── CTA Buttons ── */}
          <div className="flex flex-wrap gap-3 sm:gap-4">
            <Link
              href={current.link}
              className="inline-flex items-center gap-2 bg-[#D62B2B] text-white font-black uppercase text-xs sm:text-sm tracking-widest px-6 sm:px-8 py-3 sm:py-3.5 hover:bg-[#b82222] transition-all duration-300 shadow-lg group whitespace-nowrap"
            >
              {current.cta}
              <FaArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href={current.linkSecondary}
              className="inline-flex items-center gap-2 border border-white/40 bg-white/5 backdrop-blur-sm text-white font-black uppercase text-xs sm:text-sm tracking-widest px-6 sm:px-8 py-3 sm:py-3.5 hover:bg-white hover:text-[#1A1A1A] transition-all duration-300 whitespace-nowrap"
            >
              {current.ctaSecondary}
            </Link>
          </div>
        </div>

        {/* Right Side: Glassmorphism Spec Cards (Desktop Only) */}
        <div className="hidden lg:flex flex-col gap-3 xl:gap-4 mr-14 xl:mr-16 flex-shrink-0 perspective-1000">
          <AnimatePresence mode="wait">
            <motion.div
              key={`specs-${currentSlide}`}
              initial={{ opacity: 0, x: 30, rotateY: -10 }}
              animate={{ opacity: 1, x: 0, rotateY: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5, type: "spring", bounce: 0.3 }}
              className="flex flex-col gap-3 xl:gap-4"
            >
              {current.specs.map((spec, i) => (
                <div key={i} className="bg-black/65 backdrop-blur-md border border-white/20 p-4 xl:p-5 rounded-lg shadow-2xl w-56 xl:w-64 transform transition-transform hover:scale-105">
                  <p className="text-[#FF6B6B] text-[10px] font-black uppercase tracking-widest mb-1">{spec.label}</p>
                  <p className="text-white text-base xl:text-lg font-bold">{spec.value}</p>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* ── Slide Controls ── */}
      <div className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center gap-3">
        <button
          onClick={prevSlide}
          aria-label="Previous slide"
          className="w-12 h-12 border border-white/20 rounded-full text-white hover:bg-[#D62B2B] hover:border-[#D62B2B] transition-all flex items-center justify-center backdrop-blur-md hover:scale-110"
        >
          <FaChevronLeft size={16} />
        </button>
        <span className="text-white/90 font-black text-xs tabular-nums drop-shadow-md">
          {String(currentSlide + 1).padStart(2, "0")}<span className="text-white/70">/{String(slides.length).padStart(2, "0")}</span>
        </span>
        <button
          onClick={nextSlide}
          aria-label="Next slide"
          className="w-12 h-12 border border-white/20 rounded-full text-white hover:bg-[#D62B2B] hover:border-[#D62B2B] transition-all flex items-center justify-center backdrop-blur-md hover:scale-110"
        >
          <FaChevronRight size={16} />
        </button>
      </div>

      {/* ── Bottom Bar: Dot Indicators + Quick Contact Strip (in normal flex flow so CTA buttons are never covered) ── */}
      <div className="relative z-30 mt-auto">
        {/* Dot indicators */}
        <div className="flex items-center justify-center gap-1 sm:gap-2 pb-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className="p-2 flex items-center justify-center focus:outline-none"
            >
              <span
                className={`rounded-full transition-all duration-500 block ${idx === currentSlide
                    ? "w-10 sm:w-12 h-1.5 sm:h-2 bg-[#D62B2B] shadow-[0_0_10px_rgba(214,43,43,0.8)]"
                    : "w-2 sm:w-2.5 h-1.5 sm:h-2 bg-white/30 hover:bg-white/70"
                  }`}
              />
            </button>
          ))}
        </div>

        {/* Quick Contact Strip */}
        <div className="bg-black/80 border-t border-white/10 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full flex items-center justify-between py-1">
          <div className="flex items-center gap-4 sm:gap-8">
            <a
              href="tel:0768351483"
              className="flex items-center gap-2 text-white/95 text-xs sm:text-sm font-bold hover:text-white transition-colors group min-h-[44px] py-1"
            >
              <div className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors">
                <FaPhone size={11} />
              </div>
              <span className="hidden sm:inline">0768 351 483</span>
              <span className="sm:hidden">Call</span>
            </a>
            <a
              href={getWhatsAppHref()}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-white/95 text-xs sm:text-sm font-bold hover:text-white transition-colors group min-h-[44px] py-1"
            >
              <div className="w-7 h-7 rounded-full bg-[#1a8a44] flex items-center justify-center group-hover:scale-110 shadow-[0_0_10px_rgba(37,211,102,0.4)] transition-transform">
                <FaWhatsapp size={13} className="text-white" />
              </div>
              <span>WhatsApp</span>
            </a>
          </div>
          <Link
            href="/vehicles/"
            className="text-white text-xs sm:text-sm font-black uppercase tracking-widest flex items-center gap-2 hover:text-gray-200 transition-colors group min-h-[44px] py-1"
          >
            <span className="hidden sm:inline border-b border-[#D62B2B] transition-colors">Browse All Vehicles</span>
            <span className="sm:hidden">View All</span>
            <FaArrowRight size={14} className="text-[#D62B2B] group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
      </div>
    </section>
  );
};

export default Hero;
