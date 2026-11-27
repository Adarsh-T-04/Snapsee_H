"use client";

import React from "react";

export function TestimonialsSection() {
  return (
    <section className="py-24 sm:py-36 bg-[#E8DDCB]/35 border-t border-[#B9A995]/20 relative overflow-hidden">
      
      {/* Background Soft Studio Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#FFFFFF]/60 blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto px-6 sm:px-8 text-center relative z-10">
        
        {/* Minimal Category Marker */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C66A3D]" />
          <span className="text-xs uppercase tracking-[0.24em] font-semibold text-[#78726A]">
            Client Reflection &amp; Philosophy
          </span>
        </div>

        {/* Elegant Quotation with Minimal Typography */}
        <blockquote className="space-y-8">
          <p className="font-editorial text-3xl sm:text-5xl lg:text-6xl font-normal text-[#24221F] tracking-tight leading-[1.18] max-w-4xl mx-auto">
            &ldquo;Snapsee approached our identity with an architectural reverence. They didn&apos;t simply deliver guidelines — they gave our vision <span className="italic font-normal text-[#C66A3D]">physical gravity and timeless grace</span>.&rdquo;
          </p>

          <footer className="pt-6">
            <cite className="not-italic">
              <span className="font-editorial text-xl sm:text-2xl text-[#24221F] block font-normal">
                Helena de Saint-Germain
              </span>
              <span className="text-xs uppercase tracking-[0.2em] text-[#78726A] mt-1 block font-medium">
                Founder &amp; Creative Director — Maison Alabaster
              </span>
            </cite>
          </footer>
        </blockquote>

        {/* Minimal Studio Commitment Footnote */}
        <div className="mt-16 pt-8 border-t border-[#B9A995]/25 flex flex-wrap items-center justify-center gap-8 text-xs text-[#78726A]">
          <span>Single-Client Dedicated Focus</span>
          <span>•</span>
          <span>Bespoke Typographic Systems</span>
          <span>•</span>
          <span>Direct Partner Collaboration</span>
        </div>

      </div>
    </section>
  );
}
