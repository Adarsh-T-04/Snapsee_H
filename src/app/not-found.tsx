import React from "react";
import Link from "next/link";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#F5F0E7] flex items-center justify-center px-6 py-24 text-center text-[#24221F]">
      <div className="rounded-[32px] p-10 sm:p-16 max-w-lg bg-[#FFFFFF] border border-[#B9A995]/30 space-y-6 shadow-[0_20px_50px_-15px_rgba(36,34,31,0.08)]">
        <div className="w-16 h-16 rounded-2xl bg-[#E8DDCB] border border-[#B9A995]/30 flex items-center justify-center font-editorial italic text-3xl text-[#C66A3D] mx-auto">
          404
        </div>
        <h1 className="font-editorial text-3xl sm:text-4xl font-normal text-[#24221F] tracking-tight">
          Page Not Found
        </h1>
        <p className="text-sm text-[#5A5752] font-light leading-relaxed">
          The page or archive entry you are looking for has been relocated or does not exist. Let&apos;s return you to the studio homepage.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#C66A3D] hover:bg-[#B25C31] text-white text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-colors"
          >
            <Home size={14} />
            <span>Return Home</span>
          </Link>
          <Link
            href="/portfolio"
            className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#F5F0E7] hover:bg-[#E8DDCB] text-[#24221F] text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 border border-[#B9A995]/30 transition-colors"
          >
            <span>View Selected Work</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
