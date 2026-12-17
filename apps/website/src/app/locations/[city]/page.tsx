import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import { KENYA_LOCATIONS } from "@/data/locations";
import { VEHICLES_DATA } from "@/data/vehicles";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { FaChevronRight, FaLocationDot, FaTruckFast, FaCircleCheck, FaWhatsapp, FaPhone, FaArrowRight } from "react-icons/fa6";

export async function generateStaticParams() {
  return Object.keys(KENYA_LOCATIONS).map((city) => ({ city }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city } = await params;
  const loc = KENYA_LOCATIONS[city];
  if (!loc) return {};

  const canonical = `https://www.edwinkibiraisuzusales.co.ke/locations/${loc.slug}/`;
  return {
    title: `Isuzu Dealer ${loc.city} | Trucks, D-Max & Buses Prices | Edwin Kibirai`,
    description: `Buy brand-new Isuzu trucks, D-Max pickups, MU-X SUVs & buses in ${loc.city}, Kenya (${loc.region}). ${loc.deliveryTime}. Up to 100% bank asset financing & official warranty. Call 0768 351 483.`,
    keywords: [
      `Isuzu dealer ${loc.city}`,
      `Isuzu trucks ${loc.city}`,
      `Isuzu D-Max price ${loc.city}`,
      `Isuzu buses ${loc.city}`,
      `Isuzu showroom ${loc.city} Kenya`,
    ],
    alternates: { canonical },
    openGraph: {
      title: `Authorized Isuzu Sales & Delivery in ${loc.city}, Kenya`,
      description: `${loc.headline}. Up to 100% bank financing through Co-op, KCB, Equity & NCBA ${loc.city} branches.`,
      url: canonical,
      type: "website",
      locale: "en_KE",
      images: [{ url: "/vehicles/f-series-truck.webp", alt: `Isuzu Dealer ${loc.city}` }],
    },
  };
}

export default async function CityDealerPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const loc = KENYA_LOCATIONS[city];
  if (!loc) notFound();

  const otherCities = Object.values(KENYA_LOCATIONS).filter((c) => c.slug !== loc.slug);

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "AutoDealer",
      name: `Edwin Kibirai Isuzu Sales — ${loc.city} Service`,
      url: `https://www.edwinkibiraisuzusales.co.ke/locations/${loc.slug}/`,
      telephone: "+254768351483",
      email: "edwin@cfg.co.ke",
      areaServed: {
        "@type": "City",
        name: loc.city,
        containedInPlace: { "@type": "Country", name: "Kenya" },
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: "Enterprise Road, Industrial Area",
        addressLocality: "Nairobi",
        addressCountry: "KE",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: `How do I buy or finance a brand-new Isuzu in ${loc.city}?`,
          acceptedAnswer: { "@type": "Answer", text: loc.faqAnswerLocal },
        },
        {
          "@type": "Question",
          name: `How long does Isuzu delivery take to ${loc.city}, Kenya?`,
          acceptedAnswer: {
            "@type": "Answer",
            text: `${loc.deliveryTime}. All units include official Isuzu East Africa manufacturer warranty valid at authorized service centers in ${loc.region}.`,
          },
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.edwinkibiraisuzusales.co.ke/" },
        { "@type": "ListItem", position: 2, name: "Locations", item: "https://www.edwinkibiraisuzusales.co.ke/locations/" },
        { "@type": "ListItem", position: 3, name: `Isuzu Dealer ${loc.city}`, item: `https://www.edwinkibiraisuzusales.co.ke/locations/${loc.slug}/` },
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-white text-[#1a1a1a] font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Navbar />

      <section className="bg-[#141414] text-white py-10 sm:py-12 px-4 sm:px-8 border-b-4 border-[#D62B2B]">
        <div className="max-w-7xl mx-auto">
          <nav className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-300 mb-4">
            <Link href="/" className="hover:text-white">Home</Link>
            <FaChevronRight size={9} />
            <Link href="/locations/" className="hover:text-white">Kenya Locations</Link>
            <FaChevronRight size={9} />
            <span className="text-[#D62B2B]">{loc.city}</span>
          </nav>

          <span className="inline-flex items-center gap-2 bg-[#D62B2B] text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 mb-4">
            <FaLocationDot size={11} /> {loc.region}
          </span>
          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight mb-4 leading-tight">
            {loc.headline}
          </h1>
          <p className="text-gray-200 text-sm sm:text-base max-w-3xl leading-relaxed mb-5">
            {loc.localContext}
          </p>

          <p className="text-xs sm:text-sm font-bold text-gray-200 mb-7 flex items-center gap-2">
            <FaTruckFast size={15} className="text-[#D62B2B]" /> Delivery Timeline: {loc.deliveryTime}
          </p>

          <div className="flex flex-wrap gap-3">
            <Link href="/isuzu-prices-kenya/" className="inline-flex items-center gap-2 bg-[#D62B2B] hover:bg-[#b82222] text-white px-6 py-3.5 font-black text-xs uppercase tracking-widest">
              2026 Price List <FaArrowRight size={12} />
            </Link>
            <a
              href={buildWhatsAppUrl({
                message: `Hi Edwin, I am in ${loc.city} looking to buy a brand-new Isuzu vehicle. Please share pricing and delivery details.`,
                pagePath: `/locations/${city}/`,
              })}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#15803d] hover:bg-[#166534] text-white px-6 py-3.5 font-black text-xs uppercase tracking-widest"
            >
              <FaWhatsapp size={15} /> WhatsApp {loc.city} Sales
            </a>
            <a href="tel:0768351483" className="inline-flex items-center gap-2 border border-white/30 hover:bg-white hover:text-black text-white px-6 py-3.5 font-black text-xs uppercase tracking-widest transition-colors">
              <FaPhone size={12} /> 0768 351 483
            </a>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-14 space-y-14">
        {/* Top Recommended Models for City */}
        <div>
          <h2 className="text-2xl sm:text-3xl font-black uppercase mb-6">
            Top Selling Isuzu Models in <span className="text-[#D62B2B]">{loc.city}</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {loc.recommendedModels.map((rec) => {
              const v = VEHICLES_DATA[rec.id];
              if (!v) return null;
              const price = v.price?.unitPrice || v.price?.chassisPrice || "Request Quote";
              return (
                <Link
                  key={v.id}
                  href={`/vehicles/${v.id}/`}
                  className="group bg-white border border-gray-200 hover:border-[#D62B2B] hover:shadow-lg rounded-xl overflow-hidden flex flex-col transition-all"
                >
                  <div className="relative h-44 bg-gray-50 p-3">
                    <Image
                      src={v.heroImage}
                      alt={`${v.title} ${loc.city}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-contain p-2 group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <span className="text-[10px] font-black uppercase tracking-widest text-[#D62B2B] mb-1">
                      {v.category}
                    </span>
                    <h3 className="font-black text-base uppercase text-[#1a1a1a] mb-2">{v.title}</h3>
                    <p className="text-xs text-gray-600 mb-3 flex-1">{rec.reason}</p>
                    <p className="text-sm font-black text-[#D62B2B] mb-2">{price}</p>
                    <span className="text-[11px] font-black uppercase tracking-wider text-[#1a1a1a] group-hover:text-[#D62B2B] inline-flex items-center gap-1">
                      View Specs <FaArrowRight size={10} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Local Industries & Corridors */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
            <h2 className="text-xl font-black uppercase mb-4">Key {loc.city} Industries We Supply</h2>
            <ul className="space-y-2.5 text-sm text-gray-700">
              {loc.keyIndustries.map((ind) => (
                <li key={ind} className="flex items-start gap-2.5">
                  <FaCircleCheck className="text-[#D62B2B] mt-1 flex-shrink-0" size={14} />
                  <span>{ind}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-gray-600 mt-5 pt-4 border-t border-gray-200">
              <strong>Active Delivery Corridors:</strong> {loc.corridors}
            </p>
          </div>

          <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
            <h2 className="text-xl font-black uppercase mb-4">Buying &amp; Financing in {loc.city}</h2>
            <p className="text-sm text-gray-700 leading-relaxed mb-5">{loc.faqAnswerLocal}</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/asset-financing/" className="bg-[#1a1a1a] hover:bg-[#D62B2B] text-white px-4 py-2.5 font-black text-xs uppercase tracking-wider rounded transition-colors">
                Bank Financing Guide
              </Link>
              <Link href="/truck-body-building/" className="border border-gray-300 bg-white hover:border-[#D62B2B] text-[#1a1a1a] px-4 py-2.5 font-black text-xs uppercase tracking-wider rounded transition-colors">
                Custom Body Building
              </Link>
            </div>
          </div>
        </div>

        {/* Other Regional Hubs */}
        <div className="border-t border-gray-200 pt-10">
          <h2 className="text-lg font-black uppercase mb-4">Other Kenya Isuzu Delivery Hubs</h2>
          <div className="flex flex-wrap gap-2.5">
            {otherCities.map((c) => (
              <Link
                key={c.slug}
                href={`/locations/${c.slug}/`}
                className="px-4 py-2 bg-gray-100 hover:bg-[#D62B2B] hover:text-white text-xs font-bold uppercase tracking-wider rounded transition-colors"
              >
                {c.city}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
