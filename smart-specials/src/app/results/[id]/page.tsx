import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { SpecialCard } from '@/components/generator/SpecialCard';
import { Button } from '@/components/ui/Button';
import { ImplementationKit } from '@/components/kit/ImplementationKit';
import type { SpecialComponent } from '@/types/special';

interface ResultsPageProps {
  params: { id: string };
}

export default async function ResultsPage({ params }: ResultsPageProps) {
  const record = await prisma.generatedSpecial.findUnique({ where: { id: params.id } });

  if (!record) {
    notFound();
  }

  const components = (record.components ?? []) as SpecialComponent[];

  return (
    <main className="px-5 pb-20 pt-10">
      <div className="mx-auto flex max-w-4xl flex-col gap-6">
        <div className="card bg-white">
          <h1 className="font-heading text-3xl font-bold">Implementation kit</h1>
          <p className="text-sm text-gray-600">
            Download the launch assets, train your team, and export social-ready creative in one tap.
          </p>
        </div>
        <SpecialCard
          rank={1}
          special={{
            templateId: record.templateId,
            name: record.specialName,
            description: record.specialDesc,
            components,
            suggestedPrice: record.suggestedPrice,
            margin: record.margin,
            marginPct: Math.round((record.margin / record.suggestedPrice) * 1000) / 10,
            profitPerOrder: record.margin,
            bestTime: record.timeSlot,
            rationale: record.rationale ? [record.rationale] : [],
            upsellItems: [],
            confidence: 0.8,
          }}
          onUse={() => null}
          onSave={() => null}
          onShare={() => null}
        />
        <ImplementationKit specialName={record.specialName} />
        <div className="grid gap-4 md:grid-cols-2">
          <div className="card bg-white">
            <h2 className="font-heading text-xl font-semibold">Email the kit</h2>
            <p className="text-sm text-gray-600">Send the full asset pack to yourself or your team.</p>
            <Button className="mt-3">Email me everything</Button>
          </div>
          <div className="card bg-white">
            <h2 className="font-heading text-xl font-semibold">Add a calendar reminder</h2>
            <p className="text-sm text-gray-600">Drop a recurring reminder to plan next week&apos;s specials.</p>
            <Button className="mt-3" variant="outline">
              Add to calendar
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
