import Link from "next/link";

const NEXT_STEPS = [
  "Our AI is analysing your Instagram, Facebook, and website",
  "We review the audit findings and segment your report",
  "You receive a personalised report naming specific gaps and opportunities",
  "You decide if you want a free 30-minute strategy call — no pressure",
];

export default function SuccessPage() {
  return (
    <div className="min-h-screen bg-surface bg-grid-pattern flex items-center justify-center px-5 py-16">
      <div className="fixed inset-0 glow-overlay pointer-events-none z-0" />

      <div className="relative z-10 max-w-lg w-full text-center">

        {/* Success icon */}
        <div
          className="mx-auto w-20 h-20 rounded-full border border-accent/30 flex items-center justify-center mb-8"
          style={{ background: "rgba(26,143,209,0.1)", boxShadow: "0 0 50px rgba(26,143,209,0.2)" }}
        >
          <svg className="w-10 h-10 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h1 className="text-4xl font-bold text-white tracking-tight mb-4">
          Your audit is being prepared
        </h1>
        <p className="text-muted text-lg leading-relaxed mb-10">
          Our AI is running your audit right now. Check your inbox — your personalised report
          will arrive within 24 hours.
        </p>

        {/* What happens next */}
        <div
          className="rounded-2xl p-6 border border-[rgba(26,143,209,0.14)] text-left mb-10"
          style={{ background: "rgba(13,53,98,0.3)" }}
        >
          <p className="text-accent text-xs font-bold uppercase tracking-widest mb-5">What Happens Next</p>
          <div className="space-y-4">
            {NEXT_STEPS.map((step, i) => (
              <div key={i} className="flex items-start gap-3.5">
                <div
                  className="shrink-0 w-6 h-6 rounded-full border border-accent/30 flex items-center justify-center mt-0.5"
                  style={{ background: "rgba(26,143,209,0.12)" }}
                >
                  <span className="text-accent text-xs font-bold">{i + 1}</span>
                </div>
                <p className="text-white/80 text-sm leading-relaxed">{step}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Email reminder */}
        <div
          className="rounded-xl p-4 border border-[rgba(26,143,209,0.12)] mb-10 flex items-start gap-3"
          style={{ background: "rgba(26,143,209,0.06)" }}
        >
          <svg className="w-5 h-5 text-accent shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          <p className="text-white/75 text-sm text-left leading-relaxed">
            Check your spam folder if you don&apos;t see the email within 24 hours.
            The report comes from <span className="text-accent font-medium">support@codemodeai.com</span>
          </p>
        </div>

        <Link
          href="/"
          className="text-muted text-sm hover:text-accent transition-colors inline-flex items-center gap-1.5"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 16l-4-4m0 0l4-4m-4 4h18" />
          </svg>
          Back to home
        </Link>

      </div>
    </div>
  );
}
