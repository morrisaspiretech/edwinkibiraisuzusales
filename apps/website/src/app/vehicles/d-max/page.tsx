import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { FaCheckCircle } from "react-icons/fa";
import Navbar from "@/components/layout/Navbar";

export const metadata: Metadata = {
  title: "Isuzu D-MAX Kenya Prices 2026 | Single Cab & Double Cab 4x4 | Edwin Kibirai",
  description: "Official 2026 Isuzu D-MAX price guide in Kenya. Single Cab (TFR/TFS) from Ksh 4.45M, Double Cab 4x4 (LS, LSE, V-Cross) up to Ksh 8.9M. Up to 95% financing with Edwin Kibirai.",
  keywords: [
    "Isuzu D-MAX Kenya", "Isuzu D-Max price Kenya", "Isuzu D-Max single cab price",
    "Isuzu D-Max double cab price Kenya", "Isuzu D-Max 4x4 price", "Isuzu D-Max TFS87", "Isuzu D-Max TFR",
    "Isuzu D-Max V-Cross Kenya", "Isuzu pickup financing Kenya"
  ],
  alternates: {
    canonical: "https://www.edwinkibiraisuzusales.co.ke/vehicles/d-max/",
  },
  openGraph: {
    title: "Isuzu D-MAX Kenya Prices 2026 | Single Cab & Double Cab 4x4",
    description: "Official 2026 Isuzu D-MAX price guide in Kenya. Single Cab from Ksh 3.89M, Double Cab 4x4 up to Ksh 8.9M with up to 100% financing.",
    url: "https://www.edwinkibiraisuzusales.co.ke/vehicles/d-max/",
    type: "website",
    locale: "en_KE",
    images: [{ url: "/vehicles/grouped/batch3/3.jpeg", alt: "Isuzu D-MAX Kenya" }],
  },
};

export default function DMaxHub() {
  const dmaxFaqs = [
    {
      q: "How much is an Isuzu D-Max Single Cab in Kenya in 2026?",
      a: "A brand new Isuzu D-Max Single Cab ranges from Ksh 4,450,000 for the 1.9L TFR 4x2 workhorse to approx Ksh 5,500,000 for the 3.0L TFS 4x4 heavy-duty single cab. Asset financing is available with Edwin Kibirai starting from 10% deposit.",
    },
    {
      q: "How much is an Isuzu D-Max Double Cab in Kenya?",
      a: "An Isuzu D-Max Double Cab ranges from Ksh 5,850,000 for the 1.9L Standard Double Cab 4x2 up to Ksh 8,900,000 for the top-of-the-range 3.0L V-Cross / LS-E Double Cab 4x4 Automatic.",
    },
    {
      q: "What is the fuel consumption of the Isuzu D-Max 1.9L vs 3.0L in Kenya?",
      a: "The 1.9L Ddi BluePower engine delivers an impressive 14–16 km/L in mixed driving conditions, while the 3.0L 4JJ3 engine delivers 10–13 km/L with superior 450 Nm low-end torque for heavy towing and tough off-road terrain.",
    },
    {
      q: "Can I get bank financing for an Isuzu D-Max pickup in Kenya?",
      a: "Yes. Edwin Kibirai partners with Co-op Bank, Equity Bank, NCBA, KCB, Stanbic, and Family Bank to provide up to 80%–95% asset finance with repayment periods of up to 60 to 72 months.",
    },
  ];

  const dmaxSchemas = [
    {
      "@context": "https://schema.org",
      "@type": "Vehicle",
      "name": "Isuzu D-MAX Pickup",
      "image": "https://www.edwinkibiraisuzusales.co.ke/vehicles/grouped/batch3/3.jpeg",
      "description": "The Isuzu D-MAX is Kenya's most capable 1-ton pickup truck, available in Single Cab and Double Cab, 4x2 and 4x4 configurations. Powered by 1.9L or 3.0L turbo diesel engines.",
      "brand": { "@type": "Brand", "name": "Isuzu" },
      "vehicleEngine": {
        "@type": "EngineSpecification",
        "engineDisplacement": "1.9L / 3.0L Turbo Diesel"
      },
      "fuelType": "Diesel",
      "vehicleTransmission": "Manual / Automatic",
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "186",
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
          "name": "Verified Fleet Operator Kenya"
        },
        "reviewBody": "Best pickup truck for tough terrain in Kenya with up to 100% bank asset financing and genuine warranty from Edwin Kibirai Isuzu Sales."
      },
      "offers": {
        "@type": "Offer",
        "@context": "https://schema.org",
        "priceCurrency": "KES",
        "itemCondition": "https://schema.org/NewCondition",
        "price": "3890000",
        "validFrom": "2026-01-01",
        "priceValidUntil": "2027-12-31",
        "availability": "https://schema.org/InStock",
        "url": "https://www.edwinkibiraisuzusales.co.ke/vehicles/d-max/",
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
      "mainEntity": dmaxFaqs.map((faq) => ({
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
          "name": "Isuzu D-Max",
          "item": "https://www.edwinkibiraisuzusales.co.ke/vehicles/d-max/",
        },
      ],
    },
  ];

  const models = [
    { id: "tfr87-4x2", name: "D-MAX Single Cab 4x2", use: "Urban deliveries, light commercial", payload: "1,150 kg", engine: "1.9L Turbo Diesel" },
    { id: "tfs87-4x4-manual", name: "D-MAX Single Cab 4x4", use: "Farming, construction, off-road cargo", payload: "1,100 kg", engine: "1.9L / 3.0L Turbo Diesel" },
    { id: "tfs87-double-manual", name: "D-MAX Double Cab 4x4 (1.9L)", use: "Family & business hybrid, fleet supervisors", payload: "1,050 kg", engine: "1.9L BluePower Diesel" },
    { id: "tfs40-double-auto", name: "D-MAX Double Cab 4x4 (3.0L)", use: "Extreme off-road, premium lifestyle, NGOs", payload: "1,000 kg", engine: "3.0L Turbo Diesel (4JJ3)" },
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Structured Schema Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(dmaxSchemas) }}
      />
      <Navbar />
      {/* Hero Section */}
      <section className="relative bg-[#141414] text-white py-12 sm:py-16 px-4 sm:px-6 border-b-4 border-[#D62B2B] overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black mb-4 uppercase tracking-tight text-white">
              Isuzu D-MAX <span className="text-[#FF6B6B] block">Unbreakable.</span>
            </h1>
            <p className="text-sm sm:text-lg font-medium text-gray-200 mb-6">
              Kenya&apos;s flagship 1-ton pickup truck. Single Cab &amp; Double Cab 4x2 / 4x4 models engineered for farming, construction, NGO fleets, and everyday durability.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/book-test-drive/" className="bg-[#D62B2B] hover:bg-[#b82222] text-white font-black text-xs uppercase tracking-wider py-3 px-6 min-h-[44px] rounded-lg inline-flex items-center transition-colors">Test Drive</Link>
              <Link href="/get-quote/" className="border border-white/40 text-white font-black text-xs uppercase tracking-wider py-3 px-6 min-h-[44px] rounded-lg inline-flex items-center hover:bg-white hover:text-[#141414] transition-colors">Get Price</Link>
            </div>
          </div>
          <div className="relative h-[240px] sm:h-[340px]">
            <Image src="/vehicles/grouped/batch3/3.jpeg" alt="Isuzu D-MAX Double Cab" fill className="object-contain" priority />
          </div>
        </div>
      </section>

      {/* Quick Nav */}
      <nav className="bg-gray-100 border-b border-gray-200 sticky top-0 z-40 overflow-x-auto scrollbar-none whitespace-nowrap">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex gap-6 text-xs font-black uppercase tracking-wider text-gray-700">
          <a href="#models" className="hover:text-[#D62B2B]">Single &amp; Double Cab</a>
          <a href="#applications" className="hover:text-[#D62B2B]">Industry Applications</a>
          <a href="#specs" className="hover:text-[#D62B2B]">Specs &amp; Payload</a>
          <a href="#comparisons" className="hover:text-[#D62B2B]">Hilux / Ranger Comparison</a>
          <a href="#financing" className="hover:text-[#D62B2B]">Financing</a>
        </div>
      </nav>

      {/* Overview & Models */}
      <section id="models" className="py-12 px-4 sm:px-6 max-w-7xl mx-auto scroll-mt-20">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-black text-[#141414] uppercase mb-2">The D-MAX Range</h2>
          <p className="text-sm text-gray-600 max-w-2xl">Choose the exact single cab or double cab configuration built for your route.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {models.map((model, idx) => (
            <Link key={idx} href={`/vehicles/${model.id}/`} className="bg-white border border-gray-200 border-t-4 border-t-[#D62B2B] rounded-xl p-5 hover:shadow-md transition block">
              <h3 className="text-base font-black text-[#141414] uppercase mb-1.5">{model.name}</h3>
              <p className="text-xs font-semibold text-gray-700 mb-3">{model.use}</p>
              <div className="space-y-1.5 text-xs text-gray-600 border-t border-gray-100 pt-3">
                <p><span className="font-bold text-[#141414]">Engine:</span> {model.engine}</p>
                <p><span className="font-bold text-[#141414]">Payload:</span> {model.payload}</p>
                <p><span className="font-bold text-[#141414]">Transmission:</span> Manual / Auto</p>
              </div>
              <span className="inline-block mt-4 text-[11px] font-black uppercase tracking-wider text-[#D62B2B]">View Specs &amp; Price →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Applications */}
      <section id="applications" className="py-12 px-4 sm:px-6 bg-[#141414] text-white scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-black uppercase mb-6">Built For Your Industry</h2>
          <div className="grid md:grid-cols-3 gap-5">
            <div className="p-6 border border-white/10 bg-white/5 rounded-xl">
              <span className="text-xs font-black text-[#FF6B6B] uppercase tracking-widest block mb-2">01 · Agriculture</span>
              <h3 className="text-lg font-black uppercase mb-2">Farming &amp; Produce</h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">With 800mm wading depth, high ground clearance, and a 1+ ton payload, the D-MAX Single Cab 4x4 handles muddy farm access roads effortlessly.</p>
            </div>
            <div className="p-6 border border-white/10 bg-white/5 rounded-xl">
              <span className="text-xs font-black text-[#FF6B6B] uppercase tracking-widest block mb-2">02 · Field Ops</span>
              <h3 className="text-lg font-black uppercase mb-2">NGOs &amp; Government</h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">Reinforced ladder chassis, factory underbody protection, and nationwide parts availability for remote relief and county field deployments.</p>
            </div>
            <div className="p-6 border border-white/10 bg-white/5 rounded-xl">
              <span className="text-xs font-black text-[#FF6B6B] uppercase tracking-widest block mb-2">03 · Fleets</span>
              <h3 className="text-lg font-black uppercase mb-2">Construction &amp; Fleet</h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">Low Total Cost of Ownership (TCO) powered by commercial-grade 1.9L and 3.0L 4JJ3 diesel engines designed for long fleet service life.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Specs & Fuel */}
      <section id="specs" className="py-20 px-6 max-w-7xl mx-auto scroll-mt-20">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-black text-gray-900 mb-6">Technical Specifications</h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FaCheckCircle className="text-red-600 mt-1" />
                <div>
                  <strong className="block text-gray-900">Fuel Consumption</strong>
                  <span className="text-gray-600">Averaging 7.5L to 8.5L per 100km (depending on engine and payload). The aerodynamic design and advanced common-rail injection make it incredibly efficient.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <FaCheckCircle className="text-red-600 mt-1" />
                <div>
                  <strong className="block text-gray-900">Towing Capacity</strong>
                  <span className="text-gray-600">Up to 3,500 kg braked towing capacity for the 3.0L 4x4 models, featuring Trailer Sway Control (TSC) for safety.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <FaCheckCircle className="text-red-600 mt-1" />
                <div>
                  <strong className="block text-gray-900">Ground Clearance</strong>
                  <span className="text-gray-600">A towering 240mm of ground clearance ensures you never get stuck on rutted up-country roads.</span>
                </div>
              </li>
            </ul>
          </div>
          <div className="bg-gray-50 p-8 rounded-xl border border-gray-200">
            <h3 className="text-2xl font-bold mb-6 text-center">Accessories & Parts</h3>
            <p className="text-gray-600 mb-6 text-center">Customize your D-MAX directly at Edwin Kibira Isuzu Sales with genuine accessories that don't void your warranty.</p>
            <div className="grid grid-cols-2 gap-4 text-sm font-bold text-gray-800">
              <div className="bg-white p-3 text-center border rounded shadow-sm">Canopies & Tonneau Covers</div>
              <div className="bg-white p-3 text-center border rounded shadow-sm">Bull Bars & Nudge Bars</div>
              <div className="bg-white p-3 text-center border rounded shadow-sm">Snorkels & Off-road Kits</div>
              <div className="bg-white p-3 text-center border rounded shadow-sm">Bed Liners & Roll Bars</div>
            </div>
            <div className="mt-6 text-center">
              <Link href="/contact/" className="text-red-600 font-bold hover:underline">Enquire about genuine spare parts →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Comparisons */}
      <section id="comparisons" className="py-20 px-6 bg-gray-50 border-t border-gray-200 scroll-mt-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-black text-gray-900 mb-12 text-center">D-MAX Competitor Comparison</h2>
          <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
            <div className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">D-MAX vs Toyota Hilux</h3>
              <p className="text-gray-600 mb-4">
                Both are legendary pickups in Kenya. While the Hilux is renowned globally, the Isuzu D-MAX has distinct commercial advantages. The D-MAX utilizes an engine block derived directly from Isuzu's heavy-duty N-Series trucks, giving it unmatched longevity and low-end torque. Furthermore, the D-MAX often offers a slightly larger load box dimensions in the single cab format compared to the Hilux.
              </p>
              
              <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">D-MAX vs Ford Ranger</h3>
              <p className="text-gray-600 mb-4">
                The Ford Ranger leans heavily into passenger comfort and advanced tech features. However, for sheer durability, Total Cost of Ownership (TCO), and fuel economy in severe fleet applications, the Isuzu D-MAX remains the superior utilitarian choice. The D-MAX's simpler, over-engineered 3.0L turbo-diesel is preferred by mechanics across East Africa for its ease of maintenance.
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">D-MAX vs Mitsubishi L200 (Triton)</h3>
              <p className="text-gray-600 mb-4">
                The L200 is agile and capable, but the D-MAX generally provides a higher payload capacity and a vastly superior dealer network across rural Kenya. When you are 500km from Nairobi, finding genuine Isuzu parts and qualified technicians is significantly easier than for Mitsubishi.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Financing */}
      <section id="financing" className="py-24 px-6 max-w-7xl mx-auto scroll-mt-20 text-center">
        <h2 className="text-4xl font-black text-gray-900 mb-6">Finance Your Isuzu D-MAX</h2>
        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
          Through Edwin Kibira Isuzu Sales, access competitive Asset Finance options from leading Kenyan banks. Get up to 95% financing with flexible repayment periods of up to 60 months.
        </p>
        <div className="flex justify-center gap-4">
          <Link href="/loan-calculator/" className="bg-red-600 text-white font-bold py-4 px-10 rounded shadow-lg hover:bg-red-700 transition">
            Use Loan Calculator
          </Link>
          <Link href="/get-quote/" className="bg-white border-2 border-red-600 text-red-600 font-bold py-4 px-10 rounded shadow-lg hover:bg-gray-50 transition">
            Request Official Quote
          </Link>
        </div>
      </section>
    </div>
  );
}
