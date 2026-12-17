import { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import { VEHICLES_DATA } from "@/data/vehicles";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { FaChevronLeft, FaWhatsapp, FaPhone, FaArrowRight } from "react-icons/fa6";

export const metadata: Metadata = {
  title: "Isuzu D-Max TFS 40 3.0L Double Cab Video Walkaround Kenya | Edwin Kibirai",
  description:
    "Watch the official walkaround video of the brand-new Isuzu D-Max TFS 40 3.0L Double Cab 4x4 Automatic in Nairobi, Kenya. View interior, 4JJ3 engine specs, and 100% financing options.",
  alternates: {
    canonical: "https://www.edwinkibiraisuzusales.co.ke/videos/tfs40-double-cab/",
  },
  openGraph: {
    title: "Isuzu D-Max TFS 40 3.0L Double Cab Video Walkaround | Edwin Kibirai",
    description:
      "Full exterior and showroom walkaround of the Isuzu TFS 40 3.0L Double Cab 4x4 Automatic in Kenya.",
    url: "https://www.edwinkibiraisuzusales.co.ke/videos/tfs40-double-cab/",
    type: "video.other",
    locale: "en_KE",
    images: [{ url: "/vehicles/tfs40-double-auto/1.webp", alt: "Isuzu TFS 40 Double Cab Video" }],
  },
};

export default function Tfs40VideoWatchPage() {
  const vehicle = VEHICLES_DATA["tfs40-double-auto"];

  const videoSchema = [
    {
      "@context": "https://schema.org",
      "@type": "VideoObject",
      name: "Isuzu D-Max TFS 40 3.0L Double Cab 4x4 Automatic Walkaround (Kenya 2026)",
      description:
        "Showroom walkaround of the brand-new Isuzu TFS 40 3.0L Double Cab 4x4 Automatic at Edwin Kibirai Isuzu Sales on Enterprise Road, Nairobi. Features 190 HP 4JJ3 Turbo Diesel power, 450 Nm torque, 4x4 terrain select, and up to 100% bank asset financing.",
      thumbnailUrl: [
        "https://www.edwinkibiraisuzusales.co.ke/vehicles/tfs40-double-auto/1.webp",
      ],
      uploadDate: "2026-09-01T08:00:00+03:00",
      contentUrl:
        "https://www.edwinkibiraisuzusales.co.ke/vehicles/tfs40-double-auto/tfs40-video.mp4",
      embedUrl:
        "https://www.edwinkibiraisuzusales.co.ke/videos/tfs40-double-cab/",
      publisher: {
        "@type": "Organization",
        name: "Edwin Kibirai Isuzu Sales",
        logo: {
          "@type": "ImageObject",
          url: "https://www.edwinkibiraisuzusales.co.ke/logo.jpg",
        },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.edwinkibiraisuzusales.co.ke/" },
        { "@type": "ListItem", position: 2, name: "Isuzu D-Max", item: "https://www.edwinkibiraisuzusales.co.ke/vehicles/d-max/" },
        { "@type": "ListItem", position: 3, name: "TFS 40 Video Walkaround", item: "https://www.edwinkibiraisuzusales.co.ke/videos/tfs40-double-cab/" },
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-[#0d0d0d] text-white font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }}
      />
      <Navbar />

      <section className="max-w-6xl mx-auto px-4 sm:px-8 py-10 sm:py-12">
        <Link
          href="/vehicles/tfs40-double-auto/"
          className="inline-flex items-center gap-2 text-gray-300 hover:text-white text-xs font-black uppercase tracking-widest mb-6 transition-colors"
        >
          <FaChevronLeft size={10} /> Back to TFS 40 Specifications
        </Link>

        <span className="inline-block bg-[#D62B2B] text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 mb-4">
          Official Showroom Video Watch Page
        </span>

        <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight leading-tight mb-4">
          Isuzu D-Max <span className="text-[#FF6B6B]">TFS 40 3.0L 4x4</span> Walkaround
        </h1>

        <p className="text-gray-300 text-base max-w-3xl mb-8 leading-relaxed">
          {vehicle?.presentationVideo?.description ||
            "Take a closer look at the bold styling, aggressive stance, and premium finish of the Isuzu TFS 40 3.0L Double Cab Automatic in Nairobi, Kenya."}
        </p>

        <div className="relative aspect-video bg-black rounded-xl overflow-hidden border border-white/15 shadow-2xl mb-10">
          <video
            src="/vehicles/tfs40-double-auto/tfs40-video.mp4"
            controls
            playsInline
            preload="metadata"
            poster="/vehicles/tfs40-double-auto/1.webp"
            className="w-full h-full object-contain"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-white/5 border border-white/10 rounded-xl p-6 sm:p-8">
          <div>
            <p className="text-[#FF6B6B] text-[10px] font-black uppercase tracking-widest mb-1">Engine</p>
            <p className="text-white font-bold text-base">3.0L 4JJ3-TCX Turbo Diesel (190 HP / 450 Nm)</p>
          </div>
          <div>
            <p className="text-[#FF6B6B] text-[10px] font-black uppercase tracking-widest mb-1">Financing</p>
            <p className="text-white font-bold text-base">Up to 100% Bank Asset Finance (48–72 Months)</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={buildWhatsAppUrl({
                message: "Hi Edwin, I just watched the Isuzu D-Max TFS 40 3.0L Double Cab video walkthrough. Please send me the latest price and financing details.",
                pagePath: "/videos/tfs40-double-cab/",
                productTitle: `Isuzu ${vehicle?.title || "TFS 40 3.0Ltr Double Cab 4x4 Automatic"}`,
                imagePath: vehicle?.heroImage,
              })}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#15803d] hover:bg-[#166534] text-white px-5 py-3 font-black text-xs uppercase tracking-widest rounded transition-colors"
            >
              <FaWhatsapp size={15} /> WhatsApp Quote
            </a>
            <Link
              href="/vehicles/tfs40-double-auto/"
              className="inline-flex items-center gap-2 bg-[#D62B2B] hover:bg-[#b82222] text-white px-5 py-3 font-black text-xs uppercase tracking-widest rounded transition-colors"
            >
              Full Specs <FaArrowRight size={12} />
            </Link>
            <a
              href="tel:0768351483"
              className="inline-flex items-center gap-2 border border-white/25 hover:bg-white hover:text-black text-white px-4 py-3 font-black text-xs uppercase tracking-widest rounded transition-colors"
            >
              <FaPhone size={12} /> 0768 351 483
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
