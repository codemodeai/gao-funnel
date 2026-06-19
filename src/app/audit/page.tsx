import Link from "next/link";
import AuditForm from "@/components/AuditForm";

const DELIVERABLES = [
  { icon: "📊", label: "Instagram Audit Score", desc: "Bio, content, offers, lead capture & social proof" },
  { icon: "📘", label: "Facebook Audit Score", desc: "Page completeness, CTAs, reviews, lead capture" },
  { icon: "🌐", label: "Website Audit Score", desc: "Headlines, CTAs, trust signals, conversion logic" },
  { icon: "🎯", label: "5-Dimension Growth Scorecard", desc: "Lead Capture · Follow-up · Content · Sales · Automation" },
  { icon: "🔍", label: "Top 3 Growth Leaks", desc: "With monthly revenue impact estimate in INR" },
];

const TRUST = [
  { icon: "⚡", text: "Report generated in under 60 seconds" },
  { icon: "✉️", text: "Delivered to your inbox within 24 hours" },
  { icon: "🔒", text: "No pitch or sales call required first" },
  { icon: "🎁", text: "Completely free — no credit card needed" },
];

export default async function AuditPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string>>;
}) {
  const params = await searchParams;
  const utmSource = params.utm_source ?? "";
  const utmMedium = params.utm_medium ?? "";
  const utmCampaign = params.utm_campaign ?? "";

  return (
    <div className="min-h-screen bg-surface bg-grid-pattern relative overflow-x-hidden">
      <div className="fixed inset-0 glow-overlay pointer-events-none z-0" />

      {/* ── Navbar ─────────────────────────────────────── */}
      <nav className="relative z-50 border-b border-[rgba(26,143,209,0.1)]">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 py-4 flex items-center gap-4">
          <Link href="/" className="btn-ghost">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 16l-4-4m0 0l4-4m-4 4h18" />
            </svg>
            Back
          </Link>
          <div className="w-px h-4" style={{ background: "rgba(128,153,181,0.3)" }} />
          <div className="flex items-center gap-2.5">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center text-white font-bold text-xs shrink-0"
              style={{ background: "linear-gradient(135deg, #1A8FD1 0%, #0d6ba8 100%)" }}
            >
              CM
            </div>
            <span className="text-white font-semibold text-base tracking-tight">Code Mode</span>
          </div>
        </div>
      </nav>

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10 py-12 sm:py-16">

        {/* ── Page header ──────────────────────────────── */}
        <div className="max-w-xl mb-12">
          <div className="flex items-center gap-4 mb-7">
            <div className="h-px w-10" style={{ background: "rgba(26,143,209,0.35)" }} />
            <span
              className="text-accent text-[11px] font-semibold uppercase"
              style={{ letterSpacing: "0.28em" }}
            >
              Free GAO Audit
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight leading-tight mb-5">
            Get your free<br />growth audit
          </h1>
          <p className="text-muted text-base leading-relaxed">
            Fill in the form. We&apos;ll analyse your Instagram, Facebook, and website,
            then send you a personalised report with every gap we find —{" "}
            <span className="text-white/70">specific to your actual pages.</span>
          </p>
        </div>

        {/* ── 2-column layout ──────────────────────────── */}
        <div className="grid lg:grid-cols-[1fr_300px] xl:grid-cols-[1fr_320px] gap-8 xl:gap-12 items-start">

          {/* Form */}
          <AuditForm utmSource={utmSource} utmMedium={utmMedium} utmCampaign={utmCampaign} />

          {/* Sidebar */}
          <div className="lg:sticky lg:top-8 space-y-4">

            {/* What you'll receive */}
            <div
              className="rounded-2xl p-5 border border-[rgba(26,143,209,0.12)]"
              style={{ background: "rgba(13,53,98,0.22)" }}
            >
              <p
                className="text-muted text-[10px] font-semibold uppercase mb-5"
                style={{ letterSpacing: "0.25em" }}
              >
                What You&apos;ll Receive
              </p>
              <div className="space-y-4">
                {DELIVERABLES.map((d) => (
                  <div key={d.label} className="flex items-start gap-3">
                    <div
                      className="shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-sm border border-[rgba(26,143,209,0.14)]"
                      style={{ background: "rgba(26,143,209,0.07)" }}
                    >
                      {d.icon}
                    </div>
                    <div>
                      <p className="text-white text-sm font-medium leading-snug">{d.label}</p>
                      <p className="text-muted text-xs mt-0.5 leading-relaxed">{d.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Trust signals */}
            <div
              className="rounded-2xl p-5 border border-[rgba(26,143,209,0.08)]"
              style={{ background: "rgba(13,53,98,0.14)" }}
            >
              <div className="space-y-3">
                {TRUST.map((item) => (
                  <div key={item.text} className="flex items-start gap-3">
                    <span className="text-sm shrink-0 mt-0.5">{item.icon}</span>
                    <p className="text-muted text-xs leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>


          </div>
        </div>
      </div>

      {/* ── Footer ─────────────────────────────────────── */}
      <footer className="relative z-10 border-t border-[rgba(26,143,209,0.08)] mt-8">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 py-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-muted text-sm">Code Mode &middot; GAO Funnel System</span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <span className="text-muted text-xs">No data stored without your consent</span>
            <a href="mailto:support@codemodeai.com" className="text-muted text-xs hover:text-accent transition-colors">
              support@codemodeai.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
