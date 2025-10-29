import Link from 'next/link';
import { ArrowRightIcon } from '@heroicons/react/24/outline';

const stats = [
  { label: 'Avg. uplift identified', value: '$42K' },
  { label: 'Restaurants served', value: '1,247' },
  { label: 'Completion time', value: '90 seconds' },
];

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-seasalt">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-sea-green/10 via-seasalt to-air-force-blue/10" aria-hidden="true" />
        <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-16 px-4 pb-24 pt-24 md:px-8 lg:px-12">
          <header className="max-w-3xl space-y-6 text-center md:text-left">
            <p className="inline-flex items-center gap-2 rounded-full bg-sea-green/10 px-4 py-1 text-sm font-semibold text-sea-green">
              New • Profit Pulse Calculator
            </p>
            <h1 className="text-4xl font-bold leading-tight md:text-5xl">
              Discover Your Restaurant&apos;s Hidden Profit in 90 Seconds
            </h1>
            <p className="text-lg text-gray-600 md:text-xl">
              The Profit Pulse calculator reveals how much incremental profit AI-driven pricing can unlock for your menu. Answer six quick questions to get a personalized projection with confidence bands.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/calculator"
                className="btn btn-primary inline-flex items-center justify-center gap-2"
              >
                Start Calculator
                <ArrowRightIcon className="h-5 w-5" />
              </Link>
              <a
                href="#how-it-works"
                className="btn btn-outline inline-flex items-center justify-center"
              >
                How it works
              </a>
            </div>
          </header>

          <dl className="grid gap-6 sm:grid-cols-3" aria-label="Key metrics">
            {stats.map((stat) => (
              <div key={stat.label} className="card bg-white/70 shadow-sm">
                <dt className="text-sm text-gray-600">{stat.label}</dt>
                <dd className="text-2xl font-semibold">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="how-it-works" className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold md:text-4xl">How the calculator works</h2>
              <p className="text-lg text-gray-600">
                We combine anonymized data from 500+ restaurants with Forkast&apos;s pricing heuristics to provide a conservative estimate you can trust. The results break down where the uplift comes from and how confident we are in the projection.
              </p>
              <ul className="space-y-4 text-left text-base text-gray-600">
                <li>
                  <strong className="text-caf-noir">Step-by-step guidance:</strong> a mobile-first, three-step flow that captures the six inputs that matter most.
                </li>
                <li>
                  <strong className="text-caf-noir">Real-time calculations:</strong> estimates refresh instantly with each submission and include confidence bands and payback timing.
                </li>
                <li>
                  <strong className="text-caf-noir">Conversion-focused:</strong> users can download a PDF report and book a demo without losing momentum.
                </li>
              </ul>
            </div>
            <div className="card space-y-5 bg-gradient-to-br from-sea-green/5 to-air-force-blue/5">
              <h3 className="text-2xl font-semibold">What you&apos;ll receive</h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li>• Estimated annual uplift with low/high confidence bands</li>
                <li>• Payback period and lever-by-lever breakdown</li>
                <li>• Benchmarks versus similar restaurants</li>
                <li>• Personalized PDF summary delivered via email</li>
              </ul>
              <p className="text-sm text-gray-500">
                We respect your privacy. Data is encrypted, never sold, and can be deleted upon request.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
