import React from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle, Flame, CheckCircle2, Phone } from "lucide-react";

export function CtaSection() {
  return (
    <section className="py-24 sm:py-32 relative overflow-hidden bg-[#080808] border-t border-white/[0.08]">
      {/* Central Dramatic Black-to-Red Radial Gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[450px] bg-gradient-to-b from-[#D10D0D]/25 via-[#FF2418]/15 to-transparent blur-[160px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FF2418]/10 border border-[#FF2418]/30 text-xs font-bold uppercase tracking-wider text-[#FF6B24] mb-8">
          <Flame size={14} className="fill-[#FF2418] text-[#FF2418]" />
          Ready To Scale Your Brand?
        </div>

        {/* Headline */}
        <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-black text-white tracking-tight leading-[1.05]">
          Stop Burning Ad Spend. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF2418] via-[#FF6B24] to-white">
            Start Scaling Predictably.
          </span>
        </h2>

        {/* Subhead */}
        <p className="mt-6 text-base sm:text-xl text-[#B5B5B5] max-w-2xl mx-auto leading-relaxed">
          Book a 30-minute growth diagnostic with our senior strategists. We will audit your current acquisition funnel, isolate leaks, and deliver a custom roadmap.
        </p>

        {/* Action Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/contact"
            className="w-full sm:w-auto px-9 py-4 rounded-full bg-gradient-to-r from-[#FF2418] to-[#FF6B24] text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-2xl shadow-[#FF2418]/40 hover:shadow-[#FF6B24]/50 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2.5"
          >
            <span>Claim Your Free Strategy Call</span>
            <ArrowRight size={17} />
          </Link>

          <a
            href="https://wa.me/919695478967"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#151515] hover:bg-[#1a1a1a] border border-white/[0.12] hover:border-[#FF2418]/50 text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2.5"
          >
            <MessageCircle size={17} className="text-[#FF6B24]" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>

        {/* Operational Guarantees */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-xs text-[#B5B5B5] pt-8 border-t border-white/[0.08]">
          <div className="flex items-center gap-2">
            <CheckCircle2 size={15} className="text-[#FF2418]" />
            <span>Zero obligation audit</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 size={15} className="text-[#FF2418]" />
            <span>Direct response within 2 hours</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 size={15} className="text-[#FF2418]" />
            <span>100% Account Data Confidentiality</span>
          </div>
        </div>

      </div>
    </section>
  );
}
