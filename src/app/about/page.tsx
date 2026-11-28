import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Target, Sparkles } from "lucide-react";
import { agencyTeamMembers, agencyAchievements } from "@/lib/data-store";

export default function AboutPage() {
  return (
    <div className="pt-28 pb-24 bg-[#F5F0E7] min-h-screen text-[#24221F]">
      
      {/* Hero Header */}
      <section className="relative py-16 sm:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C66A3D]" />
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#78726A]">
              The Studio &amp; Manifesto
            </span>
          </div>

          <h1 className="font-editorial text-5xl sm:text-7xl lg:text-8xl font-normal tracking-tight text-[#24221F] max-w-5xl leading-[1.02]">
            Architects of <span className="font-editorial italic font-normal text-[#C66A3D]">enduring brands</span> &amp; refined digital craft.
          </h1>

          <p className="mt-6 text-base sm:text-xl text-[#5A5752] font-light max-w-2xl leading-relaxed">
            Snapsee was founded on a deliberate premise: modern brands don&apos;t need fleeting noise. They require strategic clarity, editorial poise, and timeless visual systems.
          </p>
        </div>
      </section>

      {/* Atmospheric Studio Photograph Banner */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="relative aspect-[16/8] w-full rounded-[32px] overflow-hidden bg-[#E8DDCB] shadow-[0_20px_50px_-15px_rgba(36,34,31,0.08)] border border-[#B9A995]/25">
          <Image
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80"
            alt="Snapsee Design Studio Interior"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#24221F]/30 via-transparent to-transparent pointer-events-none" />
        </div>
      </section>

      {/* Operational Standards Bar */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 mt-16">
        <div className="rounded-[28px] p-8 sm:p-12 bg-[#FFFFFF] border border-[#B9A995]/30 shadow-[0_15px_40px_-15px_rgba(36,34,31,0.06)] grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {agencyAchievements.map((ach, idx) => (
            <div key={idx} className="space-y-1.5">
              <div className="font-editorial text-4xl sm:text-5xl font-normal text-[#C66A3D]">
                {ach.number}
              </div>
              <div className="text-xs sm:text-sm text-[#5A5752] font-light">
                {ach.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 mt-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-[28px] p-8 sm:p-12 bg-[#FFFFFF] border border-[#B9A995]/30 shadow-[0_10px_30px_-10px_rgba(36,34,31,0.05)] space-y-5">
            <div className="w-11 h-11 rounded-2xl bg-[#F5F0E7] text-[#C66A3D] border border-[#B9A995]/30 flex items-center justify-center">
              <Target size={20} />
            </div>
            <h2 className="font-editorial text-3xl font-normal text-[#24221F]">Our Mission</h2>
            <p className="text-sm sm:text-base text-[#5A5752] font-light leading-relaxed">
              To partner with visionary businesses to build distinctive, high-performing brand identities and digital experiences that elevate market perception without clutter.
            </p>
          </div>

          <div className="rounded-[28px] p-8 sm:p-12 bg-[#FFFFFF] border border-[#B9A995]/30 shadow-[0_10px_30px_-10px_rgba(36,34,31,0.05)] space-y-5">
            <div className="w-11 h-11 rounded-2xl bg-[#F5F0E7] text-[#C66A3D] border border-[#B9A995]/30 flex items-center justify-center">
              <Sparkles size={20} />
            </div>
            <h2 className="font-editorial text-3xl font-normal text-[#24221F]">Our Philosophy</h2>
            <p className="text-sm sm:text-base text-[#5A5752] font-light leading-relaxed">
              We treat design as an architectural discipline—uniting editorial typography, warm natural palettes, and sub-second web engineering into cohesive brand worlds.
            </p>
          </div>
        </div>
      </section>

      {/* Core Leadership & Team */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 mt-24" id="team">
        <div className="max-w-2xl mb-14">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C66A3D]" />
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#78726A]">
              Leadership &amp; Practice
            </span>
          </div>
          <h2 className="font-editorial text-4xl sm:text-5xl font-normal text-[#24221F] tracking-tight">
            The minds behind the <span className="italic text-[#C66A3D]">studio</span>.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {agencyTeamMembers.map((member) => (
            <div
              key={member.id}
              className="rounded-[28px] p-8 bg-[#FFFFFF] border border-[#B9A995]/30 shadow-[0_10px_30px_-10px_rgba(36,34,31,0.05)] hover:border-[#C66A3D]/40 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-16 h-16 rounded-2xl bg-[#E8DDCB] border border-[#B9A995]/30 flex items-center justify-center font-editorial italic text-2xl text-[#C66A3D] mb-6">
                  {member.name.charAt(0)}
                </div>
                <h3 className="font-editorial text-2xl font-normal text-[#24221F]">{member.name}</h3>
                <div className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[#C66A3D] mt-1">
                  {member.role}
                </div>
                <p className="text-xs sm:text-sm text-[#5A5752] font-light mt-4 leading-relaxed">
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="max-w-4xl mx-auto px-6 sm:px-8 mt-28 text-center">
        <div className="rounded-[32px] p-12 sm:p-16 bg-[#FFFFFF] border border-[#B9A995]/30 shadow-[0_20px_50px_-15px_rgba(36,34,31,0.08)] space-y-6">
          <h2 className="font-editorial text-3xl sm:text-5xl font-normal text-[#24221F] tracking-tight">
            Ready to craft something <span className="italic text-[#C66A3D]">lasting</span>?
          </h2>
          <p className="text-sm sm:text-base text-[#5A5752] font-light max-w-xl mx-auto">
            Let&apos;s evaluate your brand architecture and chart your next phase of considered growth.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#C66A3D] hover:bg-[#B25C31] text-white text-xs font-semibold uppercase tracking-wider shadow-[0_8px_20px_rgba(198,106,61,0.25)] transition-all"
            >
              <span>Start a Project</span>
              <ArrowUpRight size={14} />
            </Link>
            <Link
              href="/portfolio"
              className="px-8 py-4 rounded-full bg-[#F5F0E7] hover:bg-[#E8DDCB] border border-[#B9A995]/30 text-[#24221F] text-xs font-semibold uppercase tracking-wider transition-all"
            >
              View Selected Work
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
