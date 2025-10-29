import Link from 'next/link';

export default function LandingPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-seasalt to-white px-6 py-16 text-center">
      <div className="max-w-3xl space-y-8">
        <span className="rounded-full bg-air-force-blue/10 px-4 py-1 text-sm font-semibold text-air-force-blue">
          Menu Makeover Report
        </span>
        <h1 className="text-4xl font-heading font-bold text-caf-noir md:text-6xl">
          Upload your menu. Get expert-backed pricing recommendations in 72 hours.
        </h1>
        <p className="text-lg text-caf-noir/70 md:text-xl">
          Forkast&apos;s hybrid AI + analyst workflow surfaces the top pricing moves hiding in your menu, complete with projected margin impact and a beautifully branded PDF report.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/upload"
            className="rounded-full bg-sea-green px-6 py-3 text-base font-semibold text-white shadow-lg shadow-sea-green/20 transition hover:bg-sea-green/90"
          >
            Start Menu Analysis
          </Link>
          <Link
            href="/admin/dashboard"
            className="rounded-full border border-caf-noir/20 px-6 py-3 text-base font-semibold text-caf-noir transition hover:border-caf-noir/40"
          >
            Analyst Dashboard
          </Link>
        </div>
        <div className="grid gap-6 rounded-3xl border border-caf-noir/10 bg-white/80 p-8 text-left shadow-xl shadow-caf-noir/5 md:grid-cols-2">
          <div>
            <h2 className="text-xl font-semibold text-caf-noir">High-touch workflow</h2>
            <p className="text-sm text-caf-noir/70">
              AI handles parsing and recommendations while our analysts review every report before it hits your inbox.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-caf-noir">Guaranteed SLA</h2>
            <p className="text-sm text-caf-noir/70">
              Priority submissions ship in 48 hours, standard in 72. We track every deadline so you never fall through the cracks.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
