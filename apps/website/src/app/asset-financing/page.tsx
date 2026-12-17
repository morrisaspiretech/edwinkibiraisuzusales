import { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { FaLandmark, FaCalculator, FaCircleCheck, FaWhatsapp, FaPhone, FaArrowRight } from "react-icons/fa6";

export const metadata: Metadata = {
  title: "Isuzu Asset Financing Kenya (Up to 100% Bank Loan) | Edwin Kibirai",
  description:
    "Finance a brand-new Isuzu truck, D-Max pickup, school bus or mu-X SUV in Kenya with 0%–20% deposit and up to 72 months repayment. Partnered with Co-op Bank, KCB, Equity, NCBA & Stanbic.",
  keywords: [
    "Isuzu asset financing Kenya",
    "Isuzu truck loan Kenya",
    "buy Isuzu 100 bank financing Kenya",
    "Isuzu D-Max financing Kenya",
    "Isuzu school bus loan Kenya",
    "Co-op Bank Isuzu asset finance",
    "NCBA Isuzu asset financing",
  ],
  alternates: {
    canonical: "https://www.edwinkibiraisuzusales.co.ke/asset-financing/",
  },
  openGraph: {
    title: "Isuzu Asset Financing Kenya | Up to 100% Bank & SACCO Loans",
    description:
      "Fast 48–72 hour bank approval for Isuzu trucks, pickups, and buses across Kenya with 0%–10% deposit terms.",
    url: "https://www.edwinkibiraisuzusales.co.ke/asset-financing/",
    type: "website",
    locale: "en_KE",
    images: [{ url: "/vehicles/dmax-double.webp", alt: "Isuzu Asset Financing Kenya" }],
  },
};

export default function AssetFinancingPage() {
  const banks = [
    { name: "Co-operative Bank", highlight: "Up to 95%–100% for Saccos, Schools & Businesses" },
    { name: "NCBA Bank", highlight: "Vehicle Asset Finance up to 60–72 Months" },
    { name: "Equity Bank", highlight: "Fast SME & Agribusiness Asset Loans" },
    { name: "KCB Bank", highlight: "Commercial Fleet, Tippers & School Bus Finance" },
    { name: "Stanbic Bank", highlight: "Corporate & Executive D-Max / mu-X Packages" },
    { name: "Family Bank & Major SACCOs", highlight: "PSV Matatu & Regional Transport Operators" },
  ];

  const requirements = [
    {
      buyer: "Registered Companies & SMEs",
      docs: [
        "Certificate of Incorporation & CR12",
        "KRA PIN & valid Tax Compliance Certificate",
        "6–12 months audited / certified bank statements",
        "Directors' National IDs & KRA PINs",
        "Stamped Proforma Invoice from Edwin Kibirai Isuzu Sales",
      ],
    },
    {
      buyer: "Schools & Institutions (Buses)",
      docs: [
        "Ministry of Education Registration Certificate",
        "Board of Management (BOM) minutes approving purchase",
        "12 months school bank account statements",
        "Fee collection schedule (supports termly seasonal repayments)",
        "Proforma Invoice including NTSA yellow body specs",
      ],
    },
    {
      buyer: "Salaried Individuals & Solopreneurs",
      docs: [
        "National ID & KRA PIN certificate",
        "Latest 3 months payslips & employment letter (or M-Pesa/bank 6-month statements)",
        "6 months certified bank statements",
        "Stamped Dealer Proforma Invoice",
      ],
    },
  ];

  const faqs = [
    {
      q: "Can I get 100% asset financing for an Isuzu truck or D-Max in Kenya?",
      a: "Yes. Established SMEs, schools, NGOs, corporates, and strong banking-history customers qualify for up to 95%–100% financing (0% to 10% deposit) through our partner Kenyan banks.",
    },
    {
      q: "Does asset financing cover truck body building and bus fabrication?",
      a: "Yes. We issue a combined turnkey proforma invoice covering the chassis, certified body fabrication (tipper, box body, cold room, or PSV/school bus), comprehensive insurance, and tracking so the bank finances the complete road-ready asset.",
    },
    {
      q: "How long does Isuzu bank financing approval take?",
      a: "Once your documents and our stamped proforma invoice are submitted to your preferred relationship manager, credit appraisal typically takes 48 to 72 working hours.",
    },
    {
      q: "What is the maximum repayment period?",
      a: "Depending on the bank and vehicle model, repayment tenures run from 12 months up to 60–72 months, with optional seasonal/termly payment holidays for schools and agricultural operators.",
    },
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <main className="min-h-screen bg-white text-[#1a1a1a] font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Navbar />

      <section className="bg-[#141414] text-white py-10 sm:py-12 px-4 sm:px-8 border-b-4 border-[#D62B2B]">
        <div className="max-w-7xl mx-auto">
          <span className="inline-block bg-[#D62B2B] text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 mb-4">
            48–72 Hour Approval · All Major Kenyan Banks
          </span>
          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight mb-4 leading-tight">
            Isuzu Asset Financing <span className="text-white border-b-4 border-[#D62B2B]">in Kenya</span>
          </h1>
          <p className="text-gray-200 text-base sm:text-lg max-w-3xl leading-relaxed mb-8">
            Grow your transport fleet, school bus operation, or construction business without tying up working capital. Access up to 100% bank asset financing across Kenya with same-day stamped proforma invoices from Edwin Kibirai Isuzu Sales.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/loan-calculator/" className="inline-flex items-center gap-2 bg-[#D62B2B] hover:bg-[#b82222] text-white px-6 py-3.5 font-black text-xs uppercase tracking-widest">
              <FaCalculator size={13} /> Open Loan Calculator
            </Link>
            <Link href="/get-quote/" className="inline-flex items-center gap-2 bg-white text-[#1a1a1a] hover:bg-gray-100 px-6 py-3.5 font-black text-xs uppercase tracking-widest">
              Request Proforma Invoice <FaArrowRight size={12} />
            </Link>
            <a
              href={buildWhatsAppUrl({
                message: "Hi Edwin, I would like assistance with Isuzu bank asset financing in Kenya.",
                pagePath: "/asset-financing/",
              })}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#15803d] hover:bg-[#166534] text-white px-6 py-3.5 font-black text-xs uppercase tracking-widest"
            >
              <FaWhatsapp size={15} /> WhatsApp Financing Desk
            </a>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-14 space-y-14">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black uppercase mb-6">Approved Banking &amp; SACCO Partners</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {banks.map((b, i) => (
              <div key={b.name} className="bg-white border border-gray-200 border-t-4 border-t-[#D62B2B] rounded-xl p-6 shadow-sm">
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-500 block mb-2">
                  PARTNER BANK 0{i + 1}
                </span>
                <h3 className="font-black text-lg uppercase text-[#141414] mb-1.5">{b.name}</h3>
                <p className="text-sm text-gray-600">{b.highlight}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-2xl sm:text-3xl font-black uppercase mb-6">Required Documents Checklist</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {requirements.map((req) => (
              <div key={req.buyer} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                <h3 className="font-black text-base uppercase text-[#D62B2B] mb-4">{req.buyer}</h3>
                <ul className="space-y-2.5 text-sm text-gray-700">
                  {req.docs.map((d) => (
                    <li key={d} className="flex items-start gap-2.5">
                      <FaCircleCheck className="text-[#15803d] mt-1 flex-shrink-0" size={14} />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-black uppercase mb-6">Financing FAQs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="bg-gray-50 border border-gray-200 rounded-lg p-5">
                <h3 className="font-black text-base mb-2">{faq.q}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#1a1a1a] text-white rounded-xl p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-black uppercase mb-1">Start Your Financing Application Today</h2>
            <p className="text-gray-300 text-sm">Check 2026 vehicle prices or call 0768 351 483 for direct bank relationship support.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/isuzu-prices-kenya/" className="inline-flex items-center gap-2 bg-[#D62B2B] hover:bg-[#b82222] text-white px-6 py-3.5 font-black text-xs uppercase tracking-widest rounded">
              View 2026 Price List <FaArrowRight size={12} />
            </Link>
            <a href="tel:0768351483" className="inline-flex items-center gap-2 border border-white/30 hover:bg-white hover:text-black text-white px-6 py-3.5 font-black text-xs uppercase tracking-widest rounded transition-colors">
              <FaPhone size={13} /> 0768 351 483
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
