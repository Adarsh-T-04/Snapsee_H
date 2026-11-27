import React from "react";
import Link from "next/link";
import { Check, ArrowRight, Flame, Sparkles, Info } from "lucide-react";
import { initialPricingPlans } from "@/lib/data-store";
import { formatCurrency } from "@/lib/utils";

export function PricingTeaser() {
  return (
    <section className="py-24 bg-[#080808] relative overflow-hidden border-t border-white/[0.06]" id="pricing">
      {/* Background radial glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#D10D0D]/10 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#FF2418]/30 bg-[#FF2418]/[0.08] mb-4">
            <Flame size={13} className="text-[#FF2418] fill-[#FF2418]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF6B24]">
              Transparent Retainers
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            Scalable Monthly Packages <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF2418] via-[#FF6B24] to-white">
              Engineered For Measurable Growth
            </span>
          </h2>

          <p className="mt-4 text-base text-[#B5B5B5]">
            No long lock-ins. No hidden agency commissions. Clear deliverables, weekly creative testing, and ruthless performance optimization.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {initialPricingPlans.map((plan) => {
            const isPopular = plan.isPopular;
            return (
              <div
                key={plan.id}
                className={`relative rounded-3xl p-8 sm:p-9 flex flex-col justify-between transition-all duration-300 ${
                  isPopular
                    ? "bg-[#151515] border-2 border-[#FF2418] shadow-[0_0_50px_rgba(255,36,24,0.25)] lg:-translate-y-3"
                    : "bg-[#121212] border border-white/[0.08] hover:border-white/[0.2]"
                }`}
              >
                {/* Popular Badge */}
                {isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-[#FF2418] to-[#FF6B24] text-white text-[11px] font-black uppercase tracking-wider shadow-lg shadow-[#FF2418]/40 flex items-center gap-1.5 whitespace-nowrap">
                    <Sparkles size={12} /> Most Popular Choice
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-display text-2xl font-bold text-white">{plan.name}</h3>
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/[0.05] text-[#B5B5B5]">
                      {plan.billingCycle}
                    </span>
                  </div>

                  <p className="text-xs text-[#B5B5B5] mb-6 min-h-[36px]">
                    {plan.tagline}
                  </p>

                  <div className="flex items-baseline gap-1.5 mb-7 pb-7 border-b border-white/[0.08]">
                    <span className="font-display text-4xl sm:text-5xl font-black text-white">
                      {formatCurrency(plan.price)}
                    </span>
                    <span className="text-xs text-[#B5B5B5]">/ month</span>
                  </div>

                  <div className="space-y-3 mb-8">
                    <div className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold mb-3">
                      Package Deliverables:
                    </div>
                    {plan.features.slice(0, 7).map((feat, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs">
                        <div
                          className={`mt-0.5 rounded-full p-0.5 shrink-0 ${
                            feat.isIncluded
                              ? "text-white bg-[#FF2418]"
                              : "text-zinc-600 bg-zinc-800"
                          }`}
                        >
                          <Check size={11} />
                        </div>
                        <span
                          className={feat.isIncluded ? "text-[#E4E4E7]" : "text-zinc-600 line-through"}
                        >
                          {feat.featureText}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <Link
                    href={`/contact?plan=${encodeURIComponent(plan.name)}`}
                    className={`w-full py-4 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
                      isPopular
                        ? "bg-gradient-to-r from-[#FF2418] to-[#FF6B24] text-white shadow-lg shadow-[#FF2418]/30 hover:scale-[1.02] active:scale-95"
                        : "bg-white/[0.06] text-white hover:bg-white/[0.12] border border-white/[0.08]"
                    }`}
                  >
                    <span>{isPopular ? "Select Growth Plan" : plan.name === "Starter Plan" ? "Get Started" : "Select Premium"}</span>
                    <ArrowRight size={14} className={isPopular ? "text-white" : "text-[#FF2418]"} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pricing Terms Notice */}
        <div className="mt-12 p-6 rounded-2xl bg-[#151515] border border-white/[0.08] flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-[#B5B5B5]">
          <div className="space-y-1.5 text-left">
            <div className="flex items-center gap-2 text-white font-bold">
              <Info size={15} className="text-[#FF2418]" />
              <span>Transparent Billing &amp; Terms:</span>
            </div>
            <p>
              • Advertising media spend is paid directly by you to Meta &amp; Google using your own card.
              <br />
              • GST (18%) is extra where applicable. Custom development &amp; studio video productions quoted separately.
            </p>
          </div>

          <Link
            href="/pricing"
            className="px-6 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.08] text-white font-bold text-xs uppercase tracking-wider shrink-0 flex items-center gap-2 transition-colors"
          >
            <span>Full Feature Comparison</span>
            <ArrowRight size={14} className="text-[#FF2418]" />
          </Link>
        </div>

      </div>
    </section>
  );
}
