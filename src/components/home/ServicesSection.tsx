"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, Check } from "lucide-react";

export function ServicesSection() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const services = [
    {
      num: "01",
      title: "Brand Identity",
      highlight: "Distinctive Visual Signatures",
      description: "From market positioning and brand manifestos to custom typography, bespoke logomarks, and tactile packaging suites that command premium perception.",
      deliverables: ["Visual Identity Guidelines", "Logo & Monogram Suite", "Typographic Hierarchy", "Packaging & Print Collateral", "Brand Voice & Positioning"],
      link: "/services#brand-identity",
    },
    {
      num: "02",
      title: "Web Design",
      highlight: "Editorial Digital Flagships",
      description: "Bespoke digital experiences built on Next.js, tailored Figma design systems, fluid micro-interactions, and conversion-focused architecture.",
      deliverables: ["Editorial Website Design", "E-Commerce Flagship Stores", "Full-Stack Next.js Architecture", "Interactive 3D Elements", "Speed & CRO Optimization"],
      link: "/services#web-design",
    },
    {
      num: "03",
      title: "Product Design",
      highlight: "Intuitive Digital Interfaces",
      description: "Complex software and mobile user experiences sculpted with clarity, high visual finish, and meticulous attention to user workflows and behavioral design.",
      deliverables: ["User Interface & UX Research", "Mobile & Web Applications", "Interactive Prototyping", "Design System Component Libraries", "Usability Testing"],
      link: "/services#product-design",
    },
    {
      num: "04",
      title: "Motion Design",
      highlight: "Kinetic Storytelling & 3D",
      description: "Expressive motion graphics, architectural 3D product visualizations, kinetic typography, and atmospheric brand reels that capture attention instantly.",
      deliverables: ["Abstract 3D Visuals", "Kinetic Typography", "Micro-Interaction Motion", "Brand Launch Teasers", "Digital Social Lookbooks"],
      link: "/services#motion-design",
    },
  ];

  return (
    <section className="py-24 sm:py-36 bg-[#F5F0E7] border-t border-[#B9A995]/20" id="services">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C66A3D]" />
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#78726A]">
                Disciplines &amp; Capabilities
              </span>
            </div>
            <h2 className="font-editorial text-4xl sm:text-6xl font-normal text-[#24221F] tracking-tight">
              Studio <span className="italic font-normal text-[#C66A3D]">services &amp; expertise</span>.
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#78726A] max-w-sm font-light">
            We focus deeply on four synergistic design disciplines to build cohesive, high-impact brands.
          </p>
        </div>

        {/* Clean Horizontal Services Layout */}
        <div className="divide-y divide-[#B9A995]/30 border-y border-[#B9A995]/30">
          {services.map((service, idx) => (
            <div
              key={service.num}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className={`py-12 sm:py-16 transition-all duration-300 ${
                hoveredIdx === idx ? "bg-[#E8DDCB]/30 px-6 -mx-6 rounded-2xl" : ""
              }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Number & Primary Title */}
                <div className="lg:col-span-4 flex items-start gap-6">
                  <span className="font-mono text-xs uppercase tracking-widest text-[#78726A] pt-2">
                    {service.num}
                  </span>
                  <div>
                    <h3 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-normal text-[#24221F] hover:text-[#C66A3D] transition-colors leading-tight">
                      {service.title}
                    </h3>
                    <span className="font-editorial italic text-base text-[#C66A3D] mt-1 block font-normal">
                      {service.highlight}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <div className="lg:col-span-4">
                  <p className="text-xs sm:text-sm text-[#5A5752] leading-relaxed font-light">
                    {service.description}
                  </p>
                </div>

                {/* Deliverables & Link */}
                <div className="lg:col-span-4 flex flex-col justify-between sm:items-end space-y-6">
                  <div className="flex flex-wrap sm:justify-end gap-2">
                    {service.deliverables.map((item, dIdx) => (
                      <span
                        key={dIdx}
                        className="px-3 py-1 rounded-full text-[10px] uppercase tracking-wider bg-[#FFFFFF] border border-[#B9A995]/30 text-[#5A5752]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={service.link}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#C66A3D] hover:text-[#B25C31] group"
                  >
                    <span>Inquire Scope</span>
                    <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </Link>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
