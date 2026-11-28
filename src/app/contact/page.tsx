"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Phone,
  Mail,
  MessageCircle,
  Clock,
  ShieldCheck,
} from "lucide-react";
import { trackConversionEvent } from "@/components/ui/Analytics";

function ContactFormInner() {
  const searchParams = useSearchParams();

  // Form Fields
  const [fullName, setFullName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [industry, setIndustry] = useState("Luxury & D2C");
  const [servicesRequired, setServicesRequired] = useState<string[]>([]);
  const [interestedPlan, setInterestedPlan] = useState("Growth Plan (₹19,999/mo)");
  const [monthlyBudget, setMonthlyBudget] = useState("₹1,00,000 - ₹2,50,000");
  const [projectDetails, setProjectDetails] = useState("");
  const [preferredContact, setPreferredContact] = useState<"whatsapp" | "email" | "phone">("whatsapp");
  const [honeypot, setHoneypot] = useState(""); // Anti-spam

  // Status & Feedback
  const [loading, setLoading] = useState(false);
  const [successId, setSuccessId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Auto-fill from query parameters
  useEffect(() => {
    const serviceParam = searchParams.get("service");
    const planParam = searchParams.get("plan");
    const budgetParam = searchParams.get("budget");
    const projectParam = searchParams.get("project");

    if (serviceParam) {
      setServicesRequired([serviceParam]);
    }
    if (planParam) {
      setInterestedPlan(planParam);
    }
    if (budgetParam) {
      setMonthlyBudget(budgetParam);
    }
    if (projectParam) {
      setProjectDetails(`Interested in a commission similar to ${projectParam}. `);
    }
  }, [searchParams]);

  const availableServices = [
    "Brand Identity",
    "Editorial Web Design",
    "Digital Product Design",
    "Motion & 3D Visuals",
    "Meta Ads Management",
    "Performance Marketing",
    "Lead Generation",
    "Social Media Marketing",
    "Brand Strategy",
    "Packaging & Print Collateral",
  ];

  const handleServiceToggle = (srv: string) => {
    if (servicesRequired.includes(srv)) {
      setServicesRequired(servicesRequired.filter((s) => s !== srv));
    } else {
      setServicesRequired([...servicesRequired, srv]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!fullName.trim() || !businessName.trim() || !email.trim() || !phone.trim()) {
      setErrorMessage("Please fill in all mandatory contact information.");
      return;
    }
    if (servicesRequired.length === 0) {
      setErrorMessage("Please select at least one discipline you are interested in.");
      return;
    }
    if (projectDetails.trim().length < 10) {
      setErrorMessage("Please provide a brief description of your project vision (at least 10 characters).");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          businessName,
          email,
          phone,
          websiteUrl,
          industry,
          servicesRequired,
          interestedPlan,
          monthlyBudget,
          projectDetails,
          preferredContact,
          honeypot,
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setSuccessId(data.enquiryId);
        trackConversionEvent("generate_lead", {
          value: monthlyBudget,
          currency: "INR",
          enquiry_id: data.enquiryId,
        });
      } else {
        setErrorMessage(data.message || "Failed to submit enquiry. Please try again.");
      }
    } catch {
      setErrorMessage("Network error occurred. Please check your connection or reach us on WhatsApp.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      
      {/* Left Column: Direct Communication & Studio Commitments */}
      <div className="lg:col-span-4 space-y-8">
        <div className="rounded-[28px] p-8 bg-[#FFFFFF] border border-[#B9A995]/30 space-y-6 shadow-[0_15px_40px_-15px_rgba(36,34,31,0.06)]">
          <h2 className="font-editorial text-2xl font-normal text-[#24221F]">Direct Correspondence</h2>
          <p className="text-xs text-[#5A5752] font-light leading-relaxed">
            Prefer an immediate conversation? Reach our founding directors directly via WhatsApp, phone, or email.
          </p>

          <div className="space-y-3.5 pt-2 text-sm">
            <a
              href="https://wa.me/919695478967"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#F8ECE4] border border-[#C66A3D]/30 hover:bg-[#F5E2D6] transition-colors"
            >
              <MessageCircle size={18} className="text-[#C66A3D]" />
              <div>
                <div className="text-[11px] text-[#78726A] uppercase tracking-wider">WhatsApp Studio</div>
                <div className="font-semibold text-[#24221F] text-xs sm:text-sm">+91 96954 78967</div>
              </div>
            </a>

            <a
              href="tel:+919695478967"
              className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#F5F0E7] border border-[#B9A995]/25 hover:border-[#C66A3D]/40 transition-colors"
            >
              <Phone size={18} className="text-[#C66A3D]" />
              <div>
                <div className="text-[11px] text-[#78726A] uppercase tracking-wider">Telephone</div>
                <div className="font-semibold text-[#24221F] text-xs sm:text-sm">+91 96954 78967</div>
              </div>
            </a>

            <a
              href="mailto:snapsee@snapseeh.site"
              className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#F5F0E7] border border-[#B9A995]/25 hover:border-[#C66A3D]/40 transition-colors"
            >
              <Mail size={18} className="text-[#C66A3D]" />
              <div>
                <div className="text-[11px] text-[#78726A] uppercase tracking-wider">Electronic Mail</div>
                <div className="font-semibold text-[#24221F] text-xs sm:text-sm">snapsee@snapseeh.site</div>
              </div>
            </a>
          </div>
        </div>

        {/* Studio Standard */}
        <div className="rounded-[28px] p-8 bg-[#FFFFFF] border border-[#B9A995]/30 space-y-4 shadow-[0_15px_40px_-15px_rgba(36,34,31,0.06)]">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#78726A]">
            The Studio Commitment
          </h3>
          <div className="space-y-3.5 text-xs text-[#5A5752] font-light">
            <div className="flex items-start gap-2.5">
              <Clock size={15} className="text-[#C66A3D] shrink-0 mt-0.5" />
              <span>Personal director response within 2–4 business hours</span>
            </div>
            <div className="flex items-start gap-2.5">
              <ShieldCheck size={15} className="text-[#C66A3D] shrink-0 mt-0.5" />
              <span>Strict NDA &amp; intellectual property confidentiality</span>
            </div>
            <div className="flex items-start gap-2.5">
              <CheckCircle2 size={15} className="text-[#C66A3D] shrink-0 mt-0.5" />
              <span>100% ownership of all brand &amp; digital assets</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Complete Enquiry Form */}
      <div className="lg:col-span-8">
        <div className="rounded-[32px] p-8 sm:p-12 bg-[#FFFFFF] border border-[#B9A995]/30 relative shadow-[0_20px_50px_-15px_rgba(36,34,31,0.06)]">
          {successId ? (
            <div className="py-12 text-center space-y-6 animate-in zoom-in-95 duration-300">
              <div className="w-16 h-16 rounded-full bg-[#F8ECE4] text-[#C66A3D] border border-[#C66A3D]/30 flex items-center justify-center mx-auto">
                <CheckCircle2 size={32} />
              </div>
              <div>
                <h2 className="font-editorial text-3xl sm:text-4xl font-normal text-[#24221F]">
                  Commission Enquiry Received
                </h2>
                <p className="mt-2 text-sm text-[#5A5752] font-light max-w-lg mx-auto">
                  Thank you, <strong className="text-[#24221F] font-medium">{fullName}</strong>. Your brief has been logged with our studio directors.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#F5F0E7] border border-[#B9A995]/30 max-w-md mx-auto text-left space-y-2">
                <div className="text-xs text-[#78726A]">Reference Tracking ID:</div>
                <div className="text-2xl font-normal text-[#C66A3D] font-mono">
                  {successId}
                </div>
                <div className="text-[11px] text-[#5A5752] pt-2 border-t border-[#B9A995]/20 font-light">
                  We will review your brief and reach out via <strong className="text-[#24221F] uppercase font-medium">{preferredContact}</strong> shortly.
                </div>
              </div>

              <button
                onClick={() => {
                  setSuccessId(null);
                  setProjectDetails("");
                }}
                className="px-6 py-2.5 rounded-full bg-[#F5F0E7] hover:bg-[#E8DDCB] border border-[#B9A995]/30 text-xs font-semibold text-[#24221F] transition-colors"
              >
                Submit Another Brief
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              {errorMessage && (
                <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                  <AlertCircle size={16} className="shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Anti-spam honeypot */}
              <div className="hidden" aria-hidden="true">
                <input
                  type="text"
                  name="honeypot"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              {/* Section 1: Contact Details */}
              <div>
                <h3 className="text-[11px] uppercase font-semibold tracking-[0.2em] text-[#C66A3D] mb-5">
                  01. Contact &amp; Brand Information
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-medium text-[#24221F] mb-1.5">
                      Full Name <span className="text-[#C66A3D]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Helena"
                      className="w-full bg-[#F5F0E7]/60 border border-[#B9A995]/30 rounded-xl px-4 py-3 text-xs sm:text-sm text-[#24221F] placeholder-[#78726A]/60 focus:outline-none focus:border-[#C66A3D] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#24221F] mb-1.5">
                      Company / Studio Name <span className="text-[#C66A3D]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="e.g. Maison Alabaster"
                      className="w-full bg-[#F5F0E7]/60 border border-[#B9A995]/30 rounded-xl px-4 py-3 text-xs sm:text-sm text-[#24221F] placeholder-[#78726A]/60 focus:outline-none focus:border-[#C66A3D] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#24221F] mb-1.5">
                      Work Email Address <span className="text-[#C66A3D]">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full bg-[#F5F0E7]/60 border border-[#B9A995]/30 rounded-xl px-4 py-3 text-xs sm:text-sm text-[#24221F] placeholder-[#78726A]/60 focus:outline-none focus:border-[#C66A3D] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#24221F] mb-1.5">
                      Phone Number <span className="text-[#C66A3D]">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +91 98765 43210"
                      className="w-full bg-[#F5F0E7]/60 border border-[#B9A995]/30 rounded-xl px-4 py-3 text-xs sm:text-sm text-[#24221F] placeholder-[#78726A]/60 focus:outline-none focus:border-[#C66A3D] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#24221F] mb-1.5">
                      Website URL <span className="text-[#78726A] font-normal">(optional)</span>
                    </label>
                    <input
                      type="url"
                      value={websiteUrl}
                      onChange={(e) => setWebsiteUrl(e.target.value)}
                      placeholder="https://yourbrand.com"
                      className="w-full bg-[#F5F0E7]/60 border border-[#B9A995]/30 rounded-xl px-4 py-3 text-xs sm:text-sm text-[#24221F] placeholder-[#78726A]/60 focus:outline-none focus:border-[#C66A3D] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#24221F] mb-1.5">
                      Industry / Sector
                    </label>
                    <select
                      value={industry}
                      onChange={(e) => setIndustry(e.target.value)}
                      className="w-full bg-[#F5F0E7]/60 border border-[#B9A995]/30 rounded-xl px-4 py-3 text-xs sm:text-sm text-[#24221F] focus:outline-none focus:border-[#C66A3D] transition-colors"
                    >
                      <option value="Luxury & D2C">Luxury &amp; D2C</option>
                      <option value="Architecture & Interiors">Architecture &amp; Interiors</option>
                      <option value="B2B & SaaS">B2B &amp; Technology</option>
                      <option value="Hospitality & Culture">Hospitality &amp; Culture</option>
                      <option value="Healthcare & Wellness">Healthcare &amp; Wellness</option>
                      <option value="Finance & Advisory">Finance &amp; Advisory</option>
                      <option value="Other">Other Sector</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Section 2: Disciplines Selection */}
              <div className="pt-6 border-t border-[#B9A995]/20">
                <label className="block text-[11px] uppercase font-semibold tracking-[0.2em] text-[#C66A3D] mb-4">
                  02. Disciplines Required (Select all that apply) <span className="text-[#C66A3D]">*</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {availableServices.map((srv) => {
                    const isSelected = servicesRequired.includes(srv);
                    return (
                      <button
                        type="button"
                        key={srv}
                        onClick={() => handleServiceToggle(srv)}
                        className={`p-3.5 rounded-xl text-left text-xs font-medium border transition-all flex items-center justify-between ${
                          isSelected
                            ? "bg-[#F8ECE4] border-[#C66A3D] text-[#24221F]"
                            : "bg-[#F5F0E7]/40 border-[#B9A995]/25 text-[#5A5752] hover:text-[#24221F] hover:border-[#B9A995]"
                        }`}
                      >
                        <span>{srv}</span>
                        <div
                          className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ml-2 ${
                            isSelected
                              ? "border-[#C66A3D] bg-[#C66A3D] text-white"
                              : "border-[#B9A995]"
                          }`}
                        >
                          {isSelected && <CheckCircle2 size={11} />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Section 3: Package, Budget & Vision */}
              <div className="pt-6 border-t border-[#B9A995]/20 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-medium text-[#24221F] mb-1.5">
                      Engagement Model
                    </label>
                    <select
                      value={interestedPlan}
                      onChange={(e) => setInterestedPlan(e.target.value)}
                      className="w-full bg-[#F5F0E7]/60 border border-[#B9A995]/30 rounded-xl px-4 py-3 text-xs sm:text-sm text-[#24221F] focus:outline-none focus:border-[#C66A3D] transition-colors"
                    >
                      <option value="Starter Plan (₹9,999/mo)">Starter Plan – ₹9,999/month</option>
                      <option value="Growth Plan (₹19,999/mo)">Growth Plan – ₹19,999/month</option>
                      <option value="Premium Plan (₹39,999/mo)">Premium Plan – ₹39,999/month</option>
                      <option value="Custom Scope Retainer">Bespoke Studio Commission</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#24221F] mb-1.5">
                      Estimated Monthly Budget <span className="text-[#C66A3D]">*</span>
                    </label>
                    <select
                      value={monthlyBudget}
                      onChange={(e) => setMonthlyBudget(e.target.value)}
                      className="w-full bg-[#F5F0E7]/60 border border-[#B9A995]/30 rounded-xl px-4 py-3 text-xs sm:text-sm text-[#24221F] focus:outline-none focus:border-[#C66A3D] transition-colors"
                    >
                      <option value="₹30,000 - ₹50,000">₹30,000 - ₹50,000 / month</option>
                      <option value="₹50,000 - ₹1,00,000">₹50,000 - ₹1,00,000 / month</option>
                      <option value="₹1,00,000 - ₹2,50,000">₹1,00,000 - ₹2,50,000 / month</option>
                      <option value="₹2,50,000 - ₹5,00,000">₹2,50,000 - ₹5,00,000 / month</option>
                      <option value="₹5,00,000+ (Enterprise)">₹5,00,000+ / month (Enterprise)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#24221F] mb-1.5">
                    Project Vision &amp; Timeline <span className="text-[#C66A3D]">*</span>
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={projectDetails}
                    onChange={(e) => setProjectDetails(e.target.value)}
                    placeholder="Share your brand objectives, aesthetic inspirations, target launch window, and key goals..."
                    className="w-full bg-[#F5F0E7]/60 border border-[#B9A995]/30 rounded-xl px-4 py-3 text-xs sm:text-sm text-[#24221F] placeholder-[#78726A]/60 focus:outline-none focus:border-[#C66A3D] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#24221F] mb-2">
                    Preferred Mode of Contact
                  </label>
                  <div className="flex flex-wrap gap-3">
                    {(["whatsapp", "email", "phone"] as const).map((method) => (
                      <label
                        key={method}
                        className={`flex items-center gap-2 px-4 py-2.5 rounded-full border cursor-pointer text-xs font-medium uppercase tracking-wider transition-colors ${
                          preferredContact === method
                            ? "bg-[#F8ECE4] border-[#C66A3D] text-[#24221F]"
                            : "bg-[#F5F0E7]/40 border-[#B9A995]/25 text-[#78726A]"
                        }`}
                      >
                        <input
                          type="radio"
                          name="preferredContact"
                          checked={preferredContact === method}
                          onChange={() => setPreferredContact(method)}
                          className="accent-[#C66A3D]"
                        />
                        <span>{method}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-6 border-t border-[#B9A995]/20">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 rounded-full bg-[#C66A3D] hover:bg-[#B25C31] text-white text-xs font-semibold uppercase tracking-wider shadow-[0_8px_24px_rgba(198,106,61,0.25)] transition-all flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <span>Submitting Brief...</span>
                  ) : (
                    <>
                      <span>Submit Commission Enquiry</span>
                      <Send size={14} />
                    </>
                  )}
                </button>
                <p className="text-[11px] text-[#78726A] text-center mt-3 font-light">
                  All correspondence is treated with strict studio confidentiality.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <div className="pt-28 pb-24 bg-[#F5F0E7] min-h-screen text-[#24221F]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="max-w-3xl mb-16 pt-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C66A3D]" />
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#78726A]">
              Initiate a Conversation
            </span>
          </div>
          <h1 className="font-editorial text-5xl sm:text-7xl font-normal text-[#24221F] tracking-tight leading-[1.05]">
            Let&apos;s craft something <br />
            <span className="font-editorial italic font-normal text-[#C66A3D]">timeless together</span>.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#5A5752] font-light leading-relaxed">
            Tell us about your brand vision and timeline. Our studio directors will respond with a thoughtful perspective within 2–4 hours.
          </p>
        </div>

        <Suspense fallback={<div className="py-24 text-center text-[#78726A] text-sm">Loading enquiry form...</div>}>
          <ContactFormInner />
        </Suspense>
      </div>
    </div>
  );
}
