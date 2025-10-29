'use client';

import { useState } from 'react';
import { QuickSetup } from '@/components/generator/QuickSetup';
import { Constraints } from '@/components/generator/Constraints';
import { StylePicker } from '@/components/generator/StylePicker';
import { SpecialCard } from '@/components/generator/SpecialCard';
import { useSpecialsStore } from '@/store/specialsStore';
import type { GenerationInput, GeneratedSpecial } from '@/types/special';
import { Button } from '@/components/ui/Button';

export default function GeneratePage() {
  const { specials, setInput, setSpecials } = useSpecialsStore();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [loading, setLoading] = useState(false);
  const [quickData, setQuickData] = useState<{ cuisine: string; goal: string }>();
  const [constraintsData, setConstraintsData] = useState<{
    timeSlot: GenerationInput['timeSlot'];
    ingredients: string[];
    targetMargin?: GenerationInput['targetMargin'];
  }>();

  const handleGenerate = async (finalStyle: GenerationInput['style']) => {
    if (!quickData || !constraintsData) return;
    setLoading(true);

    const payload: GenerationInput = {
      cuisine: quickData.cuisine,
      goal: quickData.goal as GenerationInput['goal'],
      timeSlot: constraintsData.timeSlot,
      ingredients: constraintsData.ingredients,
      targetMargin: constraintsData.targetMargin,
      style: finalStyle,
    };

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
      const data = (await response.json()) as { specials: GeneratedSpecial[]; sessionId: string };
      setInput({ ...payload, sessionId: data.sessionId });
      setSpecials(data.specials);
      setStep(4);
    } catch (error) {
      console.error('Failed to generate specials', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="px-5 pb-20 pt-6">
      <div className="mx-auto flex max-w-4xl flex-col gap-10">
        <header className="space-y-2 text-center">
          <span className="text-xs uppercase tracking-widest text-sea-green">30-second generator</span>
          <h1 className="font-heading text-3xl font-bold">Answer three questions, get three specials</h1>
          <p className="text-sm text-gray-600">
            Designed for mobile speed with thumb-friendly controls and quick habit loops.
          </p>
          <div className="flex items-center justify-center gap-2 text-sm font-semibold text-gray-500">
            <ProgressDot active={step >= 1} />
            <ProgressDot active={step >= 2} />
            <ProgressDot active={step >= 3} />
            <ProgressDot active={step >= 4} />
          </div>
        </header>

        {step === 1 && (
          <QuickSetup
            onComplete={(data) => {
              setQuickData(data);
              setStep(2);
            }}
          />
        )}

        {step === 2 && (
          <Constraints
            onBack={() => setStep(1)}
            onNext={(data) => {
              setConstraintsData(data);
              setStep(3);
            }}
          />
        )}

        {step === 3 && (
          <StylePicker
            onBack={() => setStep(2)}
            loading={loading}
            onSubmit={(value) => void handleGenerate(value)}
          />
        )}

        {step === 4 && (
          <section className="space-y-6">
            <div className="card bg-white">
              <h2 className="font-heading text-2xl font-bold">Your specials are ready</h2>
              <p className="text-sm text-gray-600">
                Tap into the implementation kit to download flyers, social captions, staff notes, and more.
              </p>
            </div>
            <div className="space-y-5">
              {specials.map((special, index) => (
                <SpecialCard
                  key={special.templateId}
                  rank={index + 1}
                  special={special}
                  onUse={() => console.info('use special', special.templateId)}
                  onSave={() => console.info('save special', special.templateId)}
                  onShare={() => console.info('share special', special.templateId)}
                />
              ))}
            </div>
            <div className="rounded-2xl bg-sea-green/10 p-4 text-center">
              <p className="text-sm text-gray-700">
                Ready to execute? Continue to implementation kit for flyers, social posts, and staff training notes.
              </p>
              <Button className="mt-3" asChild>
                <a href="/results/sample">Continue →</a>
              </Button>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

function ProgressDot({ active }: { active: boolean }) {
  return (
    <span
      className={`h-2.5 w-2.5 rounded-full ${active ? 'bg-sea-green' : 'bg-ash-gray/70'}`}
    />
  );
}
