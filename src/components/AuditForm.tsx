"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface AuditFormProps {
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
}

type FormData = {
  name: string;
  email: string;
  phone: string;
  business_name: string;
  business_type: string;
  revenue_range: string;
  team_size: string;
  instagram_url: string;
  facebook_url: string;
  website_url: string;
  current_tools: string[];
  bottleneck_text: string;
};

type FormErrors = Partial<Record<keyof FormData | "urls", string>>;

const BUSINESS_TYPES = ["Coaching", "Agency", "Freelancer", "E-commerce", "Local business", "Creator", "Other"];
const REVENUE_RANGES = ["₹0–50K / month", "₹50K–1L / month", "₹1L–5L / month", "₹5L+ / month"];
const TEAM_SIZES = ["Solo", "2–5 people", "5+ people"];
const TOOLS = ["CRM", "Spreadsheet", "WhatsApp", "Nothing", "Other"];

function validate(d: FormData): FormErrors {
  const e: FormErrors = {};
  if (!d.name.trim()) e.name = "Name is required";
  if (!d.email.trim()) e.email = "Email is required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) e.email = "Enter a valid email address";
  if (!d.business_name.trim()) e.business_name = "Business name is required";
  if (!d.business_type) e.business_type = "Select your business type";
  if (!d.revenue_range) e.revenue_range = "Select your revenue range";
  if (!d.team_size) e.team_size = "Select your team size";
  if (!d.bottleneck_text.trim()) e.bottleneck_text = "This field is required";
  else if (d.bottleneck_text.trim().length < 10) e.bottleneck_text = "Please write at least 10 characters";
  if (!d.instagram_url && !d.facebook_url && !d.website_url)
    e.urls = "At least one URL (Instagram, Facebook, or Website) is required";
  return e;
}

export default function AuditForm({ utmSource = "", utmMedium = "", utmCampaign = "" }: AuditFormProps) {
  const router = useRouter();
  const [form, setForm] = useState<FormData>({
    name: "", email: "", phone: "", business_name: "",
    business_type: "", revenue_range: "", team_size: "",
    instagram_url: "", facebook_url: "", website_url: "",
    current_tools: [], bottleneck_text: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const set = (field: keyof FormData, value: string | string[]) => {
    setForm(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: undefined, urls: undefined }));
  };

  const toggleTool = (tool: string) => {
    const updated = form.current_tools.includes(tool)
      ? form.current_tools.filter(t => t !== tool)
      : [...form.current_tools, tool];
    set("current_tools", updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      const firstError = document.querySelector("[data-has-error='true']");
      firstError?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setIsSubmitting(true);
    setSubmitError("");
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          utm_source: utmSource,
          utm_medium: utmMedium,
          utm_campaign: utmCampaign,
        }),
      });
      if (res.ok) {
        router.push("/success");
      } else {
        const body = await res.json().catch(() => ({}));
        setSubmitError(body.error || "Something went wrong. Please try again.");
      }
    } catch {
      setSubmitError("Network error. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="rounded-2xl border border-[rgba(26,143,209,0.14)]"
      style={{
        background: "rgba(13,53,98,0.28)",
        boxShadow: "0 0 80px rgba(26,143,209,0.07)",
      }}
    >
      <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">

        {/* Section: Your details */}
        <FormSection label="Your Details">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Full Name" required error={errors.name}>
              <input
                type="text"
                placeholder="Your name"
                value={form.name}
                onChange={e => set("name", e.target.value)}
                data-has-error={!!errors.name}
                className={`form-input${errors.name ? " has-error" : ""}`}
              />
            </Field>
            <Field label="Email Address" required error={errors.email}>
              <input
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={e => set("email", e.target.value)}
                data-has-error={!!errors.email}
                className={`form-input${errors.email ? " has-error" : ""}`}
              />
            </Field>
            <Field label="WhatsApp Number" error={undefined}>
              <input
                type="tel"
                placeholder="+91 98765 43210"
                value={form.phone}
                onChange={e => set("phone", e.target.value)}
                className="form-input"
              />
            </Field>
            <Field label="Business / Brand Name" required error={errors.business_name}>
              <input
                type="text"
                placeholder="Your business name"
                value={form.business_name}
                onChange={e => set("business_name", e.target.value)}
                data-has-error={!!errors.business_name}
                className={`form-input${errors.business_name ? " has-error" : ""}`}
              />
            </Field>
          </div>
        </FormSection>

        {/* Divider */}
        <div className="divider" />

        {/* Section: Business info */}
        <FormSection label="About Your Business">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Business Type" required error={errors.business_type}>
              <select
                value={form.business_type}
                onChange={e => set("business_type", e.target.value)}
                data-has-error={!!errors.business_type}
                className={`form-input${errors.business_type ? " has-error" : ""}`}
              >
                <option value="">Select type</option>
                {BUSINESS_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </Field>
            <Field label="Monthly Revenue" required error={errors.revenue_range}>
              <select
                value={form.revenue_range}
                onChange={e => set("revenue_range", e.target.value)}
                data-has-error={!!errors.revenue_range}
                className={`form-input${errors.revenue_range ? " has-error" : ""}`}
              >
                <option value="">Select range</option>
                {REVENUE_RANGES.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </Field>
          </div>

          <Field label="Team Size" required error={errors.team_size}>
            <div className="flex gap-2 mt-1">
              {TEAM_SIZES.map(size => (
                <button
                  key={size}
                  type="button"
                  onClick={() => set("team_size", size)}
                  className={`flex-1 py-2.5 px-3 rounded-xl text-sm font-medium border transition-all duration-150 ${
                    form.team_size === size
                      ? "text-white border-accent"
                      : "text-muted border-[rgba(128,153,181,0.18)] hover:border-[rgba(26,143,209,0.4)] hover:text-white"
                  }`}
                  style={
                    form.team_size === size
                      ? { background: "rgba(26,143,209,0.18)", boxShadow: "0 0 14px rgba(26,143,209,0.2)" }
                      : { background: "rgba(4,7,12,0.5)" }
                  }
                >
                  {size}
                </button>
              ))}
            </div>
          </Field>

          <Field label="Tools You Currently Use" error={undefined}>
            <div className="flex flex-wrap gap-2 mt-1">
              {TOOLS.map(tool => {
                const active = form.current_tools.includes(tool);
                return (
                  <button
                    key={tool}
                    type="button"
                    onClick={() => toggleTool(tool)}
                    className={`py-1.5 px-3 rounded-lg text-xs font-medium border transition-all duration-150 ${
                      active
                        ? "text-accent border-accent"
                        : "text-muted border-[rgba(128,153,181,0.18)] hover:border-[rgba(26,143,209,0.4)] hover:text-white/80"
                    }`}
                    style={
                      active
                        ? { background: "rgba(26,143,209,0.1)" }
                        : { background: "rgba(4,7,12,0.4)" }
                    }
                  >
                    {active && "✓ "}{tool}
                  </button>
                );
              })}
            </div>
          </Field>
        </FormSection>

        {/* Divider */}
        <div className="divider" />

        {/* Section: URLs */}
        <FormSection label="Your Online Presence">
          <div className="flex items-center justify-between mb-1">
            <span className="text-muted text-xs">Paste the URLs you want audited</span>
            <span className="text-accent text-xs font-medium">At least 1 required</span>
          </div>
          {errors.urls && (
            <p className="text-red-400 text-xs mb-2">{errors.urls}</p>
          )}
          <div className="space-y-3">
            <UrlInput prefix="IG" placeholder="instagram.com/yourbusiness" value={form.instagram_url} onChange={v => set("instagram_url", v)} />
            <UrlInput prefix="FB" placeholder="facebook.com/yourbusiness" value={form.facebook_url} onChange={v => set("facebook_url", v)} />
            <UrlInput prefix="WEB" placeholder="yourwebsite.com" value={form.website_url} onChange={v => set("website_url", v)} />
          </div>
        </FormSection>

        {/* Divider */}
        <div className="divider" />

        {/* Section: Bottleneck */}
        <FormSection label="Your Biggest Growth Blocker">
          <Field
            label="What's the single biggest thing slowing your business growth right now?"
            required
            error={errors.bottleneck_text}
          >
            <textarea
              rows={4}
              placeholder="Be specific — the more detail you share, the more accurate and relevant your audit will be..."
              value={form.bottleneck_text}
              onChange={e => set("bottleneck_text", e.target.value)}
              data-has-error={!!errors.bottleneck_text}
              className={`form-input resize-none leading-relaxed${errors.bottleneck_text ? " has-error" : ""}`}
            />
            {form.bottleneck_text.length < 10 && (
              <div className="flex justify-end mt-1.5">
                <span className="text-xs font-mono text-muted">
                  {form.bottleneck_text.length} / 10 minimum
                </span>
              </div>
            )}
          </Field>
        </FormSection>

        {/* Submit error */}
        {submitError && (
          <div
            className="rounded-xl p-4 border border-red-500/25"
            style={{ background: "rgba(239,68,68,0.07)" }}
          >
            <p className="text-red-400 text-sm">{submitError}</p>
          </div>
        )}

        {/* Submit */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary w-full py-4 text-base font-bold rounded-2xl gap-3"
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Submitting your audit request...
              </>
            ) : (
              <>
                Get My Free GAO Audit
                <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </>
            )}
          </button>
          <p className="text-center text-muted text-xs mt-4">
            No pitch. No sales call first. Just your specific audit in your inbox.
          </p>
        </div>

      </form>
    </div>
  );
}

/* ── Sub-components ──────────────────────────────────────────────── */

function FormSection({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-4">
      <p className="text-white/40 text-[10px] font-semibold uppercase" style={{ letterSpacing: "0.22em" }}>
        {label}
      </p>
      {children}
    </div>
  );
}

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-white/55 text-xs font-medium mb-1.5">
        {label}
        {required && <span className="text-accent ml-0.5">*</span>}
      </label>
      {children}
      {error && <p className="mt-1.5 text-red-400 text-xs">{error}</p>}
    </div>
  );
}

function UrlInput({
  prefix,
  placeholder,
  value,
  onChange,
}: {
  prefix: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div
      className="flex items-center rounded-xl overflow-hidden border border-[rgba(128,153,181,0.18)] focus-within:border-[rgba(26,143,209,0.65)] focus-within:shadow-[0_0_0_3px_rgba(26,143,209,0.09)] transition-all duration-150"
    >
      <span
        className="px-3 text-[11px] font-bold text-muted shrink-0 border-r border-[rgba(128,153,181,0.15)]"
        style={{ background: "rgba(13,53,98,0.4)", height: "40px", lineHeight: "40px", letterSpacing: "0.05em" }}
      >
        {prefix}
      </span>
      <input
        type="url"
        placeholder={placeholder}
        value={value}
        onChange={e => onChange(e.target.value)}
        className="flex-1 px-3 py-2.5 text-sm text-white placeholder:text-[rgba(128,153,181,0.38)] outline-none"
        style={{ background: "rgba(4,7,12,0.7)" }}
      />
    </div>
  );
}
