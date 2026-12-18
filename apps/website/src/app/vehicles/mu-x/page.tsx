import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";

export const metadata: Metadata = {
  title: "Isuzu mu-X Kenya Prices 2026 | 7-Seater Luxury SUV | Edwin Kibirai",
  description: "Official 2026 Isuzu mu-X price guide in Kenya. 1.9L LS-U from Ksh 8.6M, 3.0L LS-T 4x4 from Ksh 10.8M. 7-seater luxury SUV with up to 95% asset financing with Edwin Kibirai.",
  keywords: [
    "Isuzu mu-X Kenya", "Isuzu mu-X price Kenya", "Isuzu mu-X 7 seater price",
    "Isuzu mu-X SUV Kenya", "Isuzu mu-X 3.0 price", "Isuzu mu-X 1.9 price",
    "Isuzu mu-X 4x4 price Kenya", "family SUV Kenya", "Edwin Kibirai Isuzu mu-X"
  ],
  alternates: {
    canonical: "https://www.edwinkibiraisuzusales.co.ke/vehicles/mu-x/",
  },
  openGraph: {
    title: "Isuzu mu-X Kenya Prices 2026 | 7-Seater Luxury SUV",
    description: "Official 2026 Isuzu mu-X price guide in Kenya. 1.9L LS-U and 3.0L LS-T 4x4 7-seater SUV with up to 100% bank asset financing.",
    url: "https://www.edwinkibiraisuzusales.co.ke/vehicles/mu-x/",
    type: "website",
    locale: "en_KE",
    images: [{ url: "/hero-car.png", alt: "Isuzu mu-X 7-Seater SUV Kenya" }],
  },
};

export default function MuXHub() {
  const muxFaqs = [
    {
      q: "How much is an Isuzu mu-X in Kenya in 2026?",
      a: "A brand new Isuzu mu-X 7-seater SUV in Kenya ranges from Ksh 8,600,000 for the 1.9L LS-U model up to Ksh 10,800,000 for the flagship 3.0L LS-T 4x4 Automatic luxury model. Asset financing is available with Edwin Kibirai (0768 351 483).",
    },
    {
      q: "Is the Isuzu mu-X 1.9L or 3.0L better for Kenyan terrain?",
      a: "The 1.9L BluePower diesel is ideal for fuel-conscious families and executive highway commutes (12–14 km/L), while the 3.0L 4JJ3 (190 HP / 450 Nm) offers commanding torque for steep terrain, off-roading, and heavy towing.",
    },
    {
      q: "Does the Isuzu mu-X have 7 seats and advanced safety features?",
      a: "Yes. The mu-X comes standard with 3-row flexible 7-passenger seating, leather upholstery, dual-zone climate control, and Isuzu's Advanced Driver Assist System (ADAS) including Autonomous Emergency Braking (AEB), Adaptive Cruise Control, and 8 airbags.",
    },
    {
      q: "How can I finance an Isuzu mu-X in Kenya?",
      a: "Financing is available through Co-op Bank, Equity, NCBA, KCB, and Stanbic Bank with deposits starting from 10% to 20% and repayment periods up to 60 to 72 months.",
    },
  ];

  const muxSchemas = [
    {
      "@context": "https://schema.org",
      "@type": "Vehicle",
      "name": "Isuzu MU-X SUV",
      "image": "https://www.edwinkibiraisuzusales.co.ke/hero-car.png",
      "description": "The Isuzu mu-X is a premium 7-seater luxury SUV available in Kenya. Powered by 1.9L or 3.0L turbo diesel engines, with 4x2 and 4x4 options. Features ADAS safety systems, dual-zone climate control, and executive leather interior.",
      "brand": { "@type": "Brand", "name": "Isuzu" },
      "vehicleEngine": {
        "@type": "EngineSpecification",
        "engineDisplacement": "1.9L / 3.0L Turbo Diesel"
      },
      "fuelType": "Diesel",
      "vehicleTransmission": "Automatic",
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "94",
        "bestRating": "5",
        "worstRating": "1"
      },
      "review": {
        "@type": "Review",
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "5",
          "bestRating": "5"
        },
        "author": {
          "@type": "Person",
          "name": "Verified Executive SUV Buyer Nairobi"
        },
        "reviewBody": "Exceptional 7-seater luxury SUV with reliable 3.0L 4JJ3 power, premium interior, and seamless bank financing arranged by Edwin Kibirai."
      },
      "offers": {
        "@type": "Offer",
        "@context": "https://schema.org",
        "priceCurrency": "KES",
        "itemCondition": "https://schema.org/NewCondition",
        "price": "8600000",
        "validFrom": "2026-01-01",
        "priceValidUntil": "2027-12-31",
        "availability": "https://schema.org/InStock",
        "url": "https://www.edwinkibiraisuzusales.co.ke/vehicles/mu-x/",
        "hasMerchantReturnPolicy": {
          "@type": "MerchantReturnPolicy",
          "applicableCountry": "KE",
          "returnPolicyCategory": "https://schema.org/MerchantReturnNotPermitted",
          "merchantReturnDays": 0,
          "returnMethod": "https://schema.org/ReturnInStore",
          "returnFees": "https://schema.org/FreeReturn"
        },
        "shippingDetails": {
          "@type": "OfferShippingDetails",
          "shippingRate": {
            "@type": "MonetaryAmount",
            "value": "0",
            "currency": "KES"
          },
          "shippingDestination": {
            "@type": "DefinedRegion",
            "addressCountry": "KE"
          },
          "deliveryTime": {
            "@type": "ShippingDeliveryTime",
            "handlingTime": {
              "@type": "QuantitativeValue",
              "minValue": 1,
              "maxValue": 7,
              "unitCode": "DAY"
            },
            "transitTime": {
              "@type": "QuantitativeValue",
              "minValue": 1,
              "maxValue": 14,
              "unitCode": "DAY"
            }
          }
        },
        "seller": {
          "@type": "AutoDealer",
          "name": "Edwin Kibirai Isuzu Sales",
          "telephone": "+254768351483",
          "email": "edwin@cfg.co.ke",
          "address": { "@type": "PostalAddress", "streetAddress": "Enterprise Road", "addressLocality": "Nairobi", "addressCountry": "KE" }
        }
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": muxFaqs.map((faq) => ({
        "@type": "Question",
        "name": faq.q,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.a,
        },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.edwinkibiraisuzusales.co.ke/",
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Isuzu mu-X",
          "item": "https://www.edwinkibiraisuzusales.co.ke/vehicles/mu-x/",
        },
      ],
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      <Navbar />
      {/* Structured Schema Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(muxSchemas) }}
      />
      {/* Hero Section */}
      <section className="relative bg-[#141414] text-white py-12 sm:py-16 px-4 sm:px-6 border-b-4 border-[#D62B2B] overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black mb-4 uppercase tracking-tight text-white">
              Isuzu mu-X <span className="text-[#FF6B6B] block">Go Your Own Way.</span>
            </h1>
            <p className="text-sm sm:text-lg font-medium text-gray-200 mb-6">
              Kenya&apos;s premium 7-seater diesel SUV — combining commercial-grade toughness with ADAS safety tech, leather comfort, and 4x4 off-road capability.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/book-test-drive/" className="bg-[#D62B2B] hover:bg-[#b82222] text-white font-black text-xs uppercase tracking-wider py-3 px-6 min-h-[44px] rounded-lg inline-flex items-center transition-colors">Test Drive</Link>
              <Link href="/get-quote/" className="border border-white/40 text-white font-black text-xs uppercase tracking-wider py-3 px-6 min-h-[44px] rounded-lg inline-flex items-center hover:bg-white hover:text-[#141414] transition-colors">Get Price</Link>
            </div>
          </div>
          <div className="relative h-[240px] sm:h-[340px]">
            <Image src="/vehicles/mux-3000cc.webp" alt="Isuzu mu-X 7-Seater SUV" fill className="object-contain" priority />
          </div>
        </div>
      </section>

      {/* Quick Nav */}
      <nav className="bg-gray-100 border-b border-gray-200 sticky top-0 z-40 overflow-x-auto scrollbar-none whitespace-nowrap">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex gap-6 text-xs font-black uppercase tracking-wider text-gray-700">
          <a href="#engines" className="hover:text-[#D62B2B]">1.9L vs 3.0L Engines</a>
          <a href="#interior" className="hover:text-[#D62B2B]">7-Seater Comfort</a>
          <a href="#safety" className="hover:text-[#D62B2B]">Safety &amp; ADAS</a>
          <a href="#capability" className="hover:text-[#D62B2B]">Off-Road &amp; Towing</a>
        </div>
      </nav>

      {/* Engines */}
      <section id="engines" className="py-12 px-4 sm:px-6 max-w-7xl mx-auto scroll-mt-20">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-black text-[#141414] uppercase mb-2">Choose Your Powertrain</h2>
          <p className="text-sm text-gray-600 max-w-2xl">Available in 4x2 and 4x4 with Isuzu&apos;s fuel-efficient 1.9L BluePower or heavy-torque 3.0L 4JJ3 diesel engines.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          <Link href="/vehicles/mu-x-1900cc/" className="bg-white border border-gray-200 border-t-4 border-t-[#D62B2B] rounded-xl p-6 shadow-sm hover:shadow-md transition block">
            <h3 className="text-xl sm:text-2xl font-black text-[#141414] uppercase mb-1">1.9L RZ4E-TC (LS-U)</h3>
            <p className="text-xs font-bold text-[#D62B2B] uppercase tracking-wider mb-3">Efficiency &amp; Everyday Luxury</p>
            <p className="text-xs sm:text-sm text-gray-600 mb-4">Ideal for executive city commutes and highway travel — producing 110kW and 350Nm with outstanding diesel economy.</p>
            <ul className="space-y-1.5 text-xs font-semibold text-gray-700 mb-4">
              <li>— Exceptional fuel economy (12–14 km/L)</li>
              <li>— Smooth 6-speed sequential automatic</li>
              <li>— Full 7-passenger flexible leather cabin</li>
            </ul>
            <span className="inline-block text-xs font-black uppercase tracking-wider text-[#D62B2B]">View MU-X 1900cc Specs &amp; Price →</span>
          </Link>

          <Link href="/vehicles/mu-x-3000cc/" className="bg-white border border-gray-200 border-t-4 border-t-[#141414] rounded-xl p-6 shadow-sm hover:shadow-md transition block">
            <h3 className="text-xl sm:text-2xl font-black text-[#141414] uppercase mb-1">3.0L 4JJ3-TCX (LS-T)</h3>
            <p className="text-xs font-bold text-[#D62B2B] uppercase tracking-wider mb-3">Flagship 4x4 Powerhouse</p>
            <p className="text-xs sm:text-sm text-gray-600 mb-4">Derived from Isuzu&apos;s commercial engines with 140kW / 450Nm torque for safaris, steep hills, and towing.</p>
            <ul className="space-y-1.5 text-xs font-semibold text-gray-700 mb-4">
              <li>— 450 Nm low-end torque</li>
              <li>— 3,500 kg braked towing capacity</li>
              <li>— Terrain Command 4x4 with rear diff lock</li>
            </ul>
            <span className="inline-block text-xs font-black uppercase tracking-wider text-[#D62B2B]">View MU-X 3000cc Specs &amp; Price →</span>
          </Link>
        </div>
      </section>

      {/* Lifestyle & Interior */}
      <section id="interior" className="py-12 px-4 sm:px-6 bg-[#141414] text-white scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-black uppercase mb-6">Built For Every Journey</h2>
          <div className="grid md:grid-cols-3 gap-5">
            <div className="p-6 border border-white/10 bg-white/5 rounded-xl">
              <span className="text-xs font-black text-[#FF6B6B] uppercase tracking-widest block mb-2">01 · Cabin</span>
              <h3 className="text-lg font-black uppercase mb-2">7-Seater Comfort</h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">Tiered stadium seating gives 3rd-row passengers generous headroom plus dedicated roof-mounted climate vents.</p>
            </div>
            <div className="p-6 border border-white/10 bg-white/5 rounded-xl">
              <span className="text-xs font-black text-[#FF6B6B] uppercase tracking-widest block mb-2">02 · Interior</span>
              <h3 className="text-lg font-black uppercase mb-2">Executive Trim</h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">Quilted leather seating, 8-way power driver seat, dual-zone climate, and wireless Apple CarPlay &amp; Android Auto.</p>
            </div>
            <div className="p-6 border border-white/10 bg-white/5 rounded-xl">
              <span className="text-xs font-black text-[#FF6B6B] uppercase tracking-widest block mb-2">03 · Utility</span>
              <h3 className="text-lg font-black uppercase mb-2">Safari Capability</h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">Fold-flat 2nd &amp; 3rd rows, 800mm wading depth, and 235mm ground clearance for cross-country travel.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Safety & ADAS */}
      <section id="safety" className="py-20 px-6 max-w-7xl mx-auto scroll-mt-20">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-black text-gray-900 mb-6">5-Star Safety (ADAS)</h2>
            <p className="text-lg text-gray-600 mb-6">The Isuzu mu-X features Isuzu's Intelligent Driver Assistance System (IDAS), making it one of the safest SUVs on Kenyan roads.</p>
            <ul className="space-y-3 text-xs sm:text-sm text-gray-700">
              <li><strong className="text-[#141414]">Autonomous Emergency Braking (AEB):</strong> Detects front hazards and initiates emergency braking automatically.</li>
              <li><strong className="text-[#141414]">Blind Spot Monitoring (BSM):</strong> Alerts the driver before changing lanes on multi-lane highways.</li>
              <li><strong className="text-[#141414]">Adaptive Cruise Control:</strong> Automatically maintains safe following distance on Mombasa Road &amp; highway trips.</li>
            </ul>
          </div>
          <div id="capability" className="bg-[#f8f9fa] p-6 sm:p-8 rounded-xl border border-gray-200 border-t-4 border-t-[#D62B2B] scroll-mt-20">
            <h3 className="text-lg font-black uppercase mb-3 text-[#141414]">Off-Road &amp; Chassis Readiness</h3>
            <p className="text-xs sm:text-sm text-gray-700 mb-4 leading-relaxed">Built on a heavy ladder-frame chassis with steel skid plates and an 80-litre fuel tank built for East African distances.</p>
            <div className="grid grid-cols-2 gap-3 text-xs font-black text-[#141414]">
              <div className="bg-white border border-gray-200 p-3 rounded-lg">Wading Depth: 800mm</div>
              <div className="bg-white border border-gray-200 p-3 rounded-lg">Ground Clearance: 235mm</div>
            </div>
          </div>
        </div>
      </section>

      {/* Financing CTA */}
      <section className="py-12 px-4 sm:px-6 bg-[#f8f9fa] border-t border-gray-200 text-center">
        <h2 className="text-2xl sm:text-3xl font-black text-[#141414] uppercase mb-3">Drive Away in a mu-X Today</h2>
        <p className="text-sm text-gray-600 mb-6 max-w-2xl mx-auto">
          Flexible asset financing, trade-in appraisals, and comprehensive insurance packages for corporate fleets and families.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/loan-calculator/" className="bg-[#D62B2B] hover:bg-[#b82222] text-white font-black text-xs uppercase tracking-wider py-3.5 px-7 min-h-[44px] rounded-lg inline-flex items-center transition-colors">
            Calculate Finance
          </Link>
          <Link href="/contact/" className="bg-white border border-gray-300 hover:border-[#141414] text-[#141414] font-black text-xs uppercase tracking-wider py-3.5 px-7 min-h-[44px] rounded-lg inline-flex items-center transition-colors">
            Contact Sales Team
          </Link>
        </div>
      </section>
    </div>
  );
}
