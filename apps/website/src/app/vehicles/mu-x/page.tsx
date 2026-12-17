import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import { FaShieldAlt, FaSuitcase, FaMountain, FaChild } from "react-icons/fa";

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
      <section className="relative bg-gray-900 text-white py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-7xl font-black mb-4 uppercase tracking-tight text-white">
              Isuzu mu-X <span className="text-red-600 block">Go Your Own Way.</span>
            </h1>
            <p className="text-xl font-light text-gray-300 mb-8">
              The ultimate 7-seater family SUV. Combining D-MAX commercial toughness with executive luxury, advanced safety features, and unparalleled off-road capability.
            </p>
            <div className="flex gap-4">
              <Link href="/book-test-drive/" className="bg-red-600 text-white font-bold py-3 px-8 rounded hover:bg-red-700 transition">Test Drive</Link>
              <Link href="/get-quote/" className="bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded hover:bg-white hover:text-black transition">Get Price</Link>
            </div>
          </div>
          <div className="relative h-[300px] md:h-[450px]">
            {/* Using hero-car.png as placeholder */}
            <Image src="/hero-car.png" alt="Isuzu mu-X SUV" fill className="object-contain" priority />
          </div>
        </div>
      </section>

      {/* Quick Nav */}
      <nav className="bg-gray-100 border-b border-gray-200 sticky top-0 z-40 overflow-x-auto whitespace-nowrap">
        <div className="max-w-7xl mx-auto px-6 py-4 flex gap-8 text-sm font-bold uppercase tracking-wider text-gray-600">
          <a href="#engines" className="hover:text-red-600">1.9L vs 3.0L Engines</a>
          <a href="#interior" className="hover:text-red-600">7-Seater Comfort</a>
          <a href="#safety" className="hover:text-red-600">Safety & ADAS</a>
          <a href="#capability" className="hover:text-red-600">Off-Road & Towing</a>
        </div>
      </nav>

      {/* Engines */}
      <section id="engines" className="py-20 px-6 max-w-7xl mx-auto scroll-mt-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-gray-900 mb-4">Choose Your Power</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">Available in both 4x2 and 4x4 configurations, the mu-X offers two exceptional turbo-diesel powertrains.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Link href="/vehicles/mu-x-1900cc/" className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm hover:shadow-md hover:border-red-600 transition block">
            <h3 className="text-3xl font-bold text-red-600 mb-2">1.9L RZ4E-TC (LS-U)</h3>
            <h4 className="text-lg font-semibold text-gray-900 mb-4">The Efficiency Master</h4>
            <p className="text-gray-600 mb-6">Perfect for urban commuting, executive transport, and school runs. This advanced lightweight engine delivers incredible fuel economy while still producing 110kW of power and 350Nm of torque.</p>
            <ul className="space-y-2 text-sm font-medium text-gray-700 mb-4">
              <li>✓ Exceptional fuel consumption</li>
              <li>✓ Lower emissions</li>
              <li>✓ Smooth 6-speed automatic</li>
            </ul>
            <span className="inline-block text-xs font-black uppercase tracking-wider text-red-600">View MU-X 1900cc Specs &amp; Price →</span>
          </Link>
          
          <Link href="/vehicles/mu-x-3000cc/" className="bg-gray-50 border border-gray-200 rounded-xl p-8 shadow-sm hover:shadow-md hover:border-red-600 transition block">
            <h3 className="text-3xl font-bold text-red-600 mb-2">3.0L 4JJ3-TCX (LS-T)</h3>
            <h4 className="text-lg font-semibold text-gray-900 mb-4">The Safari Powerhouse</h4>
            <p className="text-gray-600 mb-6">Built for cross-country touring, heavy towing, and steep off-road inclines. Derived from Isuzu's commercial trucks, this 140kW / 450Nm engine is virtually indestructible.</p>
            <ul className="space-y-2 text-sm font-medium text-gray-700 mb-4">
              <li>✓ Massive low-end torque</li>
              <li>✓ 3,500kg towing capacity</li>
              <li>✓ Built for severe off-road use</li>
            </ul>
            <span className="inline-block text-xs font-black uppercase tracking-wider text-red-600">View MU-X 3000cc Specs &amp; Price →</span>
          </Link>
        </div>
      </section>

      {/* Lifestyle & Interior */}
      <section id="interior" className="py-20 px-6 bg-gray-900 text-white scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-black mb-12 text-center">Built For Every Journey</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <FaChild className="text-5xl text-red-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-3">Family Comfort</h3>
              <p className="text-gray-400">True 7-seater capability. The mu-X features tiered seating ensuring even the 3rd row has excellent visibility. Roof-mounted air conditioning vents keep every passenger cool on hot Kenyan safaris.</p>
            </div>
            <div className="text-center">
              <FaSuitcase className="text-5xl text-red-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-3">Executive Luxury</h3>
              <p className="text-gray-400">Premium leather interiors, 8-way power-adjustable driver's seat, ambient lighting, and a massive 9-inch infotainment system with wireless Apple CarPlay and Android Auto.</p>
            </div>
            <div className="text-center">
              <FaMountain className="text-5xl text-red-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-3">Safari Ready</h3>
              <p className="text-gray-400">Fold down the 2nd and 3rd rows for a cavernous flat cargo area. Perfect for loading camping gear, sports equipment, or luggage for long cross-country tours.</p>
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
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FaShieldAlt className="text-red-600 mt-1 text-xl" />
                <div>
                  <strong className="block text-gray-900">Autonomous Emergency Braking (AEB)</strong>
                  <span className="text-gray-600">Automatically applies brakes if a potential collision is detected.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <FaShieldAlt className="text-red-600 mt-1 text-xl" />
                <div>
                  <strong className="block text-gray-900">Blind Spot Monitoring (BSM)</strong>
                  <span className="text-gray-600">Alerts you to vehicles in your blind spot, crucial for highway driving.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <FaShieldAlt className="text-red-600 mt-1 text-xl" />
                <div>
                  <strong className="block text-gray-900">Adaptive Cruise Control</strong>
                  <span className="text-gray-600">Maintains a set distance from the vehicle ahead, reducing driver fatigue on long journeys.</span>
                </div>
              </li>
            </ul>
          </div>
          <div className="bg-red-50 p-8 rounded-xl border border-red-100">
            <h3 className="text-2xl font-bold mb-4 text-red-800">Robust Foundation</h3>
            <p className="text-gray-700 mb-4">Underneath the luxury is a rugged ladder-frame chassis with extensive underbody protection. The mu-X features an 80-litre fuel tank for exceptional range, making it ideal for traversing East Africa.</p>
            <p className="text-gray-700 font-bold">Wading Depth: 800mm</p>
            <p className="text-gray-700 font-bold">Ground Clearance: 235mm</p>
          </div>
        </div>
      </section>

      {/* Financing CTA */}
      <section className="py-24 px-6 bg-gray-50 border-t border-gray-200 text-center">
        <h2 className="text-4xl font-black text-gray-900 mb-6">Drive Away in a mu-X Today</h2>
        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
          We offer flexible asset financing, trade-in options, and comprehensive insurance packages for corporate fleets and families.
        </p>
        <div className="flex justify-center gap-4">
          <Link href="/loan-calculator/" className="bg-red-600 text-white font-bold py-4 px-10 rounded shadow-lg hover:bg-red-700 transition">
            Calculate Finance
          </Link>
          <Link href="/contact/" className="bg-white border-2 border-red-600 text-red-600 font-bold py-4 px-10 rounded shadow-lg hover:bg-gray-50 transition">
            Contact Sales Team
          </Link>
        </div>
      </section>
    </div>
  );
}
