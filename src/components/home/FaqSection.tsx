"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, ArrowRight, Flame } from "lucide-react";
import { initialFAQs } from "@/lib/data-store";

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const faqs = initialFAQs.slice(0, 5);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section className="py-24 bg-[#080808] relative overflow-hidden border-t border-white/[0.06]" id="faq">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#FF2418]/30 bg-[#FF2418]/[0.08] mb-4">
            <Flame size={13} className="text-[#FF2418] fill-[#FF2418]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF6B24]">
              Common Questions
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            Frequently Asked <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF2418] via-[#FF6B24] to-white">
              Questions
            </span>
          </h2>
          
          <p className="mt-3 text-base text-[#B5B5B5]">
            Clear, upfront answers on budgets, contract lengths, deliverability, and our working style.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3.5">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={faq.id}
                className={`rounded-2xl overflow-hidden transition-all duration-300 ${
                  isOpen
                    ? "bg-[#151515] border border-[#FF2418]/40 shadow-lg shadow-[#FF2418]/10"
                    : "bg-[#121212] border border-white/[0.06] hover:border-white/[0.12]"
                }`}
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className="font-display text-base font-bold text-white pr-2">
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen
                        ? "rotate-180 bg-[#FF2418] text-white shadow-[0_0_15px_rgba(255,36,24,0.5)]"
                        : "bg-white/[0.05] text-[#B5B5B5]"
                    }`}
                  >
                    <ChevronDown size={17} />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-[#B5B5B5] leading-relaxed border-t border-white/[0.06] animate-in fade-in duration-200">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer Link */}
        <div className="mt-10 text-center">
          <Link
            href="/faq"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF6B24] hover:text-white transition-colors"
          >
            <span>Read All Agency FAQs in Knowledge Base</span>
            <ArrowRight size={14} className="text-[#FF2418]" />
          </Link>
        </div>

      </div>
    </section>
  );
}
