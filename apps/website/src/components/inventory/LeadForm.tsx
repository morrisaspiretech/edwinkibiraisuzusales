"use client";

import React, { useState } from "react";
import KenyaPhoneInput from "@/components/ui/KenyaPhoneInput";
import { Send, CheckCircle2, Loader2, User, MessageSquare } from "lucide-react";

interface LeadFormProps {
  vehicleId: string;
  vehicleName: string;
}

const LeadForm = ({ vehicleId, vehicleName }: LeadFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: `I'm interested in the ${vehicleName}. Please contact me.`,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          vehicleId,
          message: formData.message,
          source: "vehicle-lead-form",
        }),
      });
    } catch {
      // Fall back gracefully
    } finally {
      setIsSubmitting(false);
      setIsSuccess(true);
    }
  };

  if (isSuccess) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 text-center space-y-3">
        <div className="w-12 h-12 bg-[#15803d]/10 rounded-full flex items-center justify-center mx-auto text-[#15803d]">
          <CheckCircle2 size={24} />
        </div>
        <h3 className="text-sm font-black text-[#141414] uppercase">Request Received</h3>
        <p className="text-xs text-gray-600 font-medium">
          Our team will contact you shortly regarding the {vehicleName}.
        </p>
        <button
          onClick={() => setIsSuccess(false)}
          className="text-[10px] font-bold uppercase tracking-widest text-[#D62B2B] hover:underline transition-all pt-2"
        >
          Send Another
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
      <div className="mb-4">
        <h3 className="font-black text-[#141414] uppercase text-sm tracking-wide">Request More Info</h3>
        <p className="text-xs text-gray-600 mt-1">Leave your details and we will get back to you fast.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="space-y-1">
          <label className="text-[10px] font-black uppercase tracking-widest text-gray-600">Name</label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
            <input
              required
              type="text"
              placeholder="Your Name"
              value={formData.name}
              onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
              className="w-full bg-white border border-gray-200 py-2.5 pl-9 pr-3 rounded-lg text-sm font-medium focus:outline-none focus:border-[#D62B2B] transition-colors"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-black uppercase tracking-widest text-gray-600">Phone Number</label>
          <KenyaPhoneInput
            value={formData.phone}
            onChange={(val) => setFormData((prev) => ({ ...prev, phone: val }))}
          />
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-black uppercase tracking-widest text-gray-600">Message</label>
          <div className="relative">
            <MessageSquare className="absolute left-3 top-3 text-gray-400" size={14} />
            <textarea
              rows={2}
              value={formData.message}
              onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
              className="w-full bg-white border border-gray-200 py-2.5 pl-9 pr-3 rounded-lg text-xs font-medium focus:outline-none focus:border-[#D62B2B] transition-colors resize-none"
            />
          </div>
        </div>

        <button
          disabled={isSubmitting}
          className="w-full bg-[#D62B2B] hover:bg-[#b82222] text-white py-3 min-h-[44px] rounded-lg font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-colors mt-2 disabled:opacity-50"
        >
          {isSubmitting ? (
            <Loader2 className="animate-spin" size={14} />
          ) : (
            <>
              <Send size={14} /> Send Enquiry
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default LeadForm;
