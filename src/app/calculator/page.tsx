'use client';

import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { PROMO_LEVELS, PromoLevel } from '@/types';
import { FormStep1 } from '@/components/calculator/FormStep1';
import { FormStep2 } from '@/components/calculator/FormStep2';
import { FormStep3 } from '@/components/calculator/FormStep3';
import { ResultsDisplay } from '@/components/calculator/ResultsDisplay';
import { EmailGate } from '@/components/calculator/EmailGate';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { analytics, initAnalytics } from '@/lib/analytics';
import type { CalculationOutput } from '@/lib/calculation-engine';

const formSchema = z.object({
  avgTicket: z
    .number({ invalid_type_error: 'Average ticket is required' })
    .min(3, 'Minimum $3')
    .max(200, 'Maximum $200'),
  weeklyOrders: z
    .number({ invalid_type_error: 'Weekly transactions are required' })
    .min(50, 'Minimum 50 orders per week'),
  foodCostPct: z
    .number({ invalid_type_error: 'Food cost percentage is required' })
    .min(15, 'Minimum 15%')
    .max(60, 'Maximum 60%'),
  promoUsage: z.enum(PROMO_LEVELS),
  posSystem: z.string().min(1, 'POS system is required'),
  locationCount: z.number({ invalid_type_error: 'Location count is required' }).min(1, 'Must be at least 1 location'),
});

type FormSchema = z.infer<typeof formSchema>;

export default function CalculatorPage() {
  const [step, setStep] = useState(1);
  const [results, setResults] = useState<CalculationOutput | null>(null);
  const [submissionId, setSubmissionId] = useState<string | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const form = useForm<FormSchema>({
    resolver: zodResolver(formSchema),
    mode: 'onChange',
    defaultValues: {
      avgTicket: 18,
      weeklyOrders: 500,
      foodCostPct: 30,
      promoUsage: 'MODERATE',
      posSystem: '',
      locationCount: 1,
    },
  });

  useEffect(() => {
    initAnalytics();
    analytics.calculatorStarted();
  }, []);

  const totalSteps = 3;

  const fieldsByStep: Record<number, (keyof FormSchema)[]> = useMemo(
    () => ({
      1: ['avgTicket', 'weeklyOrders'],
      2: ['foodCostPct', 'promoUsage'],
      3: ['posSystem', 'locationCount'],
    }),
    []
  );

  const goToNext = async () => {
    if (step > totalSteps) return;
    const fields = fieldsByStep[step];
    const valid = await form.trigger(fields);
    if (!valid) return;

    if (step === totalSteps) {
      analytics.calculatorStepCompleted(step);
      await calculateResults();
    } else {
      setStep((prev) => prev + 1);
      analytics.calculatorStepCompleted(step);
    }
  };

  const goBack = () => {
    if (step > 1 && step <= totalSteps) {
      setStep((prev) => prev - 1);
    }
  };

  const calculateResults = async () => {
    const values = form.getValues();
    setIsCalculating(true);
    try {
      const response = await fetch('/api/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        throw new Error('Calculation failed');
      }

      const data = await response.json();
      if (!data.success) {
        throw new Error('Calculation unsuccessful');
      }

      setResults(data.results as CalculationOutput);
      setSubmissionId(data.submissionId);
      setStep(4);
      analytics.calculatorCompleted({
        estimated_uplift: data.results.estimatedUplift,
        segment: data.results.segment,
      });
    } catch (error) {
      console.error(error);
      alert('Something went wrong. Please try again.');
    } finally {
      setIsCalculating(false);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return <FormStep1 register={form.register} errors={form.formState.errors} setValue={form.setValue} />;
      case 2:
        return (
          <FormStep2
            register={form.register}
            errors={form.formState.errors}
            setValue={form.setValue}
            watch={form.watch}
          />
        );
      case 3:
        return <FormStep3 register={form.register} errors={form.formState.errors} setValue={form.setValue} />;
      case 4:
        if (!results || !submissionId) return null;
        return (
          <ResultsDisplay
            results={results}
            onDownloadPDF={() => setStep(5)}
            onBookDemo={() => window.open('https://calendly.com/forkast', '_blank', 'noopener')}
          />
        );
      case 5:
        if (!submissionId) return null;
        return (
          <EmailGate
            submissionId={submissionId}
            onComplete={(pdfUrl) => {
              if (pdfUrl) {
                window.open(pdfUrl, '_blank');
              }
              alert('Check your inbox for the full Profit Pulse report.');
            }}
          />
        );
      default:
        return null;
    }
  };

  return (
    <main className="min-h-screen bg-seasalt py-16">
      <div className="mx-auto flex max-w-4xl flex-col gap-8 px-4 md:px-8">
        <header className="text-center">
          <h1 className="text-4xl font-bold md:text-5xl">Profit Pulse Calculator</h1>
          <p className="mt-3 text-gray-600">Estimate how much incremental profit smarter pricing could unlock.</p>
        </header>

        {step <= totalSteps && (
          <ProgressBar currentStep={step} totalSteps={totalSteps} />
        )}

        <section className="card">
          <form className="space-y-8" onSubmit={form.handleSubmit(calculateResults)}>
            {step <= totalSteps ? (
              <>
                {renderStep()}
                <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
                  <Button type="button" variant="outline" onClick={goBack} disabled={step === 1}>
                    ← Back
                  </Button>
                  <Button type="button" onClick={goToNext} isLoading={isCalculating}>
                    {step < totalSteps ? 'Next →' : 'Calculate my uplift'}
                  </Button>
                </div>
              </>
            ) : null}
          </form>
          {step > totalSteps ? renderStep() : null}
        </section>
      </div>
    </main>
  );
}
