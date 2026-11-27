import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function TermsPage() {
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
              Legal Transparency
            </span>
            <h1 className="font-editorial text-4xl sm:text-5xl font-normal text-[#24221F] mt-2">
              Studio Terms &amp; Conditions
            </h1>
            <p className="text-xs text-[#78726A] mt-2 font-mono">
              Last updated: November 2026 • Snapsee Studio Pvt. Ltd.
            </p>
          </div>

          <div className="space-y-6 text-xs sm:text-sm text-[#5A5752] font-light leading-relaxed">
            <section className="space-y-2">
              <h2 className="font-editorial text-xl font-normal text-[#24221F]">1. Scope of Retainer &amp; Studio Services</h2>
              <p>
                Snapsee provides brand identity, editorial web design, digital product design, motion direction, and performance marketing services based on the specific deliverables outlined in your selected package or custom statement of work (SOW).
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-editorial text-xl font-normal text-[#24221F]">2. Direct Advertising Spend &amp; Accounts</h2>
              <p>
                Where media buying is included, all advertising spend across Meta, Google, LinkedIn, and other ad networks is paid directly by the Client to the respective platform providers. The Client retains 100% continuous ownership and administrative access to their advertising accounts, business managers, and pixel assets at all times.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-editorial text-xl font-normal text-[#24221F]">3. Retainer Fees &amp; GST Compliance</h2>
              <p>
                Studio retainer and project fees are billed as agreed in your proposal. Applicable Goods and Services Tax (GST at 18%) is levied on invoices in accordance with Government regulations. Complete GST tax invoices are dispatched upon receipt of fee clearance.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-editorial text-xl font-normal text-[#24221F]">4. Confidentiality &amp; Proprietary Data (NDA)</h2>
              <p>
                Snapsee maintains strict confidentiality regarding the Client&apos;s trade secrets, unit margins, customer lists, and strategic roadmaps. Neither party shall disclose proprietary information without prior written consent.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-editorial text-xl font-normal text-[#24221F]">5. Intellectual Property &amp; Creative Ownership</h2>
              <p>
                Upon receipt of full payment for the applicable billing period, all custom brand assets, typography licenses, design systems, and custom website code created specifically for the Client become the exclusive property of the Client.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-editorial text-xl font-normal text-[#24221F]">6. Performance &amp; Guarantees Disclaimer</h2>
              <p>
                While Snapsee employs rigorous creative and technical frameworks, digital outcomes are influenced by third-party platform updates, market competition, seasonality, and Client product-market fit. Studio fees cover professional design, engineering, and strategic labor.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
