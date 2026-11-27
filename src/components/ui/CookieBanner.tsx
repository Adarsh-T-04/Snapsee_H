"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Cookie, X } from "lucide-react";

export function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("snapsee_cookie_consent");
    if (!consent) {
      setShow(true);
    }
  }, []);

  const acceptConsent = () => {
    localStorage.setItem("snapsee_cookie_consent", "accepted");
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-6 left-6 right-6 sm:left-8 sm:right-auto sm:max-w-md z-50 animate-in slide-in-from-bottom duration-300">
      <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#B9A995]/40 shadow-[0_20px_45px_-15px_rgba(36,34,31,0.12)] flex flex-col gap-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2 text-[#C66A3D]">
            <Cookie size={16} />
            <span className="text-xs uppercase tracking-wider font-semibold text-[#24221F]">Privacy &amp; Experience</span>
          </div>
          <button
            onClick={() => setShow(false)}
            className="text-[#78726A] hover:text-[#24221F] transition-colors"
            aria-label="Close"
          >
            <X size={15} />
          </button>
        </div>
        <p className="text-xs text-[#5A5752] leading-relaxed font-light">
          We use minimal analytics to understand studio readership and refine your browsing experience. By continuing, you agree to our{" "}
          <Link href="/privacy" className="text-[#C66A3D] underline">
            Privacy Policy
          </Link>.
        </p>
        <div className="flex items-center justify-end gap-2 pt-1">
          <button
            onClick={acceptConsent}
            className="px-5 py-2 rounded-full bg-[#C66A3D] hover:bg-[#B25C31] text-xs font-semibold text-white shadow-sm transition-colors"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
