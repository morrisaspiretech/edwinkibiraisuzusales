"use client";

import React from "react";

interface KenyaPhoneInputProps {
  value: string;
  onChange: (fullPhone: string) => void;
  required?: boolean;
  id?: string;
  name?: string;
  placeholder?: string;
  className?: string;
  dark?: boolean;
}

/**
 * Strips leading +254, 254, or 0 from Kenyan mobile numbers so user only sees
 * the 9-digit local subscriber part (starting with 7 or 1) beside the +254 badge.
 */
function extractLocalDigits(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.startsWith("254")) {
    return digits.slice(3, 12);
  }
  if (digits.startsWith("0")) {
    return digits.slice(1, 10);
  }
  return digits.slice(0, 9);
}

export default function KenyaPhoneInput({
  value,
  onChange,
  required = true,
  id,
  name = "phone",
  placeholder = "712 345 678",
  className = "",
  dark = false,
}: KenyaPhoneInputProps) {
  const localDigits = extractLocalDigits(value);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const cleaned = extractLocalDigits(e.target.value);
    onChange(cleaned ? `+254${cleaned}` : "");
  };

  return (
    <div
      className={`flex items-stretch rounded-lg overflow-hidden border transition-colors focus-within:border-[#D62B2B] ${
        dark
          ? "border-white/20 bg-white/5 text-white"
          : "border-gray-200 bg-white text-[#1a1a1a]"
      } ${className}`}
    >
      <span
        className={`inline-flex items-center px-3 sm:px-3.5 text-xs sm:text-sm font-black tracking-wide select-none border-r ${
          dark
            ? "bg-white/10 text-white border-white/15"
            : "bg-gray-100 text-[#1a1a1a] border-gray-200"
        }`}
        aria-hidden="true"
      >
        +254
      </span>
      <input
        id={id}
        name={name}
        type="tel"
        inputMode="numeric"
        autoComplete="tel-national"
        required={required}
        value={localDigits}
        onChange={handleChange}
        pattern="^[17][0-9]{8}$"
        title="Enter 9 digits starting with 7 or 1 (e.g. 712345678)"
        maxLength={9}
        placeholder={placeholder}
        className={`w-full px-3.5 py-3 min-h-[46px] text-sm font-medium focus:outline-none bg-transparent ${
          dark ? "text-white placeholder:text-gray-400" : "text-[#1a1a1a] placeholder:text-gray-400"
        }`}
      />
    </div>
  );
}
