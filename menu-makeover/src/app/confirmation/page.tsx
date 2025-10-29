export default function ConfirmationPage() {
  return (
    <main className="mx-auto max-w-3xl space-y-8 px-6 py-16 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-sea-green/10 text-sea-green">
        <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h1 className="text-4xl font-heading font-bold text-caf-noir">We&apos;ve got your menu</h1>
      <p className="mx-auto max-w-xl text-sm text-caf-noir/70">
        Our analysts are on it. You&apos;ll receive your personalized Menu Makeover PDF via email within 48-72 hours, complete with 3-5 pricing recommendations and projected margin uplift.
      </p>
      <div className="rounded-3xl border border-caf-noir/10 bg-white/80 p-6 text-left shadow shadow-caf-noir/5">
        <h2 className="text-lg font-semibold text-caf-noir">Want faster access?</h2>
        <p className="mt-2 text-sm text-caf-noir/70">
          Book a live demo to see how Forkast optimizes pricing in real time across your entire menu. We&apos;ll hold your report and walk through it together.
        </p>
        <a
          href="https://forkastapp.ai/demo"
          className="mt-4 inline-flex rounded-full bg-sea-green px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sea-green/20 transition hover:bg-sea-green/90"
        >
          Book a 20-minute demo
        </a>
      </div>
    </main>
  );
}
