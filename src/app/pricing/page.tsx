"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, X, ArrowUpRight, AlertCircle, Calculator } from "lucide-react";
import { initialPricingPlans } from "@/lib/data-store";
import { formatCurrency } from "@/lib/utils";

export default function PricingPage() {
  const [customPosts, setCustomPosts] = useState(12);
  const [customReels, setCustomReels] = useState(6);
  const [includeMetaAds, setIncludeMetaAds] = useState(true);
  const [includeGoogleAds, setIncludeGoogleAds] = useState(false);
  const [includeOutbound, setIncludeOutbound] = useState(false);

  const estimatedCustomCost = 
    (customPosts * 700) + 
    (customReels * 1200) + 
    (includeMetaAds ? 9000 : 0) + 
    (includeGoogleAds ? 12000 : 0) + 
    (includeOutbound ? 14000 : 0);

  const comparisonFeatures = [
    { title: "Monthly Social Media Posts", starter: "8 Posts", growth: "12 Posts", premium: "20 Studio Posts" },
    { title: "Instagram Reels & Shorts", starter: "4 Reels", growth: "8 Reels", premium: "12 Viral Reels" },
    { title: "Social Platforms Managed", starter: "1-2 Accounts", growth: "Up to 3 Accounts", premium: "Omnichannel (All Platforms)" },
    { title: "Monthly Content Calendar & Strategy", starter: true, growth: true, premium: true },
    { title: "Meta Ads Management (Facebook & IG)", starter: false, growth: true, premium: true },
    { title: "Server-Side Conversions API (CAPI)", starter: false, growth: true, premium: true },
    { title: "Google Ads (Search, YouTube & PMax)", starter: false, growth: false, premium: true },
    { title: "Cold Email & B2B Lead Pipelines", starter: false, growth: false, premium: true },
    { title: "Lead Generation & CRM Webhooks", starter: false, growth: "Standard Forms", premium: "Advanced Automated Funnel" },
    { title: "Creative Graphic Design & Brand Polish", starter: "Basic", growth: "Advanced", premium: "Dedicated Creative Squad" },
    { title: "Conversion Rate Optimization (CRO)", starter: false, growth: false, premium: true },
    { title: "Performance Reporting", starter: "Monthly PDF", growth: "Bi-Weekly Calls", premium: "Real-time 24/7 Live Dashboard" },
    { title: "Direct Communication & Strategy Calls", starter: "Email Support", growth: "Bi-Weekly Sync", premium: "Dedicated Slack Channel" },
  ];

  return (
    <div className="pt-28 pb-24 bg-[#F5F0E7] min-h-screen text-[#24221F]">
      
      {/* Page Header */}
      <section className="relative py-16 sm:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C66A3D]" />
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#78726A]">
              Studio Retainers
            </span>
          </div>

          <h1 className="font-editorial text-5xl sm:text-7xl lg:text-8xl font-normal tracking-tight text-[#24221F] max-w-4xl leading-[1.02]">
            Transparent investment. <br />
            <span className="font-editorial italic font-normal text-[#C66A3D]">Measured craft</span>.
          </h1>

          <p className="mt-6 text-base sm:text-lg text-[#5A5752] font-light max-w-2xl leading-relaxed">
            Clear, structured monthly engagements designed to elevate your brand presence and scale customer acquisition without hidden fees.
          </p>
        </div>
      </section>

      {/* 3 Main Pricing Cards */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 mt-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {initialPricingPlans.map((plan) => {
            const isPopular = plan.isPopular;
            return (
              <div
                key={plan.id}
                id={plan.slug}
                className={`relative rounded-[32px] p-8 sm:p-10 flex flex-col justify-between transition-all duration-300 ${
                  isPopular
                    ? "bg-[#FFFFFF] border-2 border-[#C66A3D] shadow-[0_25px_60px_-15px_rgba(198,106,61,0.18)] lg:-translate-y-2"
                    : "bg-[#FFFFFF] border border-[#B9A995]/30 shadow-[0_15px_40px_-15px_rgba(36,34,31,0.05)]"
                }`}
              >
                {isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#C66A3D] text-white text-[10px] font-semibold uppercase tracking-[0.16em] shadow-sm whitespace-nowrap">
                    Recommended Studio Tier
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="font-editorial text-3xl font-normal text-[#24221F]">{plan.name}</h2>
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#F5F0E7] text-[#78726A]">
                      {plan.billingCycle}
                    </span>
                  </div>

                  <div className="text-xs font-medium text-[#C66A3D] mb-4">
                    For: {plan.targetAudience}
                  </div>

                  <p className="text-xs text-[#5A5752] font-light mb-8 min-h-[42px] leading-relaxed">
                    {plan.tagline}
                  </p>

                  <div className="flex items-baseline gap-1.5 mb-8 pb-8 border-b border-[#B9A995]/20">
                    <span className="font-editorial text-5xl font-normal text-[#24221F]">
                      {formatCurrency(plan.price)}
                    </span>
                    <span className="text-xs text-[#78726A]">/ month</span>
                  </div>

                  <div className="space-y-3 mb-10">
                    <div className="text-[10px] uppercase tracking-[0.18em] text-[#78726A] font-semibold mb-4">
                      Inclusions:
                    </div>
                    {plan.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-3 text-xs leading-relaxed">
                        <div
                          className={`mt-0.5 rounded-full p-0.5 shrink-0 ${
                            feat.isIncluded
                              ? "text-white bg-[#C66A3D]"
                              : "text-[#B9A995] bg-[#F5F0E7]"
                          }`}
                        >
                          {feat.isIncluded ? <Check size={10} /> : <X size={10} />}
                        </div>
                        <span className={feat.isIncluded ? "text-[#24221F]" : "text-[#B9A995] line-through"}>
                          {feat.featureText}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <Link
                    href={`/contact?plan=${encodeURIComponent(plan.name)}`}
                    className={`w-full py-4 rounded-full font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
                      isPopular
                        ? "bg-[#C66A3D] hover:bg-[#B25C31] text-white shadow-[0_6px_20px_rgba(198,106,61,0.25)]"
                        : "bg-[#F5F0E7] hover:bg-[#E8DDCB] text-[#24221F] border border-[#B9A995]/30"
                    }`}
                  >
                    <span>
                      {plan.name === "Starter Plan" 
                        ? "Select Starter" 
                        : plan.name === "Growth Plan" 
                        ? "Select Growth" 
                        : "Select Premium"}
                    </span>
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Billing & Transparency Notes */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 mt-16">
        <div className="rounded-[28px] bg-[#FFFFFF] p-8 border border-[#B9A995]/30 shadow-[0_10px_30px_-10px_rgba(36,34,31,0.05)]">
          <div className="flex items-center gap-2.5 text-sm font-semibold text-[#24221F] mb-5">
            <AlertCircle size={18} className="text-[#C66A3D]" />
            <span>Billing Transparency &amp; Engagement Notes</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 text-xs text-[#5A5752]">
            <div className="p-4 rounded-2xl bg-[#F5F0E7]/70 border border-[#B9A995]/20 space-y-1.5">
              <span className="font-semibold text-[#24221F] block">1. Direct Ad Spend</span>
              <p className="font-light leading-relaxed">
                Media budgets are billed directly to your company card by Meta &amp; Google for 100% transparency.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#F5F0E7]/70 border border-[#B9A995]/20 space-y-1.5">
              <span className="font-semibold text-[#24221F] block">2. Applicable GST</span>
              <p className="font-light leading-relaxed">
                Government GST (18%) is applied to studio retainer invoices where applicable, with full tax input credits.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#F5F0E7]/70 border border-[#B9A995]/20 space-y-1.5">
              <span className="font-semibold text-[#24221F] block">3. Bespoke Projects</span>
              <p className="font-light leading-relaxed">
                Full custom brand systems, editorial websites, and film productions are scoped per project.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#F5F0E7]/70 border border-[#B9A995]/20 space-y-1.5">
              <span className="font-semibold text-[#24221F] block">4. Custom Retainers</span>
              <p className="font-light leading-relaxed">
                We tailor retainers seamlessly for multi-channel outbound or dedicated design squads.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Matrix */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 mt-24" id="compare">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C66A3D]">
            Side-by-Side Comparison
          </span>
          <h2 className="font-editorial text-3xl sm:text-5xl font-normal text-[#24221F] tracking-tight mt-2">
            Package Matrix
          </h2>
        </div>

        <div className="rounded-[28px] overflow-x-auto bg-[#FFFFFF] border border-[#B9A995]/30 shadow-[0_15px_40px_-15px_rgba(36,34,31,0.06)]">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[#B9A995]/25 bg-[#F5F0E7]/60">
                <th className="p-5 font-semibold text-[#24221F] w-2/5">Capabilities &amp; Deliverables</th>
                <th className="p-5 font-semibold text-[#78726A] text-center w-1/5">Starter (₹9,999)</th>
                <th className="p-5 font-semibold text-[#C66A3D] text-center w-1/5">Growth (₹19,999)</th>
                <th className="p-5 font-semibold text-[#24221F] text-center w-1/5">Premium (₹39,999)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#B9A995]/20 text-[#5A5752]">
              {comparisonFeatures.map((row, idx) => (
                <tr key={idx} className="hover:bg-[#F5F0E7]/40 transition-colors">
                  <td className="p-5 font-medium text-[#24221F]">{row.title}</td>

                  <td className="p-5 text-center font-light">
                    {typeof row.starter === "boolean" ? (
                      row.starter ? <Check size={15} className="text-[#C66A3D] mx-auto" /> : <X size={15} className="text-[#B9A995] mx-auto" />
                    ) : (
                      <span>{row.starter}</span>
                    )}
                  </td>

                  <td className="p-5 text-center font-medium text-[#24221F]">
                    {typeof row.growth === "boolean" ? (
                      row.growth ? <Check size={15} className="text-[#C66A3D] mx-auto" /> : <X size={15} className="text-[#B9A995] mx-auto" />
                    ) : (
                      <span>{row.growth}</span>
                    )}
                  </td>

                  <td className="p-5 text-center font-medium text-[#24221F]">
                    {typeof row.premium === "boolean" ? (
                      row.premium ? <Check size={15} className="text-[#C66A3D] mx-auto" /> : <X size={15} className="text-[#B9A995] mx-auto" />
                    ) : (
                      <span>{row.premium}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Custom Scope Estimator */}
      <section className="max-w-4xl mx-auto px-6 sm:px-8 mt-24">
        <div className="rounded-[32px] p-8 sm:p-12 bg-[#FFFFFF] border border-[#B9A995]/30 shadow-[0_20px_50px_-15px_rgba(36,34,31,0.06)]">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#C66A3D] mb-2">
            <Calculator size={15} /> Custom Scope Estimator
          </div>
          <h2 className="font-editorial text-3xl sm:text-4xl font-normal text-[#24221F]">
            Tailor a custom engagement
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#5A5752] font-light">
            Adjust deliverables below to estimate a monthly studio retainer.
          </p>

          <div className="mt-8 space-y-6">
            <div>
              <div className="flex justify-between text-xs font-medium text-[#24221F] mb-2">
                <span>Social Media Posts: {customPosts} / month</span>
                <span className="text-[#C66A3D] font-mono">₹{customPosts * 700}</span>
              </div>
              <input
                type="range"
                min="4"
                max="30"
                value={customPosts}
                onChange={(e) => setCustomPosts(Number(e.target.value))}
                className="w-full accent-[#C66A3D] h-1.5 bg-[#E8DDCB] rounded-lg cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-[#24221F] mb-2">
                <span>Vertical Reels &amp; Motion Shorts: {customReels} / month</span>
                <span className="text-[#C66A3D] font-mono">₹{customReels * 1200}</span>
              </div>
              <input
                type="range"
                min="2"
                max="20"
                value={customReels}
                onChange={(e) => setCustomReels(Number(e.target.value))}
                className="w-full accent-[#C66A3D] h-1.5 bg-[#E8DDCB] rounded-lg cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-[#B9A995]/20">
              <label className="flex items-center gap-2.5 p-3.5 rounded-xl bg-[#F5F0E7]/70 border border-[#B9A995]/25 cursor-pointer text-xs text-[#24221F] hover:border-[#C66A3D]/50">
                <input
                  type="checkbox"
                  checked={includeMetaAds}
                  onChange={(e) => setIncludeMetaAds(e.target.checked)}
                  className="rounded accent-[#C66A3D]"
                />
                <span>Meta Ads (+₹9,000)</span>
              </label>

              <label className="flex items-center gap-2.5 p-3.5 rounded-xl bg-[#F5F0E7]/70 border border-[#B9A995]/25 cursor-pointer text-xs text-[#24221F] hover:border-[#C66A3D]/50">
                <input
                  type="checkbox"
                  checked={includeGoogleAds}
                  onChange={(e) => setIncludeGoogleAds(e.target.checked)}
                  className="rounded accent-[#C66A3D]"
                />
                <span>Google Ads (+₹12,000)</span>
              </label>

              <label className="flex items-center gap-2.5 p-3.5 rounded-xl bg-[#F5F0E7]/70 border border-[#B9A995]/25 cursor-pointer text-xs text-[#24221F] hover:border-[#C66A3D]/50">
                <input
                  type="checkbox"
                  checked={includeOutbound}
                  onChange={(e) => setIncludeOutbound(e.target.checked)}
                  className="rounded accent-[#C66A3D]"
                />
                <span>B2B Outbound (+₹14,000)</span>
              </label>
            </div>

            <div className="pt-6 border-t border-[#B9A995]/20 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-xs text-[#78726A] block">Estimated Custom Retainer:</span>
                <span className="font-editorial text-4xl font-normal text-[#C66A3D]">
                  {formatCurrency(estimatedCustomCost)} <span className="text-sm text-[#78726A] font-sans">/ month</span>
                </span>
              </div>

              <Link
                href={`/contact?plan=Custom%20Scope%20(${formatCurrency(estimatedCustomCost)})`}
                className="px-8 py-4 rounded-full bg-[#C66A3D] hover:bg-[#B25C31] text-white text-xs font-semibold uppercase tracking-wider shadow-[0_6px_20px_rgba(198,106,61,0.25)] transition-all"
              >
                Request Custom Proposal
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
