import React from "react";
import { Zap, ShieldCheck, BarChart2, EyeOff, Target, Sparkles, Flame, CheckCircle2 } from "lucide-react";

export function WhyChooseUs() {
  const differentiators = [
    {
      icon: Target,
      title: "Zero Vanity Metrics",
      desc: "We don't celebrate empty impressions or meaningless clicks. Every single campaign is measured against real revenue, qualified sales meetings, and allowable CAC margins.",
      tag: "Economics First",
    },
    {
      icon: ShieldCheck,
      title: "Direct Account Ownership",
      desc: "You always retain 100% ownership of your ad accounts, pixel data, and creative assets. All media spend is billed directly by Meta and Google to your corporate cards.",
      tag: "Zero Lock-In",
    },
    {
      icon: BarChart2,
      title: "Server-Side Tracking (CAPI)",
      desc: "Post-iOS 14 ad buying fails without clean first-party data. We engineer Meta Conversions API (CAPI) and Google Tag Manager for complete attribution fidelity.",
      tag: "100% Data Fidelity",
    },
    {
      icon: Zap,
      title: "Rapid 3–5 Day Onboarding",
      desc: "From contract kickoff to your first campaign live takes under 5 business days. Our rapid creative iteration sprint guarantees continuous fresh angles.",
      tag: "High Velocity",
    },
    {
      icon: Sparkles,
      title: "In-House Creative Engine",
      desc: "Our copywriters and video editors script, produce, and test high-retention video hooks, lifestyle angles, and interactive carousels every single week.",
      tag: "Creative Studio",
    },
    {
      icon: EyeOff,
      title: "Dedicated Senior Leadership",
      desc: "Your account is led directly by seasoned growth directors and senior media buyers with hands-on multi-channel experience, never passed to junior trainees.",
      tag: "Direct Access",
    },
  ];

  return (
    <section className="py-24 bg-[#080808] relative overflow-hidden border-t border-white/[0.06]" id="why-us">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#D10D0D]/10 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#FF2418]/30 bg-[#FF2418]/[0.08] mb-4">
            <Flame size={13} className="text-[#FF2418] fill-[#FF2418]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF6B24]">
              The Snapsee Advantage
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            Why High-Growth Brands <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF2418] via-[#FF6B24] to-white">
              Partner With Snapsee
            </span>
          </h2>

          <p className="mt-4 text-base text-[#B5B5B5]">
            Most agencies operate with obsolete templates and vanity reports. We align our incentives directly with your top-line revenue and qualified pipeline.
          </p>
        </div>

        {/* 6 Key Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {differentiators.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="group relative rounded-3xl p-8 bg-[#151515] border border-white/[0.08] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FF2418]/40 hover:shadow-[0_20px_45px_rgba(209,13,13,0.18)] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-[#201515] border border-[#FF2418]/25 flex items-center justify-center text-[#FF2418] group-hover:bg-[#FF2418] group-hover:text-white transition-all duration-300">
                      <Icon size={22} />
                    </div>

                    <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/[0.04] text-[#B5B5B5] border border-white/[0.06]">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-white mb-3 group-hover:text-[#FF6B24] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#B5B5B5] leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.05] flex items-center gap-1.5 text-[11px] font-bold text-[#FF2418]">
                  <CheckCircle2 size={13} />
                  <span>Verified Operational Standard</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
