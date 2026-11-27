"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isAdmin = pathname.startsWith("/admin");

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  if (isAdmin) return null;

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Work", href: "/portfolio" },
    { name: "Studio", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-[#F5F0E7]/90 backdrop-blur-xl border-b border-[#B9A995]/25 py-4 shadow-[0_10px_30px_rgba(36,34,31,0.04)]"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between">
          
          {/* Minimal Logo on the left */}
          <Link href="/" className="group flex items-center gap-2.5">
            <span className="font-editorial text-2xl sm:text-3xl font-semibold tracking-tight text-[#24221F] group-hover:text-[#C66A3D] transition-colors">
              SNAPSEE
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#C66A3D]" />
            <span className="hidden sm:inline-block text-[10px] uppercase tracking-[0.25em] text-[#78726A] font-medium border-l border-[#B9A995]/40 pl-2.5 ml-1">
              Studio
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-xs font-medium uppercase tracking-[0.16em] transition-colors duration-200 ${
                    isActive
                      ? "text-[#C66A3D] font-semibold"
                      : "text-[#5A5752] hover:text-[#24221F]"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Terracotta CTA Button on the right */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-[#C66A3D] hover:bg-[#B25C31] shadow-[0_4px_16px_rgba(198,106,61,0.25)] hover:shadow-[0_6px_20px_rgba(198,106,61,0.35)] transition-all duration-300"
            >
              <span>Start a Project</span>
              <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex items-center gap-3 md:hidden">
            <Link
              href="/contact"
              className="px-4 py-2 rounded-full text-xs font-semibold text-white bg-[#C66A3D]"
            >
              Contact
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-[#24221F] hover:text-[#C66A3D] transition-colors"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#F5F0E7] border-b border-[#B9A995]/30 px-6 pt-4 pb-8 shadow-xl animate-in slide-in-from-top duration-300">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-editorial text-2xl text-[#24221F] hover:text-[#C66A3D] transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="pt-6 mt-6 border-t border-[#B9A995]/20 flex flex-col gap-3">
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3.5 rounded-full text-center text-xs font-semibold uppercase tracking-wider text-white bg-[#C66A3D]"
            >
              Start a Project
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
