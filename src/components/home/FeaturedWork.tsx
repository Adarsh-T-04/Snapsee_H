"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export function FeaturedWork() {
  const projects = [
    {
      id: "proj-1",
      title: "Maison Alabaster",
      category: "Brand Identity & Packaging",
      year: "2024",
      image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1200&q=80",
      description: "Tactile visual identity and custom embossed packaging for an architectural fragrance house based in Grasse.",
    },
    {
      id: "proj-2",
      title: "Aura Ceramics",
      category: "Digital Flagship & E-Commerce",
      year: "2024",
      image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1200&q=80",
      description: "Sub-second editorial web experience celebrating artisanal hand-thrown stoneware and Scandinavian minimalism.",
    },
    {
      id: "proj-3",
      title: "Kobe Atelier",
      category: "Visual System & Art Direction",
      year: "2024",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      description: "Comprehensive brand strategy, bespoke serif typography, and printed editorial lookbooks for high-end residential interiors.",
    },
    {
      id: "proj-4",
      title: "Solene Objects",
      category: "Product Design & 3D Visuals",
      year: "2024",
      image: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1200&q=80",
      description: "Minimalist industrial lighting collection, custom packaging boxes, and digital 3D interactive viewer.",
    },
  ];

  return (
    <section className="py-24 sm:py-32 bg-[#F5F0E7] border-t border-[#B9A995]/20" id="work">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C66A3D]" />
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#78726A]">
                Selected Portfolio
              </span>
            </div>
            <h2 className="font-editorial text-4xl sm:text-6xl font-normal text-[#24221F] tracking-tight">
              Featured <span className="italic font-normal text-[#C66A3D]">works &amp; commissions</span>.
            </h2>
          </div>

          <Link
            href="/portfolio"
            className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#24221F] hover:text-[#C66A3D] transition-colors"
          >
            <span>Explore All Works</span>
            <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

        {/* 2x2 Editorial Grid with Rounded Image Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
          {projects.map((project, idx) => (
            <Link
              key={project.id}
              href={`/portfolio#${project.id}`}
              className={`group flex flex-col justify-between ${idx % 2 === 1 ? "md:translate-y-8" : ""}`}
            >
              {/* Rounded Image Card with Subtle Natural Shadow */}
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] bg-[#E8DDCB] shadow-[0_15px_40px_-15px_rgba(36,34,31,0.08)] border border-[#B9A995]/20 group-hover:shadow-[0_25px_50px_-15px_rgba(36,34,31,0.14)] transition-all duration-500">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                
                {/* Subtle warm tint overlay on hover */}
                <div className="absolute inset-0 bg-[#C66A3D]/0 group-hover:bg-[#C66A3D]/10 transition-colors duration-500" />
                
                {/* Year Pill Tag */}
                <div className="absolute top-5 right-5">
                  <span className="px-3.5 py-1 rounded-full text-[10px] font-mono tracking-wider bg-[#FFFFFF]/90 backdrop-blur-md text-[#24221F] border border-[#B9A995]/20 shadow-sm">
                    {project.year}
                  </span>
                </div>
              </div>

              {/* Elegant Caption Details */}
              <div className="pt-6">
                <div className="flex items-center justify-between text-xs text-[#78726A] uppercase tracking-[0.15em] mb-2 font-medium">
                  <span>{project.category}</span>
                  <span className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 text-[#C66A3D] transition-all">
                    View Project &rarr;
                  </span>
                </div>

                <h3 className="font-editorial text-2xl sm:text-3xl text-[#24221F] group-hover:text-[#C66A3D] transition-colors font-normal leading-snug">
                  {project.title}
                </h3>

                <p className="mt-2 text-xs sm:text-sm text-[#5A5752] leading-relaxed line-clamp-2 font-light">
                  {project.description}
                </p>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
