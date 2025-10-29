import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { Button } from '@/components/ui/Button';

export default async function WeeklyPackPage() {
  const recent = await prisma.generatedSpecial.findMany({
    orderBy: { createdAt: 'desc' },
    take: 4,
  });

  return (
    <main className="px-5 pb-16 pt-8">
      <div className="mx-auto flex max-w-4xl flex-col gap-6">
        <header className="space-y-2 text-center">
          <h1 className="font-heading text-3xl font-bold">This week&apos;s Fresh Pack</h1>
          <p className="text-sm text-gray-600">
            Delivered every Monday at 9 AM with curated specials to kickstart your week.
          </p>
        </header>
        <div className="space-y-4">
          {recent.map((special) => (
            <div key={special.id} className="card bg-white">
              <h2 className="font-heading text-xl font-semibold">{special.specialName}</h2>
              <p className="text-sm text-gray-600">{special.specialDesc}</p>
              <div className="mt-3 flex items-center justify-between text-sm">
                <span className="font-semibold text-sea-green">${special.suggestedPrice.toFixed(2)}</span>
                <span className="text-gray-500">Profit/order ${special.margin.toFixed(2)}</span>
              </div>
              <Button asChild className="mt-4 w-full">
                <Link href={`/results/${special.id}`}>Launch this special →</Link>
              </Button>
            </div>
          ))}
        </div>
        <div className="rounded-2xl bg-sea-green/10 p-4 text-center">
          <h2 className="font-heading text-xl font-semibold">Never miss a drop</h2>
          <p className="text-sm text-gray-600">
            Opt into weekly reminders and push notifications to build your specials habit.
          </p>
          <Button asChild className="mt-3">
            <Link href="/generate">Prefill my generator</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
