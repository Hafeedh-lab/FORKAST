import { prisma } from '@/lib/prisma';
import { Button } from '@/components/ui/Button';

export default async function LibraryPage() {
  const saved = await prisma.savedSpecial.findMany({
    include: {
      generatedSpecial: true,
    },
  });

  return (
    <main className="px-5 pb-16 pt-8">
      <div className="mx-auto flex max-w-4xl flex-col gap-6">
        <header className="space-y-2 text-center">
          <h1 className="font-heading text-3xl font-bold">My Library</h1>
          <p className="text-sm text-gray-600">Build your personal playbook of go-to specials.</p>
        </header>
        <div className="space-y-4">
          {saved.length === 0 && (
            <div className="card bg-white text-center text-sm text-gray-600">
              Save a special to see it here. Generate something new to get started.
            </div>
          )}
          {saved.map((entry) => (
            <div key={entry.id} className="card bg-white">
              <div className="text-xs uppercase text-gray-500">Saved on {entry.savedAt.toLocaleDateString()}</div>
              <h2 className="mt-2 font-heading text-xl font-semibold">{entry.generatedSpecial?.specialName}</h2>
              <p className="text-sm text-gray-600">{entry.generatedSpecial?.specialDesc}</p>
              <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
                <span className="rounded-full bg-sea-green/10 px-3 py-1 text-sea-green">
                  ${entry.generatedSpecial?.suggestedPrice?.toFixed(2) ?? '—'}
                </span>
                <span className="text-gray-500">Margin ${entry.generatedSpecial?.margin?.toFixed(2) ?? '—'}</span>
              </div>
              <div className="mt-4 flex gap-3">
                <Button className="flex-1">View kit</Button>
                <Button variant="outline" className="flex-1">
                  Track performance
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
