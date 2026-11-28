"use client";

import React, { useState } from "react";
import { ChevronDown, Search, MessageCircle } from "lucide-react";
import { initialFAQs } from "@/lib/data-store";

export default function FAQPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [openIdx, setOpenIdx] = useState<string | null>(initialFAQs[0].id);

  const categories = ["ALL", "General", "Pricing", "Ad Spend", "Onboarding", "Services"];

  const filtered = initialFAQs.filter((faq) => {
    const matchesCat = selectedCategory === "ALL" || faq.category === selectedCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(search.toLowerCase()) ||
      faq.answer.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const toggle = (id: string) => {
    setOpenIdx(openIdx === id ? null : id);
  };

  return (
    <div className="pt-28 pb-24 bg-[#F5F0E7] min-h-screen text-[#24221F]">
      
      {/* Page Header */}
      <section className="relative py-16 sm:py-24 overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C66A3D]" />
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#78726A]">
              Studio Knowledge Base
            </span>
          </div>

          <h1 className="font-editorial text-5xl sm:text-7xl font-normal tracking-tight text-[#24221F] leading-[1.05]">
            Frequently asked <br />
            <span className="font-editorial italic font-normal text-[#C66A3D]">questions</span>.
          </h1>

          <p className="mt-5 text-base sm:text-lg text-[#5A5752] font-light max-w-xl mx-auto">
            Clarity on our retainers, asset ownership, design timelines, and studio working process.
          </p>

          {/* Search Box */}
          <div className="mt-8 relative max-w-xl mx-auto">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-[#78726A]" size={17} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search topics (e.g. ad spend, GST, timeline)..."
              className="w-full bg-[#FFFFFF] border border-[#B9A995]/30 rounded-full pl-12 pr-5 py-4 text-xs sm:text-sm text-[#24221F] placeholder-[#78726A]/70 shadow-sm focus:outline-none focus:border-[#C66A3D] transition-colors"
            />
          </div>

          {/* Category Tabs */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                  selectedCategory === cat
                    ? "bg-[#C66A3D] text-white shadow-sm"
                    : "bg-[#FFFFFF] border border-[#B9A995]/30 text-[#78726A] hover:text-[#24221F]"
                }`}
              >
                {cat === "ALL" ? "All" : cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs List */}
      <section className="max-w-4xl mx-auto px-6 sm:px-8 mt-2">
        {filtered.length === 0 ? (
          <div className="rounded-[28px] p-12 text-center text-[#78726A] text-sm bg-[#FFFFFF] border border-[#B9A995]/30">
            No questions matching &ldquo;{search}&rdquo;. Reach our directors directly via WhatsApp.
          </div>
        ) : (
          <div className="space-y-3.5">
            {filtered.map((faq) => {
              const isOpen = openIdx === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl overflow-hidden transition-all duration-300 ${
                    isOpen
                      ? "bg-[#FFFFFF] border border-[#C66A3D]/40 shadow-[0_12px_30px_-10px_rgba(36,34,31,0.06)]"
                      : "bg-[#FFFFFF]/80 border border-[#B9A995]/25 hover:border-[#B9A995]"
                  }`}
                >
                  <button
                    onClick={() => toggle(faq.id)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                  >
                    <span className="font-editorial text-lg sm:text-xl font-normal text-[#24221F] pr-2">
                      {faq.question}
                    </span>
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                        isOpen
                          ? "rotate-180 bg-[#C66A3D] text-white"
                          : "bg-[#F5F0E7] text-[#78726A]"
                      }`}
                    >
                      <ChevronDown size={16} />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-2 text-xs sm:text-sm text-[#5A5752] font-light leading-relaxed border-t border-[#B9A995]/15">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* WhatsApp Quick Assist */}
        <div className="mt-16 rounded-[28px] p-8 sm:p-10 bg-[#FFFFFF] border border-[#B9A995]/30 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-[0_15px_40px_-15px_rgba(36,34,31,0.06)]">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="font-editorial text-2xl font-normal text-[#24221F]">Have a specific question?</h3>
            <p className="text-xs text-[#5A5752] font-light">Our studio directors respond directly on WhatsApp.</p>
          </div>
          <a
            href="https://wa.me/919695478967"
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-3.5 rounded-full bg-[#C66A3D] hover:bg-[#B25C31] text-white text-xs font-semibold uppercase tracking-wider flex items-center gap-2 shadow-sm shrink-0 transition-all"
          >
            <MessageCircle size={15} />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </section>

    </div>
  );
}
