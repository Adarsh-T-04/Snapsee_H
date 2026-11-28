"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState("ALL");

  const services = [
    {
      id: "brand-identity",
      num: "01",
      title: "Brand Identity",
      highlight: "Distinctive Visual Signatures",
      summary: "We distill brand spirit into memorable visual marks, custom typography, color harmony, and tactile packaging suites that command premium perception.",
      deliverables: [
        "Comprehensive Brand Identity Guidelines (40+ pages)",
        "Primary, Secondary & Monogram Logo Suite",
        "Curated Typographic Pairing & Hierarchy",
        "Tactile Packaging & Print Collateral Design",
        "Tone of Voice & Brand Positioning Manifesto",
      ],
      process: [
        { phase: "01", title: "Discovery & Archetype", desc: "Unpacking brand ethos, competitive landscape, and emotional resonance." },
        { phase: "02", title: "Design Exploration", desc: "Presenting distinct visual directions with typographic and color specimens." },
        { phase: "03", title: "Refinement & Polish", desc: "Iterating micro-details, geometry, and tactile material specifications." },
        { phase: "04", title: "Guidelines & Production", desc: "Exporting print-ready vectors, digital asset packs, and comprehensive manual." },
      ]
    },
    {
      id: "web-design",
      num: "02",
      title: "Editorial Web Design",
      highlight: "High-Performance Digital Flagships",
      summary: "Bespoke digital experiences built with architectural precision. Sub-second Next.js architecture, generous white space, and editorial storytelling.",
      deliverables: [
        "Custom Figma UI/UX Design Systems",
        "Sub-Second Full-Stack Next.js Web Architecture",
        "E-Commerce & High-Converting Checkout Flows",
        "Interactive 3D & Cursor Micro-Interactions",
        "Full SEO, Meta Tag & Analytics Integration",
      ],
      process: [
        { phase: "01", title: "Information Architecture", desc: "Mapping user journeys, emotional decision triggers, and conversion funnels." },
        { phase: "02", title: "Editorial UI Design", desc: "High-fidelity Figma prototypes with custom typography and subtle motion." },
        { phase: "03", title: "Full-Stack Engineering", desc: "Clean TypeScript code, responsive layouts, and headless integrations." },
        { phase: "04", title: "Speed QA & Launch", desc: "Cross-device validation and 95+ PageSpeed benchmark optimization." },
      ]
    },
    {
      id: "product-design",
      num: "03",
      title: "Digital Product Design",
      highlight: "Intuitive Software Interfaces",
      summary: "Complex software and mobile applications sculpted with clarity, high visual finish, and meticulous attention to user workflows and behavioral design.",
      deliverables: [
        "End-to-End User Experience Research & Flow",
        "Web & Mobile Application Interfaces (iOS & Android)",
        "Scalable Design System Component Libraries",
        "Interactive Clickable Prototypes",
        "Developer Handover Documentation & Token Specs",
      ],
      process: [
        { phase: "01", title: "User Research & Flow", desc: "Analyzing behavioral patterns, edge cases, and user friction points." },
        { phase: "02", title: "Wireframing & Logic", desc: "Structuring screens for effortless cognitive flow and rapid task completion." },
        { phase: "03", title: "Visual Polish & Tokens", desc: "Applying studio aesthetic, typography, and accessibility contrast standards." },
        { phase: "04", title: "Design System Handoff", desc: "Reusable components organized cleanly for engineering teams." },
      ]
    },
    {
      id: "motion-design",
      num: "04",
      title: "Motion & 3D Visuals",
      highlight: "Kinetic Storytelling & Form",
      summary: "Expressive motion graphics, architectural 3D product visualizations, kinetic typography, and atmospheric brand reels that capture attention instantly.",
      deliverables: [
        "Abstract 3D Shape & Object Renderings",
        "Kinetic Typographic Animations",
        "Micro-Interaction & UI Motion Specs",
        "Brand Teaser Videos & Social Lookbooks",
        "High-Resolution Render Assets for Web & Print",
      ],
      process: [
        { phase: "01", title: "Storyboard & Concept", desc: "Sketching key visual moments, lighting moods, and camera angles." },
        { phase: "02", title: "3D Modeling & Materials", desc: "Sculpting organic shapes and applying ceramic, terracotta, and linen textures." },
        { phase: "03", title: "Lighting & Dynamics", desc: "Simulating soft studio lighting, shadows, and smooth natural movement." },
        { phase: "04", title: "Final Composite & Export", desc: "Delivering optimized video, Lottie, and web-ready animation files." },
      ]
    },
  ];

  return (
    <div className="pt-28 pb-24 bg-[#F5F0E7] min-h-screen text-[#24221F]">
      
      {/* Header */}
      <section className="relative py-16 sm:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          
          <div className="flex items-center gap-2 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C66A3D]" />
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#78726A]">
              Disciplines &amp; Offerings
            </span>
          </div>

          <h1 className="font-editorial text-5xl sm:text-7xl lg:text-8xl font-normal tracking-tight text-[#24221F] max-w-4xl leading-[1.02]">
            Thoughtful design, <br />
            <span className="font-editorial italic font-normal text-[#C66A3D]">crafted without compromise</span>.
          </h1>

          <p className="mt-6 text-base sm:text-lg text-[#5A5752] font-light max-w-2xl leading-relaxed">
            We partner with a limited number of clients per year to ensure direct partner involvement and relentless attention to every typographic curve and interactive state.
          </p>

        </div>
      </section>

      {/* Services List */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 mt-6 space-y-16">
        {services.map((srv) => (
          <div
            key={srv.id}
            id={srv.id}
            className="rounded-[32px] p-8 sm:p-14 bg-[#FFFFFF] border border-[#B9A995]/30 shadow-[0_15px_45px_-15px_rgba(36,34,31,0.06)] scroll-mt-32"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              
              {/* Left Column: Title, Narrative & Inclusions */}
              <div className="lg:col-span-5 space-y-6">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs uppercase tracking-widest text-[#78726A]">
                    Phase {srv.num}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C66A3D]" />
                  <span className="font-editorial italic text-base text-[#C66A3D]">
                    {srv.highlight}
                  </span>
                </div>

                <h2 className="font-editorial text-3xl sm:text-5xl font-normal text-[#24221F] leading-tight">
                  {srv.title}
                </h2>

                <p className="text-sm sm:text-base text-[#5A5752] font-light leading-relaxed">
                  {srv.summary}
                </p>

                {/* Deliverables List */}
                <div className="pt-6 border-t border-[#B9A995]/20 space-y-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#78726A] block">
                    Tangible Deliverables Included
                  </span>
                  {srv.deliverables.map((item, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-[#24221F]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C66A3D] mt-1.5 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4">
                  <Link
                    href={`/contact?service=${encodeURIComponent(srv.title)}`}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-[#C66A3D] hover:bg-[#B25C31] shadow-sm transition-all"
                  >
                    <span>Inquire This Service</span>
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>

              {/* Right Column: 4-Step Process Framework */}
              <div className="lg:col-span-7 bg-[#F5F0E7] rounded-3xl p-6 sm:p-8 border border-[#B9A995]/25 space-y-6">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#24221F] block">
                  Studio Working Framework
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {srv.process.map((step) => (
                    <div
                      key={step.phase}
                      className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#B9A995]/25 shadow-sm space-y-2"
                    >
                      <div className="flex items-center justify-between text-[#C66A3D]">
                        <span className="font-mono text-xs font-semibold">Phase {step.phase}</span>
                      </div>
                      <h3 className="font-editorial text-xl font-normal text-[#24221F]">
                        {step.title}
                      </h3>
                      <p className="text-xs text-[#5A5752] font-light leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        ))}
      </section>

      {/* Custom Commission CTA */}
      <section className="max-w-4xl mx-auto px-6 sm:px-8 mt-32 text-center">
        <div className="rounded-[32px] p-12 sm:p-16 bg-[#FFFFFF] border border-[#B9A995]/30 shadow-[0_20px_50px_-15px_rgba(36,34,31,0.08)] space-y-6">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#C66A3D] block">
            Bespoke Arrangements
          </span>
          <h3 className="font-editorial text-3xl sm:text-5xl font-normal text-[#24221F]">
            Need a comprehensive studio scope?
          </h3>
          <p className="text-sm sm:text-base text-[#5A5752] font-light max-w-lg mx-auto">
            From zero-to-one brand creation to comprehensive digital transformation, we assemble custom scopes for ambitious partners.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-[#C66A3D] hover:bg-[#B25C31] shadow-[0_8px_20px_rgba(198,106,61,0.25)] transition-all"
            >
              <span>Schedule a Studio Call</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
