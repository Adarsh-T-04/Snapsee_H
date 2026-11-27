import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function PrivacyPage() {
  return (
    <div className="pt-28 pb-24 bg-[#F5F0E7] min-h-screen text-[#24221F]">
      <div className="max-w-4xl mx-auto px-6 sm:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-[#78726A] hover:text-[#24221F] mb-8 transition-colors"
        >
          <ArrowLeft size={14} className="text-[#C66A3D]" /> Back to Studio
        </Link>

        <div className="rounded-[32px] p-8 sm:p-14 bg-[#FFFFFF] border border-[#B9A995]/30 space-y-8 shadow-[0_15px_45px_-15px_rgba(36,34,31,0.06)]">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C66A3D]">
              Data Privacy &amp; Security
            </span>
            <h1 className="font-editorial text-4xl sm:text-5xl font-normal text-[#24221F] mt-2">
              Privacy Policy
            </h1>
            <p className="text-xs text-[#78726A] mt-2 font-mono">
              Compliant with DPDP Act 2023 &amp; Global Privacy Standards • Snapsee Studio
            </p>
          </div>

          <div className="space-y-6 text-xs sm:text-sm text-[#5A5752] font-light leading-relaxed">
            <section className="space-y-2">
              <h2 className="font-editorial text-xl font-normal text-[#24221F]">1. Information We Collect</h2>
              <p>
                When you submit an enquiry on our website or communicate with us, we collect information including your name, company name, email address, phone number, website URL, estimated budgets, and project specifications.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-editorial text-xl font-normal text-[#24221F]">2. How We Use Your Data</h2>
              <p>
                Your information is used strictly to prepare tailored design and strategy proposals, schedule consultations, and provide agreed studio services. We never sell, rent, or monetize your contact or business data to third-party brokers.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-editorial text-xl font-normal text-[#24221F]">3. Cookies &amp; Pixel Tracking</h2>
              <p>
                We utilize standard analytical cookies (Google Analytics 4) and conversion pixels to understand traffic patterns and improve your browsing experience. You may disable cookies via your browser settings at any time.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-editorial text-xl font-normal text-[#24221F]">4. Data Storage &amp; Encryption</h2>
              <p>
                All enquiry records are stored in secure, encrypted databases with role-based access limits. Only authorized studio directors and account managers can review lead details.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-editorial text-xl font-normal text-[#24221F]">5. Your Data Rights</h2>
              <p>
                You may request access to, correction of, or permanent deletion of your enquiry data at any time by sending an email to <a href="mailto:snapsee@snapseeh.site" className="text-[#C66A3D] underline">snapsee@snapseeh.site</a>.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
