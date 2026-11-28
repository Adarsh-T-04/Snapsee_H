"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState("ALL");

  const categories = [
    "ALL",
    "Brand Identity",
    "Web Design",
    "Product Design",
    "Motion Design",
  ];

  const projects = [
    {
      id: "maison-alabaster",
      title: "Maison Alabaster",
      category: "Brand Identity",
      year: "2024",
      image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1200&q=80",
      client: "Luxury Fragrance House",
      scope: "Visual Identity, Packaging & Editorial Lookbook",
      summary: "A tactile, serene visual identity for an architectural perfumery house in Grasse. Crafted with embossed hot-foil letterpress on unbleached cotton paper.",
    },
    {
      id: "aura-ceramics",
      title: "Aura Ceramics",
      category: "Web Design",
      year: "2024",
      image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1200&q=80",
      client: "Artisanal Studio",
      scope: "Editorial Web Architecture & Next.js Store",
      summary: "A digital flagship balancing sub-second load times with poetic storytelling, custom typography, and minimalist e-commerce checkout flows.",
    },
    {
      id: "kobe-atelier",
      title: "Kobe Atelier",
      category: "Brand Identity",
      year: "2024",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      client: "Interior Architecture Practice",
      scope: "Brand Strategy, Monogram Suite & Guidelines",
      summary: "A quiet, monumental brand identity celebrating spatial volume, natural stone, and understated craftsmanship.",
    },
    {
      id: "solene-objects",
      title: "Solene Objects",
      category: "Product Design",
      year: "2024",
      image: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1200&q=80",
      client: "Contemporary Lighting Brand",
      scope: "Product Industrial Design & Digital Lookbook",
      summary: "Minimalist lighting systems designed with brushed brass and cast terracotta, paired with an interactive 3D digital viewer.",
    },
    {
      id: "verre-kinfolk",
      title: "Verre Living",
      category: "Motion Design",
      year: "2024",
      image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=80",
      client: "Architectural Homeware",
      scope: "3D Kinetic Visuals & Campaign Art Direction",
      summary: "Atmospheric 3D simulations celebrating light transmission through handmade mouth-blown borosilicate glassware.",
    },
    {
      id: "elysian-studio",
      title: "Elysian Digital",
      category: "Web Design",
      year: "2024",
      image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80",
      client: "Design Consultancy",
      scope: "Digital Platform & Interactive Archive",
      summary: "Fluid portfolio indexing with generous white space, bespoke serif typography, and tactile cursor-reactive hover states.",
    },
  ];

  const filtered = activeCategory === "ALL"
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <div className="pt-28 pb-24 bg-[#F5F0E7] min-h-screen text-[#24221F]">
      
      {/* Header */}
      <section className="relative py-16 sm:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          
          <div className="flex items-center gap-2 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C66A3D]" />
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#78726A]">
              Selected Archive
            </span>
          </div>

          <h1 className="font-editorial text-5xl sm:text-7xl lg:text-8xl font-normal tracking-tight text-[#24221F] max-w-4xl leading-[1.02]">
            Commissions &amp; <br />
            <span className="font-editorial italic font-normal text-[#C66A3D]">studio case studies</span>.
          </h1>

          <p className="mt-6 text-base sm:text-lg text-[#5A5752] font-light max-w-2xl leading-relaxed">
            A curated body of work spanning brand strategy, editorial web engineering, tactile identity systems, and motion direction.
          </p>

          {/* Filter Pills */}
          <div className="mt-12 flex flex-wrap items-center gap-2.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-[0.14em] transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-[#C66A3D] text-white shadow-[0_4px_16px_rgba(198,106,61,0.25)]"
                    : "bg-[#FFFFFF] border border-[#B9A995]/30 text-[#78726A] hover:text-[#24221F] hover:border-[#24221F]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* Projects Grid */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 mt-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          {filtered.map((proj, idx) => (
            <div
              key={proj.id}
              className={`group flex flex-col justify-between ${idx % 2 === 1 ? "md:translate-y-12" : ""}`}
            >
              {/* Rounded Image Card with Natural Soft Shadow */}
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[30px] bg-[#E8DDCB] shadow-[0_15px_40px_-15px_rgba(36,34,31,0.08)] border border-[#B9A995]/20 group-hover:shadow-[0_25px_55px_-15px_rgba(36,34,31,0.14)] transition-all duration-500">
                <Image
                  src={proj.image}
                  alt={proj.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                
                <div className="absolute top-5 right-5">
                  <span className="px-3.5 py-1 rounded-full text-[10px] font-mono tracking-wider bg-[#FFFFFF]/90 backdrop-blur-md text-[#24221F] border border-[#B9A995]/20 shadow-sm">
                    {proj.year}
                  </span>
                </div>
              </div>

              {/* Caption */}
              <div className="pt-6">
                <div className="flex items-center justify-between text-xs text-[#78726A] uppercase tracking-[0.16em] mb-2 font-medium">
                  <span>{proj.category}</span>
                  <span className="font-mono text-[#B9A995]">{proj.client}</span>
                </div>

                <h2 className="font-editorial text-3xl sm:text-4xl text-[#24221F] group-hover:text-[#C66A3D] transition-colors font-normal leading-snug">
                  {proj.title}
                </h2>

                <p className="mt-2 text-xs sm:text-sm text-[#5A5752] leading-relaxed font-light">
                  {proj.summary}
                </p>

                <div className="mt-4 pt-4 border-t border-[#B9A995]/20 flex items-center justify-between text-xs text-[#78726A]">
                  <span className="font-light">{proj.scope}</span>
                  <Link
                    href={`/contact?project=${encodeURIComponent(proj.title)}`}
                    className="inline-flex items-center gap-1 font-semibold text-[#C66A3D] hover:text-[#B25C31] uppercase tracking-wider text-[11px]"
                  >
                    <span>Inquire Similar</span>
                    <ArrowUpRight size={13} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="max-w-4xl mx-auto px-6 sm:px-8 mt-36 text-center">
        <div className="rounded-[32px] p-12 sm:p-16 bg-[#FFFFFF] border border-[#B9A995]/30 shadow-[0_20px_50px_-15px_rgba(36,34,31,0.08)] space-y-6">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#C66A3D] block">
            Initiate a Collaboration
          </span>
          <h3 className="font-editorial text-3xl sm:text-5xl font-normal text-[#24221F]">
            Have a project in mind?
          </h3>
          <p className="text-sm sm:text-base text-[#5A5752] font-light max-w-lg mx-auto">
            We are currently scheduling commissions for the upcoming season. Let&apos;s discuss your brand vision.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-[#C66A3D] hover:bg-[#B25C31] shadow-[0_8px_20px_rgba(198,106,61,0.25)] transition-all"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
