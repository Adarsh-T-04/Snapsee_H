"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Inbox,
  Users,
  CreditCard,
  Layers,
  Briefcase,
  ShieldCheck,
  LogOut,
  ExternalLink,
  Menu,
  X,
  Loader2,
} from "lucide-react";

interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: string;
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [checking, setChecking] = useState(true);

  const isPublicAdminPage =
    pathname === "/admin/login" || pathname === "/admin/reset-password";

  useEffect(() => {
    if (isPublicAdminPage) {
      setChecking(false);
      return;
    }

    let cancelled = false;
    setChecking(true);

    fetch("/api/admin/auth/me", { cache: "no-store" })
      .then(async (res) => {
        if (!res.ok) {
          throw new Error("Unauthorized");
        }
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        if (!data?.authenticated || data?.user?.role !== "SUPERADMIN") {
          router.replace("/admin/login");
          return;
        }
        setUser(data.user);
        setChecking(false);
      })
      .catch(() => {
        if (!cancelled) {
          router.replace("/admin/login");
        }
      });

    return () => {
      cancelled = true;
    };
  }, [pathname, isPublicAdminPage, router]);

  const handleLogout = async () => {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    setUser(null);
    router.replace("/admin/login");
    router.refresh();
  };

  if (isPublicAdminPage) {
    return <>{children}</>;
  }

  if (checking || !user) {
    return (
      <div className="min-h-screen bg-[#1A1816] flex items-center justify-center text-zinc-300">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-7 h-7 animate-spin text-[#C66A3D]" />
          <span className="text-xs uppercase tracking-widest text-zinc-400">
            Verifying Superadmin Session...
          </span>
        </div>
      </div>
    );
  }

  const navItems = [
    { label: "Dashboard Overview", href: "/admin", icon: LayoutDashboard },
    { label: "Enquiries & Leads", href: "/admin/enquiries", icon: Inbox },
    { label: "Client Retainers", href: "/admin/clients", icon: Users },
    { label: "Pricing & Plans", href: "/admin/pricing", icon: CreditCard },
    { label: "Agency Services", href: "/admin/services", icon: Layers },
    { label: "Portfolio & Work", href: "/admin/portfolio", icon: Briefcase },
    { label: "Security & Password", href: "/admin/security", icon: ShieldCheck },
  ];

  return (
    <div className="min-h-screen bg-agency-darker flex text-zinc-100">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-agency-dark border-r border-white/10 p-6 justify-between shrink-0">
        <div className="space-y-8">
          <Link href="/admin" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl bg-[#C66A3D] flex items-center justify-center font-black text-white text-lg shadow-lg">
              S
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg tracking-tight text-white">
                SNAPSEE
              </span>
              <span className="text-[9px] uppercase tracking-wider text-[#C66A3D] font-semibold">
                Superadmin Console
              </span>
            </div>
          </Link>

          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                pathname === item.href ||
                (item.href === "/admin" && pathname === "/admin/dashboard");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? "bg-[#C66A3D] text-white shadow-lg shadow-[#C66A3D]/20"
                      : "text-zinc-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <Icon size={16} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="space-y-4 pt-6 border-t border-white/10">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between text-xs text-zinc-400 hover:text-white px-2 py-1.5 rounded-lg hover:bg-white/5 transition-colors"
          >
            <span className="flex items-center gap-2">
              <ExternalLink size={14} /> View Live Website
            </span>
          </Link>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors"
          >
            <LogOut size={15} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b border-white/10 bg-agency-dark/80 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
              className="lg:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-zinc-300"
              aria-label="Toggle admin navigation"
            >
              {mobileNavOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
            <div className="text-xs text-zinc-400 hidden sm:block">
              Signed in as <strong className="text-white">{user.email}</strong>{" "}
              <span className="ml-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#C66A3D]/20 text-[#C66A3D] border border-[#C66A3D]/30">
                {user.role}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Session Verified
            </span>
            <button
              onClick={handleLogout}
              className="hidden sm:flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white px-3 py-1.5 rounded-lg border border-white/10 hover:bg-white/5"
            >
              <LogOut size={13} />
              <span>Sign Out</span>
            </button>
          </div>
        </header>

        {mobileNavOpen && (
          <div className="lg:hidden bg-agency-dark border-b border-white/10 p-4 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileNavOpen(false)}
                  className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold text-zinc-300 hover:text-white hover:bg-white/5"
                >
                  <Icon size={16} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
            <div className="pt-2 border-t border-white/10 flex justify-between">
              <Link
                href="/"
                target="_blank"
                className="text-xs text-zinc-400 hover:text-white"
              >
                View Site →
              </Link>
              <button
                onClick={handleLogout}
                className="text-xs text-red-400 font-bold"
              >
                Sign Out
              </button>
            </div>
          </div>
        )}

        <main className="p-6 sm:p-8 max-w-7xl w-full mx-auto flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}
