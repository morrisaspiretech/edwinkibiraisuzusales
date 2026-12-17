"use client";

import React, { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import KenyaPhoneInput from "@/components/ui/KenyaPhoneInput";
import GoogleMapFacade from "@/components/home/GoogleMapFacade";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, CheckCircle2, ChevronRight, ArrowUpRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";

const WHATSAPP_NUMBER = "254768351483";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Isuzu Vehicle Inquiry",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        message: `[CONTACT FORM - ${formData.subject}]\n${formData.message}`,
        source: "contact-form",
      }),
    }).catch((err) => console.error("Contact lead save error:", err));

    const lines = [
      `New Inquiry — Edwin Kibirai Isuzu Website`,
      ``,
      `Subject: ${formData.subject}`,
      `Name: ${formData.name}`,
      `Phone: ${formData.phone}`,
      formData.email ? `Email: ${formData.email}` : null,
      ``,
      `Message:`,
      formData.message,
    ]
      .filter((line) => line !== null)
      .join("\n");

    const waUrl = buildWhatsAppUrl({
      message: lines,
      pagePath: "/contact/",
    });

    window.open(waUrl, "_blank");

    setIsSubmitting(false);
    setIsSuccess(true);
  };

  return (
    <main className="min-h-screen bg-[#f8f9fa] flex flex-col">
      <Navbar />

      {/* ── Page Header (flush beneath sticky navbar) ── */}
      <section className="bg-[#141414] text-white py-10 sm:py-12 px-4 sm:px-6 border-b-4 border-[#D62B2B]">
        <div className="max-w-6xl mx-auto">
          <nav className="flex items-center gap-2 text-[10px] font-bold uppercase text-gray-300 tracking-widest mb-3">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight size={12} className="text-gray-500" />
            <span className="text-[#D62B2B]">Contact Us</span>
          </nav>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight">
            Contact <span className="text-[#D62B2B]">Edwin Kibirai Isuzu Sales</span>
          </h1>
          <p className="text-gray-300 text-sm sm:text-base mt-2 max-w-2xl">
            Visit our Enterprise Road Nairobi showroom, call our direct sales desk, or request a proforma invoice &amp; financing quote via WhatsApp.
          </p>
        </div>
      </section>

      {/* ── Main Content Container ── */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 w-full space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Column: Clean Showroom Contact Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-gray-200 rounded-xl p-6 sm:p-7 shadow-sm space-y-5">
              <div className="border-b border-gray-100 pb-4">
                <span className="text-[10px] font-black uppercase tracking-widest text-[#D62B2B]">Authorized Dealer Desk</span>
                <h2 className="text-xl font-black text-[#141414] uppercase tracking-tight mt-0.5">
                  Showroom &amp; Office
                </h2>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3.5 pb-4 border-b border-gray-100">
                  <div className="w-10 h-10 rounded-lg bg-[#141414] text-white flex items-center justify-center flex-shrink-0">
                    <MapPin size={17} strokeWidth={2} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase text-gray-500 tracking-wider">Physical Showroom</p>
                    <p className="font-bold text-[#141414] mt-0.5">Edwin Kibirai Isuzu Sales (CFG Ltd)</p>
                    <p className="text-xs text-gray-600 mt-0.5">Road A, Off Enterprise Road, Industrial Area, Nairobi</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pb-4 border-b border-gray-100">
                  <div className="w-10 h-10 rounded-lg bg-[#D62B2B] text-white flex items-center justify-center flex-shrink-0">
                    <Phone size={17} strokeWidth={2} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase text-gray-500 tracking-wider">Direct Sales Line</p>
                    <a href="tel:+254768351483" className="font-black text-base text-[#141414] hover:text-[#D62B2B] transition-colors block mt-0.5">
                      +254 768 351 483
                    </a>
                    <p className="text-xs text-gray-500">or 0768 351 483</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pb-4 border-b border-gray-100">
                  <div className="w-10 h-10 rounded-lg bg-[#15803d] text-white flex items-center justify-center flex-shrink-0">
                    <FaWhatsapp size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase text-gray-500 tracking-wider">WhatsApp Desk</p>
                    <a
                      href={buildWhatsAppUrl({
                        message: "Hi Edwin, I am reaching out from the Edwin Kibira Isuzu Sales Contact page.",
                        pagePath: "/contact/",
                      })}
                      target="_blank"
                      rel="noreferrer"
                      className="font-bold text-sm text-[#15803d] hover:underline inline-flex items-center gap-1 mt-0.5"
                    >
                      +254 768 351 483 (Instant Chat) <ArrowUpRight size={13} />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pb-4 border-b border-gray-100">
                  <div className="w-10 h-10 rounded-lg bg-gray-100 border border-gray-200 text-[#141414] flex items-center justify-center flex-shrink-0">
                    <Mail size={17} strokeWidth={2} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase text-gray-500 tracking-wider">Official Email</p>
                    <a href="mailto:edwin@cfg.co.ke" className="font-bold text-[#141414] hover:text-[#D62B2B] transition-colors block mt-0.5">
                      edwin@cfg.co.ke
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-gray-100 border border-gray-200 text-[#141414] flex items-center justify-center flex-shrink-0">
                    <Clock size={17} strokeWidth={2} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase text-gray-500 tracking-wider">Opening Hours</p>
                    <p className="text-xs text-[#141414] font-bold mt-0.5">Monday – Friday: 8:00 AM – 6:00 PM</p>
                    <p className="text-xs text-gray-600 font-semibold mt-0.5">Saturday: 9:00 AM – 4:00 PM · Closed Sundays</p>
                  </div>
                </div>
              </div>
            </div>

            <GoogleMapFacade />
          </div>

          {/* Right Column: Clean Contact Form → WhatsApp */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-gray-200 border-t-4 border-t-[#D62B2B] rounded-xl p-6 sm:p-8 shadow-sm">
              {isSuccess ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-14 h-14 bg-[#15803d] text-white flex items-center justify-center mx-auto rounded-full">
                    <CheckCircle2 size={28} />
                  </div>
                  <h2 className="text-2xl font-black text-[#141414] uppercase">WhatsApp Opened</h2>
                  <p className="text-sm text-gray-600 max-w-md mx-auto">
                    Your enquiry was prepared in WhatsApp. Tap <strong>Send</strong> inside WhatsApp to speak directly with Edwin.
                  </p>
                  <button
                    onClick={() => { setIsSuccess(false); setFormData({ name: "", email: "", phone: "", subject: "Isuzu Vehicle Inquiry", message: "" }); }}
                    className="text-[#D62B2B] font-bold uppercase text-xs hover:underline tracking-widest pt-3 block mx-auto"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="border-b border-gray-100 pb-4">
                    <h2 className="text-xl font-black text-[#141414] uppercase tracking-tight">
                      Send Us a Message
                    </h2>
                    <p className="text-xs text-gray-600 mt-1">
                      Submit your inquiry below — we open it directly in WhatsApp and save your request for follow-up.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-[11px] font-black uppercase tracking-wider text-gray-700">Your Name *</label>
                      <input
                        required
                        type="text"
                        placeholder="e.g. Samuel Kamau"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full border border-gray-200 rounded-lg px-3.5 py-3 min-h-[46px] text-sm font-medium focus:outline-none focus:border-[#D62B2B] transition-colors bg-white"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-[11px] font-black uppercase tracking-wider text-gray-700">Phone Number *</label>
                      <KenyaPhoneInput
                        value={formData.phone}
                        onChange={(val) => setFormData({ ...formData, phone: val })}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-[11px] font-black uppercase tracking-wider text-gray-700">Email Address (Optional)</label>
                      <input
                        type="email"
                        placeholder="name@company.co.ke"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full border border-gray-200 rounded-lg px-3.5 py-3 min-h-[46px] text-sm font-medium focus:outline-none focus:border-[#D62B2B] transition-colors bg-white"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-[11px] font-black uppercase tracking-wider text-gray-700">Inquiry Subject</label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full border border-gray-200 rounded-lg px-3.5 py-3 min-h-[46px] text-sm font-medium focus:outline-none focus:border-[#D62B2B] transition-colors bg-white"
                      >
                        <option value="Isuzu Vehicle Inquiry">Isuzu Vehicle Inquiry</option>
                        <option value="Proforma Invoice & Bank Financing">Proforma Invoice &amp; Bank Financing</option>
                        <option value="Test Drive Booking">Test Drive Booking</option>
                        <option value="Fleet / Business Purchase">Fleet / Business Purchase</option>
                        <option value="Body Building & Fabrication">Body Building &amp; Fabrication</option>
                        <option value="Parts & After-Sales Service">Parts &amp; After-Sales Service</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-black uppercase tracking-wider text-gray-700">Your Message *</label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Tell us the Isuzu model, preferred body configuration, or delivery county..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full border border-gray-200 rounded-lg px-3.5 py-3 text-sm font-medium focus:outline-none focus:border-[#D62B2B] transition-colors resize-none bg-white"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#15803d] hover:bg-[#166534] text-white py-4 min-h-[48px] rounded-lg font-black uppercase tracking-widest text-xs sm:text-sm transition-colors flex items-center justify-center gap-2.5 disabled:opacity-50"
                  >
                    <FaWhatsapp size={18} />
                    {isSubmitting ? "Opening WhatsApp..." : "Send Message via WhatsApp"}
                  </button>
                  <p className="text-center text-xs text-gray-500">
                    Clicking send opens WhatsApp with your details pre-filled for an immediate dealer response.
                  </p>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
