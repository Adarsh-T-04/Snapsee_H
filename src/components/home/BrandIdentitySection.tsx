"use client";

import React from "react";
import { Sparkles, Layers, Type, Palette, Compass, ArrowUpRight } from "lucide-react";

export function BrandIdentitySection() {
  const paletteSwatches = [
    { name: "Warm Ivory", hex: "#F5F0E7", bg: "bg-[#F5F0E7]", border: "border-[#B9A995]/40", text: "text-[#24221F]" },
    { name: "Cream Beige", hex: "#E8DDCB", bg: "bg-[#E8DDCB]", border: "border-[#B9A995]/40", text: "text-[#24221F]" },
    { name: "Terracotta", hex: "#C66A3D", bg: "bg-[#C66A3D]", border: "border-transparent", text: "text-white" },
    { name: "Soft Taupe", hex: "#B9A995", bg: "bg-[#B9A995]", border: "border-transparent", text: "text-white" },
    { name: "Charcoal Black", hex: "#24221F", bg: "bg-[#24221F]", border: "border-transparent", text: "text-[#F5F0E7]" },
  ];

  return (
    <section className="py-24 sm:py-32 bg-[#E8DDCB]/35 border-t border-[#B9A995]/20 relative overflow-hidden" id="identity">
      
      {/* Background Subtle Warm Blobs */}
      <div className="absolute top-1/4 right-0 w-[450px] h-[450px] rounded-full bg-[#E8DDCB]/60 blur-[130px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-0 w-[400px] h-[400px] rounded-full bg-[#C66A3D]/05 blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C66A3D]" />
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#78726A]">
              Design System &amp; Craft
            </span>
          </div>
          <h2 className="font-editorial text-4xl sm:text-6xl font-normal text-[#24221F] tracking-tight leading-[1.08]">
            Holistic brand systems, <br />
            <span className="italic font-normal text-[#C66A3D]">crafted down to the finest detail</span>.
          </h2>
          <p className="mt-5 text-base sm:text-lg text-[#5A5752] font-light leading-relaxed">
            We build unified design languages that bridge strategic positioning with editorial typography, tactile materiality, and digital precision.
          </p>
        </div>

        {/* 4 Floating Design Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Card 1: Brand Strategy (4 cols) */}
          <div className="lg:col-span-4 rounded-3xl p-8 bg-[#FFFFFF] border border-[#B9A995]/30 shadow-[0_15px_40px_-15px_rgba(36,34,31,0.06)] flex flex-col justify-between hover:shadow-[0_20px_50px_-15px_rgba(36,34,31,0.1)] hover:-translate-y-1 transition-all duration-300">
            <div>
              <div className="flex items-center justify-between mb-8">
                <div className="w-10 h-10 rounded-2xl bg-[#F5F0E7] border border-[#B9A995]/30 flex items-center justify-center text-[#C66A3D]">
                  <Compass size={18} />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#78726A]">
                  Artifact 01
                </span>
              </div>

              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C66A3D] block mb-2">
                Brand Strategy
              </span>
              <h3 className="font-editorial text-2xl font-normal text-[#24221F] mb-4">
                Strategic Foundation &amp; Positioning
              </h3>
              <p className="text-xs sm:text-sm text-[#5A5752] leading-relaxed font-light mb-8">
                Unpacking brand archetype, market opportunity, and emotional narrative to formulate a clear, defensible position in crowded categories.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#F5F0E7] border border-[#B9A995]/20 space-y-2 text-xs">
              <div className="flex justify-between text-[#78726A]">
                <span>Market Tier</span>
                <span className="font-medium text-[#24221F]">Luxury &amp; Premium D2C</span>
              </div>
              <div className="flex justify-between text-[#78726A]">
                <span>Voice &amp; Tone</span>
                <span className="font-medium text-[#24221F]">Understated, Architectural</span>
              </div>
            </div>
          </div>

          {/* Card 2: Typography System (8 cols) */}
          <div className="lg:col-span-8 rounded-3xl p-8 sm:p-10 bg-[#FFFFFF] border border-[#B9A995]/30 shadow-[0_15px_40px_-15px_rgba(36,34,31,0.06)] flex flex-col justify-between hover:shadow-[0_20px_50px_-15px_rgba(36,34,31,0.1)] hover:-translate-y-1 transition-all duration-300">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-10 h-10 rounded-2xl bg-[#F5F0E7] border border-[#B9A995]/30 flex items-center justify-center text-[#C66A3D]">
                  <Type size={18} />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#78726A]">
                  Artifact 02
                </span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 mb-6">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C66A3D] block mb-1">
                    Editorial Typography
                  </span>
                  <h3 className="font-editorial text-2xl sm:text-3xl font-normal text-[#24221F]">
                    Cormorant Garamond &amp; Plus Jakarta Sans
                  </h3>
                </div>
                <span className="text-xs font-mono text-[#78726A]">Serif + Sans Hierarchy</span>
              </div>

              {/* Typographic Specimen Display */}
              <div className="p-6 sm:p-8 rounded-2xl bg-[#F5F0E7]/70 border border-[#B9A995]/25 my-6 overflow-hidden">
                <div className="font-editorial text-4xl sm:text-6xl text-[#24221F] tracking-tight leading-none mb-3">
                  Aa Bb Cc Gg Rr <span className="font-editorial italic text-[#C66A3D]">&amp; Zz</span>
                </div>
                <p className="font-sans text-xs sm:text-sm text-[#5A5752] leading-relaxed max-w-xl font-light">
                  &ldquo;Design is not just what it looks like and feels like. Design is how it feels in the hand, on the screen, and in the mind.&rdquo;
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#B9A995]/20 text-xs text-[#78726A]">
              <span>Tracking: -0.03em Headlines / +0.18em Micro-caps</span>
              <span className="font-mono text-[#C66A3D]">12 Optical Weights Curated</span>
            </div>
          </div>

          {/* Card 3: Color Palette & Materiality (7 cols) */}
          <div className="lg:col-span-7 rounded-3xl p-8 bg-[#FFFFFF] border border-[#B9A995]/30 shadow-[0_15px_40px_-15px_rgba(36,34,31,0.06)] flex flex-col justify-between hover:shadow-[0_20px_50px_-15px_rgba(36,34,31,0.1)] hover:-translate-y-1 transition-all duration-300">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-10 h-10 rounded-2xl bg-[#F5F0E7] border border-[#B9A995]/30 flex items-center justify-center text-[#C66A3D]">
                  <Palette size={18} />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#78726A]">
                  Artifact 03
                </span>
              </div>

              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C66A3D] block mb-1">
                Color Palette &amp; Tone
              </span>
              <h3 className="font-editorial text-2xl font-normal text-[#24221F] mb-6">
                Warm Natural Spectrum
              </h3>

              {/* Swatches Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
                {paletteSwatches.map((swatch) => (
                  <div
                    key={swatch.name}
                    className="flex flex-col p-3 rounded-2xl border border-[#B9A995]/25 bg-[#F5F0E7]/40 text-center"
                  >
                    <div className={`w-full aspect-square rounded-xl ${swatch.bg} ${swatch.border} border shadow-sm mb-2`} />
                    <span className="font-medium text-[11px] text-[#24221F] line-clamp-1">{swatch.name}</span>
                    <span className="font-mono text-[9px] text-[#78726A] mt-0.5">{swatch.hex}</span>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-xs text-[#78726A] font-light leading-relaxed pt-4 border-t border-[#B9A995]/20">
              Inspired by raw linen, architectural plaster, sun-baked clay, and Parisian charcoal ink.
            </p>
          </div>

          {/* Card 4: Visual Identity Assets & Packaging (5 cols) */}
          <div className="lg:col-span-5 rounded-3xl p-8 bg-[#FFFFFF] border border-[#B9A995]/30 shadow-[0_15px_40px_-15px_rgba(36,34,31,0.06)] flex flex-col justify-between hover:shadow-[0_20px_50px_-15px_rgba(36,34,31,0.1)] hover:-translate-y-1 transition-all duration-300">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-10 h-10 rounded-2xl bg-[#F5F0E7] border border-[#B9A995]/30 flex items-center justify-center text-[#C66A3D]">
                  <Layers size={18} />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#78726A]">
                  Artifact 04
                </span>
              </div>

              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C66A3D] block mb-1">
                Visual Identity
              </span>
              <h3 className="font-editorial text-2xl font-normal text-[#24221F] mb-4">
                Tactile Print &amp; Digital Collateral
              </h3>
              <p className="text-xs sm:text-sm text-[#5A5752] leading-relaxed font-light mb-6">
                From blind debossed business cards and packaging boxes to responsive digital guidelines and Figma component libraries.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#F5F0E7] border border-[#B9A995]/20 flex items-center justify-between text-xs">
              <span className="font-medium text-[#24221F]">Design System Manual</span>
              <span className="font-mono text-[10px] text-[#C66A3D] uppercase tracking-wider">48pg Document</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

