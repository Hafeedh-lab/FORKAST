import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { Button } from '@/components/ui/Button';

export default async function GalleryPage() {
  const specials = await prisma.generatedSpecial.findMany({
    orderBy: { createdAt: 'desc' },
    take: 12,
  });

  return (
    <main className="px-5 pb-16 pt-8">
      <div className="mx-auto flex max-w-5xl flex-col gap-6">
        <header className="space-y-2 text-center">
          <h1 className="font-heading text-3xl font-bold">What&apos;s hot this week</h1>
          <p className="text-sm text-gray-600">
            Real specials that operators across the Forkast community are running right now.
          </p>
        </header>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {specials.map((special) => (
            <div key={special.id} className="card bg-white">
              <div className="text-xs uppercase text-gray-500">{special.goal}</div>
              <h2 className="mt-2 font-heading text-xl font-semibold">{special.specialName}</h2>
              <p className="text-sm text-gray-600">{special.specialDesc}</p>
              <div className="mt-4 flex items-center justify-between text-sm">
                <span className="font-semibold text-sea-green">
                  ${special.suggestedPrice.toFixed(2)}
                </span>
                <span className="text-gray-500">Margin ${special.margin.toFixed(2)}</span>
              </div>
              <Button asChild className="mt-4 w-full">
                <Link href={`/results/${special.id}`}>View implementation kit</Link>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
