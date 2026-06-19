import Link from "next/link";

const TESTIMONIALS = [
  {
    quote:
      "I had no idea my Instagram bio was actively pushing leads away. The audit named exactly what was broken — I fixed it the same day. Bookings tripled in two weeks.",
    name: "Priya S.",
    role: "Business Coach, Mumbai",
    result: "Bookings up 3× in 2 weeks",
    platform: "Instagram",
    score: { before: "4.2", after: "8.6" },
  },
  {
    quote:
      "My website scored 3 out of 10. The report told me exactly why — headline too vague, CTA buried below the fold, no social proof visible. I fixed all three within a day.",
    name: "Rahul M.",
    role: "Agency Owner, Pune",
    result: "40% more inquiry calls",
    platform: "Website",
    score: { before: "3.8", after: "7.9" },
  },
  {
    quote:
      "My Facebook CTA was set to 'Follow' instead of 'Book Now'. I had no response badge, no reviews visible. That alone cost me six months of leads.",
    name: "Anjali K.",
    role: "E-commerce Brand, Delhi",
    result: "Lead cost dropped 35%",
    platform: "Facebook",
    score: { before: "5.1", after: "9.0" },
  },
];

const STEPS = [
  {
    num: "01",
    title: "Fill in the form",
    desc: "Your name, email, business info, and the URLs you want audited. Under 2 minutes.",
  },
  {
    num: "02",
    title: "AI analyses everything",
    desc: "5 AI models scrape and analyse your Instagram, Facebook, and website simultaneously. Done in under 60 seconds.",
  },
  {
    num: "03",
    title: "Your report arrives",
    desc: "A specific, personalised report in your inbox within 24 hours. Not generic advice — your actual gaps, named.",
  },
];

const WHAT_YOU_GET = [
  "Instagram audit score — bio, content, lead capture, social proof",
  "Facebook audit score — page completeness, CTAs, reviews, response time",
  "Website audit score — headline clarity, CTAs, trust signals, conversion logic",
  "5-dimension growth scorecard with a score for each dimension",
  "Top 3 growth leaks with estimated monthly revenue impact in INR",
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-surface bg-grid-pattern relative overflow-x-hidden">
      <div className="fixed inset-0 glow-overlay pointer-events-none z-0" />

      {/* ── Navbar ──────────────────────────────────────── */}
      <nav className="relative z-50 border-b border-[rgba(26,143,209,0.1)]">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center text-white font-bold text-xs shrink-0"
              style={{ background: "linear-gradient(135deg, #1A8FD1 0%, #0d6ba8 100%)" }}
            >
              CM
            </div>
            <span className="text-white font-semibold text-base tracking-tight">Code Mode</span>
          </div>
          <Link href="/audit" className="btn-primary px-5 py-2.5 text-sm font-semibold rounded-xl">
            Start Free Audit →
          </Link>
        </div>
      </nav>

      {/* ── Hero ────────────────────────────────────────── */}
      <section className="relative z-10 max-w-4xl mx-auto px-6 sm:px-10 pt-24 sm:pt-32 pb-20 text-center">

        {/* Category label — premium style, no pill/glow */}
        <div className="flex items-center justify-center gap-4 mb-10">
          <div className="h-px w-10" style={{ background: "rgba(26,143,209,0.35)" }} />
          <span
            className="text-accent text-[11px] font-semibold uppercase"
            style={{ letterSpacing: "0.28em" }}
          >
            Free Growth Audit
          </span>
          <div className="h-px w-10" style={{ background: "rgba(26,143,209,0.35)" }} />
        </div>

        <h1 className="text-5xl sm:text-6xl xl:text-7xl font-bold leading-[1.07] tracking-tight mb-7">
          <span className="gradient-text">Find exactly where</span>
          <br />
          <span className="text-white">your business is</span>
          <br />
          <span className="text-white">losing growth</span>
        </h1>

        <p className="text-muted text-lg sm:text-xl leading-relaxed mb-12 max-w-2xl mx-auto">
          We run a full AI audit of your Instagram, Facebook, and website.
          You get a specific report showing every gap we find —{" "}
          <span className="text-white/80">free, in your inbox within 24 hours.</span>
        </p>

        <Link
          href="/audit"
          className="btn-primary px-9 py-4 text-lg font-bold rounded-2xl gap-3 mb-6"
        >
          Start Your Free Audit
          <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>

        <p className="text-muted text-sm mt-6">
          Takes 2 minutes to fill &nbsp;·&nbsp; Report in 24 hours &nbsp;·&nbsp; No pitch. No sales call first.
        </p>

        {/* Stats strip */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 sm:gap-14">
          {[
            { value: "< 60s", label: "Audit run time" },
            { value: "24h", label: "Report delivery" },
            { value: "Free", label: "Always free for you" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-1">
              <span className="text-2xl sm:text-3xl font-bold text-accent font-mono">{stat.value}</span>
              <span className="text-muted text-xs tracking-wide">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────── */}
      <section className="relative z-10 py-20 sm:py-28">
        <div className="divider mb-0" />
        <div className="max-w-6xl mx-auto px-6 sm:px-10 pt-20 sm:pt-28">

          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-px w-10" style={{ background: "rgba(26,143,209,0.3)" }} />
              <span className="text-muted text-[11px] font-semibold uppercase" style={{ letterSpacing: "0.28em" }}>
                Real Results
              </span>
              <div className="h-px w-10" style={{ background: "rgba(26,143,209,0.3)" }} />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
              Here&apos;s what they found
            </h2>
            <p className="text-muted text-base max-w-lg mx-auto leading-relaxed">
              Real business owners who ran the audit, found the gaps, and fixed them.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="rounded-2xl p-6 border border-[rgba(26,143,209,0.1)] card-hover flex flex-col gap-5"
                style={{ background: "rgba(13,53,98,0.2)" }}
              >
                {/* Platform + score */}
                <div className="flex items-center justify-between">
                  <span
                    className="text-[11px] font-semibold px-2.5 py-1 rounded-lg border border-[rgba(26,143,209,0.18)] uppercase tracking-wider"
                    style={{ background: "rgba(26,143,209,0.07)", color: "#8099B5" }}
                  >
                    {t.platform}
                  </span>
                  <div className="text-right">
                    <span className="text-accent font-mono font-bold text-sm">{t.score.before} → {t.score.after}</span>
                    <span className="text-muted text-xs ml-1">/10</span>
                  </div>
                </div>

                {/* Quote */}
                <p className="text-white/75 text-sm leading-relaxed italic flex-1">
                  &ldquo;{t.quote}&rdquo;
                </p>

                {/* Result */}
                <div className="pt-4 border-t border-[rgba(26,143,209,0.1)]">
                  <p className="text-accent text-sm font-semibold mb-1">{t.result}</p>
                  <p className="text-muted text-xs">{t.name} &middot; {t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ─────────────────────────────────── */}
      <section className="relative z-10">
        <div className="divider" />
        <div className="max-w-3xl mx-auto px-6 sm:px-10 pt-20 sm:pt-28 pb-20 sm:pb-28">

          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-px w-10" style={{ background: "rgba(26,143,209,0.3)" }} />
              <span className="text-muted text-[11px] font-semibold uppercase" style={{ letterSpacing: "0.28em" }}>
                The Process
              </span>
              <div className="h-px w-10" style={{ background: "rgba(26,143,209,0.3)" }} />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              What happens when you submit
            </h2>
          </div>

          <div className="space-y-3">
            {STEPS.map((step) => (
              <div
                key={step.num}
                className="flex items-start gap-5 rounded-2xl p-5 sm:p-6 border border-[rgba(26,143,209,0.1)] card-hover"
                style={{ background: "rgba(13,53,98,0.18)" }}
              >
                <div
                  className="shrink-0 w-11 h-11 rounded-xl flex items-center justify-center font-bold text-sm font-mono border border-[rgba(26,143,209,0.22)]"
                  style={{ background: "rgba(26,143,209,0.09)", color: "#1A8FD1" }}
                >
                  {step.num}
                </div>
                <div className="pt-1.5">
                  <h3 className="text-white font-semibold text-base mb-1.5">{step.title}</h3>
                  <p className="text-muted text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── What's in your report ───────────────────────── */}
      <section className="relative z-10">
        <div className="divider" />
        <div className="max-w-2xl mx-auto px-6 sm:px-10 pt-20 sm:pt-28 pb-20 sm:pb-28 text-center">

          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-10" style={{ background: "rgba(26,143,209,0.3)" }} />
            <span className="text-muted text-[11px] font-semibold uppercase" style={{ letterSpacing: "0.28em" }}>
              What&apos;s Included
            </span>
            <div className="h-px w-10" style={{ background: "rgba(26,143,209,0.3)" }} />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-12">
            What&apos;s in your report
          </h2>

          <div className="space-y-4 text-left">
            {WHAT_YOU_GET.map((item, i) => (
              <div key={i} className="flex items-start gap-4">
                <div
                  className="shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5 border border-accent/30"
                  style={{ background: "rgba(26,143,209,0.1)" }}
                >
                  <svg className="w-2.5 h-2.5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-white/75 text-sm leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ──────────────────────────────────── */}
      <section className="relative z-10">
        <div className="divider" />
        <div className="max-w-2xl mx-auto px-6 sm:px-10 pt-20 sm:pt-28 pb-24 sm:pb-36 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight mb-5 leading-tight">
            Ready to see<br />what&apos;s broken?
          </h2>
          <p className="text-muted text-lg mb-12 leading-relaxed">
            Free audit. Specific findings. No sales pitch first. Just your report.
          </p>
          <Link
            href="/audit"
            className="btn-primary px-9 py-4 text-lg font-bold rounded-2xl gap-3 mb-6"
          >
            Start Your Free Audit
            <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
          <p className="text-muted text-sm mt-6">Free &nbsp;·&nbsp; Under 60 seconds to run &nbsp;·&nbsp; Report in 24 hours</p>
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────────── */}
      <footer className="relative z-10 border-t border-[rgba(26,143,209,0.08)]">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 py-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div
              className="w-6 h-6 rounded flex items-center justify-center text-white font-bold text-xs shrink-0"
              style={{ background: "linear-gradient(135deg, #1A8FD1 0%, #0d6ba8 100%)" }}
            >
              CM
            </div>
            <span className="text-muted text-sm">Code Mode &middot; GAO Funnel System</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1">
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
