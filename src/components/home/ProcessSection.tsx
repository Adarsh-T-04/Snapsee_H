import React from "react";
import { Search, Compass, Rocket, TrendingUp, Flame } from "lucide-react";

export function ProcessSection() {
  const steps = [
    {
      num: "01",
      icon: Search,
      title: "Diagnostic & Economics Audit",
      desc: "We analyze your historical ad accounts, competitor creative angles, landing page drop-offs, and gross margins to calculate your exact allowable CAC target.",
      accent: "from-[#FF2418] to-[#FF6B24]",
    },
    {
      num: "02",
      icon: Compass,
      title: "Creative Angle Mapping",
      desc: "Our copywriters and designers produce 15–20 distinct creative variations (video hooks, static concepts, carousels) targeting different psychological triggers.",
      accent: "from-[#FF2418] to-[#FF6B24]",
    },
    {
      num: "03",
      icon: Rocket,
      title: "Algorithmic Media Buying",
      desc: "We deploy controlled budget sandboxes across Meta and Google, letting algorithmic machine learning identify statistical winning combinations fast.",
      accent: "from-[#FF2418] to-[#FF6B24]",
    },
    {
      num: "04",
      icon: TrendingUp,
      title: "Aggressive Scale & CRO",
      desc: "We pump budget into winning ad creatives, deploy dynamic retargeting loops, and optimize your checkout/lead funnel to maximize customer lifetime value.",
      accent: "from-[#FF2418] to-[#FF6B24]",
    },
  ];

  return (
    <section className="py-24 bg-[#080808] relative overflow-hidden border-t border-white/[0.06]" id="process">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#D10D0D]/10 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#FF2418]/30 bg-[#FF2418]/[0.08] mb-4">
            <Flame size={13} className="text-[#FF2418] fill-[#FF2418]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF6B24]">
              Scientific Growth Formula
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            How We Turn Ad Spend Into <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF2418] via-[#FF6B24] to-white">
              Predictable Revenue
            </span>
          </h2>
          
          <p className="mt-4 text-base text-[#B5B5B5]">
            A transparent, disciplined 4-phase methodology engineered to eliminate wasted budget and scale winning campaigns.
          </p>
        </div>

        {/* 4 Process Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="group relative rounded-3xl p-7 bg-[#151515] border border-white/[0.08] transition-all duration-500 hover:-translate-y-2 hover:border-[#FF2418]/40 hover:shadow-[0_20px_50px_rgba(209,13,13,0.2)] flex flex-col justify-between"
              >
                <div>
                  {/* Step Header */}
                  <div className="flex items-center justify-between mb-8">
                    <span className="font-display text-4xl font-black text-white/15 group-hover:text-[#FF2418]/60 transition-colors">
                      {step.num}
                    </span>
                    <div className="w-12 h-12 rounded-2xl bg-[#201515] border border-[#FF2418]/25 flex items-center justify-center text-[#FF2418] group-hover:bg-[#FF2418] group-hover:text-white transition-all duration-300">
                      <Icon size={22} />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-lg font-bold text-white mb-3 group-hover:text-[#FF6B24] transition-colors">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-[#B5B5B5] leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-white/[0.05] flex items-center justify-between text-[11px] text-[#B5B5B5]">
                  <span className="font-mono uppercase tracking-wider">Phase {idx + 1}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF2418]" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
