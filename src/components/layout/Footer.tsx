"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ArrowRight, CheckCircle2 } from "lucide-react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);
  const pathname = usePathname();

  if (pathname.startsWith("/admin")) return null;

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setSubscribed(true);
        setEmail("");
      }
    } catch {
      // Ignored
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="bg-[#24221F] text-[#B9A995] pt-24 pb-12 border-t border-[#383531]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Top Studio Statement & Terracotta CTA */}
        <div className="pb-20 border-b border-[#383531] grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-8">
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C66A3D] block mb-4">
              Initiate a Commission
            </span>
            <h2 className="font-editorial text-4xl sm:text-6xl lg:text-7xl font-normal text-[#F5F0E7] tracking-tight leading-[1.05]">
              Let&apos;s build something <br />
              <span className="italic text-[#C66A3D] font-normal">genuinely extraordinary</span> together.
            </h2>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:items-start lg:items-end gap-4">
            <p className="text-xs sm:text-sm text-[#B9A995] font-light max-w-sm sm:text-left lg:text-right">
              We take on a curated number of identity and digital projects per quarter to maintain uncompromising craft.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-[#C66A3D] hover:bg-[#B25C31] shadow-[0_8px_25px_rgba(198,106,61,0.35)] transition-all duration-300 group"
            >
              <span>Start a Project</span>
              <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Middle Columns: Studio Information & Navigation */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 border-b border-[#383531]">
          
          {/* Logo & Philosophy */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-2">
              <span className="font-editorial text-2xl font-normal tracking-tight text-[#F5F0E7]">
                SNAPSEE
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#C66A3D]" />
            </Link>

            <p className="text-xs sm:text-sm text-[#A89A88] leading-relaxed font-light max-w-sm">
              An independent branding and digital design studio. Creating thoughtful visual identities, architectural web flagships, and tactile design systems.
            </p>

            <div className="pt-2 text-xs space-y-1.5 text-[#E8DDCB]">
              <div className="flex items-center gap-2">
                <span className="text-[#C66A3D] font-mono">E:</span>
                <a href="mailto:snapsee@snapseeh.site" className="hover:text-white transition-colors">
                  snapsee@snapseeh.site
                </a>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#C66A3D] font-mono">T:</span>
                <a href="tel:+919695478967" className="hover:text-white transition-colors">
                  +91 96954 78967
                </a>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5F0E7]">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs text-[#B9A995]">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/portfolio" className="hover:text-white transition-colors">Selected Work</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">The Studio</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Inquiries</Link></li>
            </ul>
          </div>

          {/* Capabilities */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5F0E7]">
              Disciplines
            </h4>
            <ul className="space-y-2.5 text-xs text-[#B9A995]">
              <li><Link href="/services#brand-identity" className="hover:text-white transition-colors">Brand Identity</Link></li>
              <li><Link href="/services#web-design" className="hover:text-white transition-colors">Editorial Web Design</Link></li>
              <li><Link href="/services#product-design" className="hover:text-white transition-colors">Digital Product Design</Link></li>
              <li><Link href="/services#motion-design" className="hover:text-white transition-colors">Motion &amp; 3D Visuals</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Design Systems &amp; Guidelines</Link></li>
            </ul>
          </div>

          {/* Journal Newsletter */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5F0E7]">
              Studio Dispatch
            </h4>
            <p className="text-xs text-[#A89A88] font-light leading-relaxed">
              Occasional essays on design criticism, typography specimens, and studio case studies.
            </p>

            {subscribed ? (
              <div className="p-3 rounded-xl bg-[#2D2A26] border border-[#C66A3D]/40 text-xs text-[#C66A3D] flex items-center gap-2">
                <CheckCircle2 size={15} />
                <span>Subscribed to Studio Dispatch</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex items-center gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="w-full bg-[#1A1816] border border-[#383531] rounded-full px-4 py-2.5 text-xs text-[#F5F0E7] placeholder-[#78726A] focus:outline-none focus:border-[#C66A3D] transition-colors"
                />
                <button
                  type="submit"
                  disabled={loading}
                  aria-label="Subscribe"
                  className="p-2.5 rounded-full bg-[#C66A3D] text-white hover:bg-[#B25C31] transition-colors shrink-0"
                >
                  <ArrowRight size={13} />
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Bottom Bar: Copyright & Location Credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#78726A]">
          <p>
            &copy; {new Date().getFullYear()} Snapsee Studio Pvt. Ltd. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <Link href="/terms" className="hover:text-[#B9A995] transition-colors">Terms of Service</Link>
            <span>•</span>
            <Link href="/privacy" className="hover:text-[#B9A995] transition-colors">Privacy Policy</Link>
            <span>•</span>
            <Link href="/admin/login" className="hover:text-[#B9A995] transition-colors text-[10px]">Portal</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
