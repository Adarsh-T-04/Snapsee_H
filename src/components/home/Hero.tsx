"use client";

import React from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[92vh] flex flex-col justify-between pt-32 pb-16 md:pt-40 md:pb-20 overflow-hidden bg-warm-canvas">
      
      {/* Background Subtle Studio Radial Light */}
      <div className="absolute top-20 right-1/4 w-[500px] h-[500px] rounded-full bg-[#E8DDCB]/60 blur-[130px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 left-10 w-[400px] h-[400px] rounded-full bg-[#C66A3D]/05 blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full my-auto relative z-10">
        
        {/* Editorial Sub-header Badge */}
        <div className="flex items-center gap-3 mb-8">
          <span className="w-2 h-2 rounded-full bg-[#C66A3D]" />
          <span className="text-xs uppercase tracking-[0.24em] text-[#78726A] font-semibold">
            Boutique Branding &amp; Digital Studio
          </span>
          <span className="text-[#B9A995]">•</span>
          <span className="text-xs uppercase tracking-[0.2em] text-[#B9A995] font-medium hidden sm:inline">
            Available for Q1 / Q2
          </span>
        </div>

        {/* Large Editorial Headline */}
        <div className="max-w-5xl">
          <h1 className="font-editorial text-5xl sm:text-7xl md:text-8xl lg:text-[92px] font-normal leading-[1.02] tracking-[-0.03em] text-[#24221F]">
            Crafting <span className="font-editorial italic text-[#C66A3D] font-normal">timeless brand identities</span> &amp; refined digital experiences.
          </h1>
        </div>

        {/* Sub-grid: Description, CTAs, and Abstract 3D Organic Art Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-12 sm:mt-16 items-end">
          
          {/* Left Column: Short Brand Description & Actions */}
          <div className="lg:col-span-5 space-y-8">
            <p className="text-base sm:text-lg text-[#5A5752] leading-relaxed font-light max-w-md">
              We partner with visionary founders and luxury brands to sculpt memorable identities, high-conversion web flagship stores, and bespoke design systems.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/portfolio"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-[#C66A3D] hover:bg-[#B25C31] shadow-[0_8px_24px_rgba(198,106,61,0.25)] transition-all duration-300"
              >
                <span>View Selected Works</span>
                <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider text-[#24221F] bg-[#FFFFFF] hover:bg-[#E8DDCB] border border-[#B9A995]/30 shadow-soft transition-all duration-300"
              >
                <span>Studio Services</span>
              </Link>
            </div>

            {/* Editorial Metadata Footnotes */}
            <div className="pt-8 border-t border-[#B9A995]/25 grid grid-cols-3 gap-6 text-left">
              <div>
                <div className="font-editorial text-2xl font-normal text-[#24221F]">100%</div>
                <div className="text-[11px] uppercase tracking-wider text-[#78726A] mt-0.5">Bespoke Design</div>
              </div>
              <div>
                <div className="font-editorial text-2xl font-normal text-[#24221F]">04</div>
                <div className="text-[11px] uppercase tracking-wider text-[#78726A] mt-0.5">Core Disciplines</div>
              </div>
              <div>
                <div className="font-editorial text-2xl font-normal text-[#C66A3D] italic">Velora</div>
                <div className="text-[11px] uppercase tracking-wider text-[#78726A] mt-0.5">Aesthetic Standard</div>
              </div>
            </div>
          </div>

          {/* Right Column: Premium Visual of Abstract 3D Organic Shapes with Beige & Terracotta */}
          <div className="lg:col-span-7 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[540px] aspect-[4/3] sm:aspect-[16/11] flex items-center justify-center">
              
              {/* Outer Decorative Warm Framing Shadow */}
              <div className="absolute inset-2 bg-gradient-to-tr from-[#E8DDCB] to-[#F5F0E7] rounded-[36px] shadow-[0_25px_60px_-15px_rgba(36,34,31,0.08)] border border-[#B9A995]/20 overflow-hidden" />

              {/* Composition of 3D Organic Sculptural Shapes */}
              <div className="relative w-full h-full p-8 flex items-center justify-center overflow-hidden">
                
                {/* Large Background Organic Shape in Cream Beige */}
                <div className="absolute -bottom-8 -right-8 w-72 h-72 rounded-[48%] bg-gradient-to-tr from-[#E8DDCB] via-[#E2D8CC] to-[#F5F0E7] shadow-[inset_-10px_-10px_30px_rgba(185,169,149,0.3),0_20px_40px_rgba(36,34,31,0.06)] transform rotate-12 animate-float-slow" />

                {/* Central Terracotta 3D Sculptural Form */}
                <div className="relative z-10 w-48 h-56 sm:w-56 sm:h-64 rounded-[45%_55%_70%_30%/50%_40%_60%_50%] bg-gradient-to-br from-[#D97746] via-[#C66A3D] to-[#994721] shadow-[inset_15px_15px_30px_rgba(255,255,255,0.25),inset_-15px_-15px_35px_rgba(36,34,31,0.4),0_25px_50px_rgba(198,106,61,0.25)] flex items-center justify-center animate-float-reverse">
                  {/* Subtle debossed ceramic monogram */}
                  <span className="font-editorial text-4xl text-white/20 select-none tracking-widest italic">
                    V
                  </span>
                </div>

                {/* Secondary Ceramic Ivory Arch Ring */}
                <div className="absolute top-8 left-12 w-32 h-44 rounded-[50%_50%_0_0] border-[14px] border-[#FFFFFF] shadow-[0_15px_35px_rgba(36,34,31,0.06)] transform -rotate-12 pointer-events-none" />

                {/* Floating Soft Taupe Disc */}
                <div className="absolute bottom-10 left-8 w-24 h-24 rounded-full bg-gradient-to-br from-[#FFFFFF] to-[#E8DDCB] shadow-[0_15px_30px_rgba(36,34,31,0.08)] border border-[#B9A995]/30 pointer-events-none" />

                {/* Floating Editorial Card Overlay: Brand Identity Specimen */}
                <div className="absolute bottom-6 right-6 z-20 bg-[#FFFFFF]/95 backdrop-blur-md border border-[#B9A995]/30 rounded-2xl p-4 shadow-[0_15px_35px_rgba(36,34,31,0.08)] max-w-[210px] animate-float-subtle">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#78726A]">Form No. 04</span>
                    <span className="w-2 h-2 rounded-full bg-[#C66A3D]" />
                  </div>
                  <div className="font-editorial text-lg text-[#24221F] leading-tight">
                    Editorial Rhythm
                  </div>
                  <div className="text-[10px] text-[#78726A] mt-1 font-light">
                    Warm Neutral Visual Identity
                  </div>
                </div>

                {/* Floating Top Card Overlay */}
                <div className="absolute top-6 left-6 z-20 bg-[#FFFFFF]/95 backdrop-blur-md border border-[#B9A995]/30 rounded-full px-4 py-2 shadow-[0_10px_25px_rgba(36,34,31,0.06)] flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C66A3D]" />
                  <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#24221F]">
                    Organic Architecture
                  </span>
                </div>

              </div>

            </div>
          </div>

        </div>

      </div>

      {/* Bottom Scroll Indicator */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full pt-12 flex items-center justify-between text-xs text-[#78726A]">
        <div className="flex items-center gap-2">
          <ArrowDown size={14} className="text-[#C66A3D] animate-bounce" />
          <span className="uppercase tracking-[0.2em] font-medium text-[10px]">Scroll to explore archive</span>
        </div>
        <span className="font-mono text-[10px] tracking-widest uppercase">
          Snapsee Studio &copy; 2024
        </span>
      </div>

    </section>
  );
}
