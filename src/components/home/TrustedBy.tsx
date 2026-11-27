import React from "react";
import { Sparkles } from "lucide-react";

export function TrustedBy() {
  const platforms = [
    { name: "META BUSINESS ADS", type: "Prospecting & Retargeting" },
    { name: "GOOGLE ADS & PMAX", type: "Search & Intent Capture" },
    { name: "SERVER-SIDE CAPI", type: "First-Party Attribution" },
    { name: "COLD OUTREACH", type: "B2B Lead Pipelines" },
    { name: "INSTAGRAM REELS", type: "Viral Retention Creative" },
    { name: "NEXT.JS & REACT", type: "Sub-Second Conversion Web" },
    { name: "LINKEDIN MARKETING", type: "Enterprise Decision-Makers" },
    { name: "CRM AUTOMATION", type: "Lead Routing & Nurture" },
  ];

  return (
    <section className="py-10 border-y border-white/[0.08] bg-[#0c0c0c] relative overflow-hidden">
      {/* Background glow strip */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-12 bg-[#FF2418]/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#FF2418] animate-pulse" />
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#B5B5B5] font-bold">
              Performance Advertising &amp; Technical Capabilities
            </span>
          </div>
          <span className="text-[10px] uppercase tracking-wider text-zinc-600 font-semibold">
            Full-Funnel Growth Infrastructure
          </span>
        </div>

        {/* Platforms Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4 items-center">
          {platforms.map((p) => (
            <div
              key={p.name}
              className="group flex flex-col items-center justify-center p-3 rounded-xl bg-[#151515]/70 border border-white/[0.05] hover:border-[#FF2418]/30 transition-all duration-300 text-center"
            >
              <span className="font-display font-extrabold text-[11px] sm:text-xs tracking-wider text-white group-hover:text-[#FF6B24] transition-colors">
                {p.name}
              </span>
              <span className="text-[9px] text-[#B5B5B5] mt-1 font-medium line-clamp-1">
                {p.type}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
