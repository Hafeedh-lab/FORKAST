import Link from 'next/link';
import { Button } from '@/components/ui/Button';

const highlights = [
  {
    title: 'Generate in 30 Seconds',
    description: 'Answer three quick questions and get three profitable specials tuned to your goals.',
    icon: '⚡️',
  },
  {
    title: 'Implementation Kit Included',
    description: 'Flyers, social captions, staff training notes, and POS instructions in one tap.',
    icon: '🧰',
  },
  {
    title: 'Built for Weekly Habit',
    description: 'Install to your home screen and get Monday “Fresh Pack” drops delivered automatically.',
    icon: '🔁',
  },
];

const stats = [
  { label: 'Avg. Margin Boost', value: '+22%' },
  { label: 'Community Restaurants', value: '2,847' },
  { label: 'Weekly Return Rate Goal', value: '25%' },
];

export default function LandingPage() {
  return (
    <main className="px-5 pb-16 pt-10 sm:px-8">
      <section className="mx-auto flex max-w-5xl flex-col gap-10">
        <div className="space-y-6 text-center sm:text-left">
          <span className="inline-flex items-center justify-center rounded-full bg-sea-green/10 px-4 py-1 text-sm font-semibold text-sea-green">
            30-second specials, full implementation kit
          </span>
          <h1 className="text-balance font-heading text-4xl font-bold sm:text-5xl">
            Generate profitable daily specials in 30 seconds.
          </h1>
          <p className="text-lg text-gray-600 sm:max-w-xl">
            Smart Specials is a mobile-first PWA designed to make Forkast part of your weekly routine. Answer three quick questions, get three specials, and launch with ready-to-go assets.
          </p>
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link href="/generate">Generate my special →</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
              <Link href="/gallery">See what&apos;s hot this week</Link>
            </Button>
          </div>
          <div className="flex flex-wrap justify-center gap-4 sm:justify-start">
            {stats.map((stat) => (
              <div key={stat.label} className="card w-44 bg-white text-center">
                <div className="text-xl font-bold text-sea-green">{stat.value}</div>
                <div className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="card flex flex-col gap-3 bg-white transition hover:-translate-y-0.5 hover:bg-card-hover"
            >
              <div className="text-3xl">{item.icon}</div>
              <div className="font-heading text-lg font-semibold">{item.title}</div>
              <p className="text-sm text-gray-600">{item.description}</p>
            </div>
          ))}
        </div>

        <section className="card bg-white">
          <h2 className="font-heading text-2xl font-bold">Why managers keep coming back</h2>
          <div className="mt-4 grid gap-6 text-sm text-gray-600 sm:grid-cols-2">
            <div>
              <h3 className="font-semibold text-caf-noir">Habit loops built-in</h3>
              <p>
                Weekly Monday “Fresh Pack” emails, push notifications, and calendar nudges are baked into the experience so you never forget to plan your specials.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-caf-noir">Community-sourced inspiration</h3>
              <p>
                Browse the community gallery to see what thousands of other restaurants are running this week, then remix or save them to your personal library.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-caf-noir">Full launch kits, zero friction</h3>
              <p>
                From flyers to POS setup guides, every special comes with a complete launch kit so staff can execute immediately.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-caf-noir">Designed for mobile moments</h3>
              <p>
                Optimized for thumb-first use with bottom navigation, quick actions, and offline-friendly behavior when installed as a PWA.
              </p>
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}
