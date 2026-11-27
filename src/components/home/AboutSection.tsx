"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function AboutSection() {
  return (
    <section className="py-24 sm:py-36 bg-[#F5F0E7] border-t border-[#B9A995]/20 overflow-hidden" id="studio">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Atmospheric Studio Photograph */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/5] w-full rounded-[32px] overflow-hidden bg-[#E8DDCB] shadow-[0_20px_50px_-15px_rgba(36,34,31,0.1)] border border-[#B9A995]/25">
              <Image
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80"
                alt="Snapsee Design Studio Workspace"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              
              {/* Subtle warm grain vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#24221F]/30 via-transparent to-transparent pointer-events-none" />

              {/* Floating Studio Badge */}
              <div className="absolute bottom-6 left-6 bg-[#FFFFFF]/90 backdrop-blur-md border border-[#B9A995]/30 rounded-2xl p-4 shadow-sm max-w-[220px]">
                <span className="text-[10px] uppercase tracking-[0.2em] font-mono text-[#78726A] block mb-1">
                  Atelier &amp; Studio
                </span>
                <span className="font-editorial text-lg text-[#24221F] font-normal leading-tight">
                  Where thought becomes form.
                </span>
              </div>
            </div>

            {/* Decorative Ceramic Offset Ring */}
            <div className="hidden sm:block absolute -bottom-6 -right-6 w-32 h-32 rounded-full border-[10px] border-[#E8DDCB] -z-10 pointer-events-none" />
          </div>

          {/* Right Column: Compelling Editorial Statement */}
          <div className="lg:col-span-6 space-y-8">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C66A3D]" />
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#78726A]">
                Studio Manifesto
              </span>
            </div>

            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal text-[#24221F] tracking-tight leading-[1.08]">
              We believe the most enduring brands are born where <span className="italic font-normal text-[#C66A3D]">strategic clarity</span> meets editorial grace.
            </h2>

            <div className="space-y-5 text-sm sm:text-base text-[#5A5752] font-light leading-relaxed">
              <p>
                In a digital landscape overcrowded with ephemeral noise and templated solutions, Snapsee operates as a deliberate counterweight. We treat design not merely as an aesthetic veneer, but as an architectural discipline.
              </p>
              <p>
                Every visual system, typographic curve, and digital interaction we engineer is calibrated to elevate brand perception, command category leadership, and forge genuine emotional loyalty.
              </p>
            </div>

            <div className="pt-6 border-t border-[#B9A995]/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <span className="font-editorial text-2xl text-[#24221F] block">Adarsh &amp; Aaina</span>
                <span className="text-xs text-[#78726A] tracking-wider uppercase font-medium">Founding Directors</span>
              </div>

              <Link
                href="/about"
                className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#C66A3D] hover:text-[#B25C31] transition-colors"
              >
                <span>Read Full Studio Story</span>
                <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

