"use client";

import React, { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Lock, Mail, ArrowRight, AlertCircle, Eye, EyeOff, ShieldCheck } from "lucide-react";

function AdminLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        const redirectTarget = searchParams.get("redirect");
        const safeRedirect =
          redirectTarget &&
          redirectTarget.startsWith("/admin") &&
          !redirectTarget.startsWith("//")
            ? redirectTarget
            : "/admin";
        router.replace(safeRedirect);
        router.refresh();
      } else {
        setError(data.message || "Invalid email or password");
      }
    } catch {
      setError("An error occurred during authentication");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#1A1816] flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-3xl p-8 sm:p-10 bg-[#24221F] border border-white/10 shadow-2xl relative">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2.5 mb-4 group">
            <div className="w-10 h-10 rounded-xl bg-[#C66A3D] flex items-center justify-center font-black text-white text-xl shadow-lg">
              S
            </div>
            <span className="font-editorial text-2xl tracking-tight text-[#F5F0E7]">
              SNAPSEE
            </span>
          </Link>
          <h1 className="text-xl font-bold text-white tracking-tight">
            Superadmin Console
          </h1>
          <p className="text-xs text-[#B9A995] mt-1">
            Sign in with your administrator credentials to manage Snapsee.
          </p>
        </div>

        {error && (
          <div className="mb-6 p-3.5 rounded-xl bg-red-500/10 border border-red-500/25 text-red-300 text-xs flex items-center gap-2">
            <AlertCircle size={15} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#E8DDCB] mb-1.5">
              Administrator Email
            </label>
            <div className="relative">
              <Mail
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#78726A]"
                size={16}
              />
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#1A1816] border border-white/15 rounded-xl pl-10 pr-4 py-3 text-xs sm:text-sm text-white placeholder-[#78726A] focus:outline-none focus:border-[#C66A3D] transition-colors"
                placeholder="snapsee@snapsee.snapseeh.site"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-semibold text-[#E8DDCB]">
                Password
              </label>
              <Link
                href="/admin/reset-password"
                className="text-[11px] text-[#C66A3D] hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <Lock
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#78726A]"
                size={16}
              />
              <input
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#1A1816] border border-white/15 rounded-xl pl-10 pr-10 py-3 text-xs sm:text-sm text-white placeholder-[#78726A] focus:outline-none focus:border-[#C66A3D] transition-colors"
                placeholder="••••••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#78726A] hover:text-white"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-3.5 rounded-xl bg-[#C66A3D] hover:bg-[#B25C31] text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-[#C66A3D]/20 transition-all flex items-center justify-center gap-2 disabled:opacity-60"
          >
            <span>{loading ? "Authenticating..." : "Sign In to Console"}</span>
            <ArrowRight size={14} />
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-center gap-2 text-[11px] text-[#78726A]">
          <ShieldCheck size={13} className="text-[#C66A3D]" />
          <span>Protected by server-side sessions &amp; brute-force lockout</span>
        </div>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#1A1816] flex items-center justify-center text-xs text-zinc-400">
          Loading...
        </div>
      }
    >
      <AdminLoginForm />
    </Suspense>
  );
}
