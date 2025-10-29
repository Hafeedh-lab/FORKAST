'use client';

import { useState } from 'react';
import { FileUpload } from '@/components/customer/FileUpload';
import { PreQualification, PreQualificationValues } from '@/components/customer/PreQualification';
import { ContextForm, ContextValues } from '@/components/customer/ContextForm';
import { ContactInfo, ContactValues } from '@/components/customer/ContactInfo';
import { Button } from '@/components/ui/Button';

interface SubmissionPayload {
  file?: File;
  preQual?: PreQualificationValues;
  context?: ContextValues;
  contact?: ContactValues;
}

export default function UploadPage() {
  const [step, setStep] = useState<'prequal' | 'upload' | 'context' | 'contact' | 'review'>('prequal');
  const [payload, setPayload] = useState<SubmissionPayload>({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<{ sla: string; submissionId: string } | null>(null);

  const estimatedDelivery = payload.contact?.priority === 'priority' ? formatDeliveryWindow(48) : formatDeliveryWindow(72);

  async function handleSubmit() {
    if (!payload.file || !payload.preQual || !payload.context || !payload.contact) {
      setError('Missing required information. Please complete each step.');
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('file', payload.file);
      formData.append(
        'metadata',
        JSON.stringify({
          ...mapPreQual(payload.preQual),
          ...mapContext(payload.context),
          ...mapContact(payload.contact),
        }),
      );

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const message = await response.json().catch(() => ({ error: 'Upload failed' }));
        throw new Error(message.error || 'Upload failed');
      }

      const data = await response.json();
      setSuccess({ sla: data.slaDeadline, submissionId: data.submissionId });
      setStep('review');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setSubmitting(false);
    }
  }

  if (success) {
    return (
      <main className="mx-auto max-w-3xl space-y-8 px-6 py-16">
        <div className="space-y-4 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-sea-green/10 text-sea-green">
            <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-3xl font-heading font-bold text-caf-noir">Submission received!</h1>
          <p className="text-sm text-caf-noir/70">
            We&apos;re kicking off analysis now. Expect your report by {new Date(success.sla).toLocaleString(undefined, {
              weekday: 'long',
              month: 'short',
              day: 'numeric',
            })}.
          </p>
          <div className="rounded-3xl border border-caf-noir/10 bg-white/80 p-6 text-left shadow shadow-caf-noir/5">
            <h2 className="text-lg font-semibold text-caf-noir">What happens next</h2>
            <ol className="mt-3 space-y-2 text-sm text-caf-noir/70">
              <li>1. AI parses your menu (≈2 hours)</li>
              <li>2. An analyst reviews and fine-tunes recommendations</li>
              <li>3. We generate your PDF and deliver via email</li>
            </ol>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl space-y-10 px-6 py-16">
      <div className="space-y-2 text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-air-force-blue">Menu Makeover Intake</p>
        <h1 className="text-4xl font-heading font-bold text-caf-noir">Let&apos;s analyze your menu</h1>
        <p className="text-sm text-caf-noir/70">
          Complete the steps below to queue your personalized pricing report.
        </p>
      </div>

      <nav className="flex justify-center gap-4 text-xs font-semibold uppercase tracking-wide">
        {['Fit Check', 'Upload', 'Context', 'Contact'].map((label, index) => {
          const stepOrder: Array<SubmissionStep> = ['prequal', 'upload', 'context', 'contact'];
          const stepKey = stepOrder[index];
          const isActive = step === stepKey;
          const isComplete = stepOrder.indexOf(step) > index || (success && stepKey === 'contact');
          return (
            <div key={label} className="flex items-center gap-2 text-caf-noir/60">
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-full text-sm ${
                  isComplete
                    ? 'bg-sea-green text-white'
                    : isActive
                    ? 'border border-sea-green text-sea-green'
                    : 'border border-caf-noir/20 text-caf-noir/40'
                }`}
              >
                {index + 1}
              </span>
              {label}
            </div>
          );
        })}
      </nav>

      {step === 'prequal' && (
        <PreQualification
          defaultValues={payload.preQual}
          onContinue={(values) => {
            setPayload((prev) => ({ ...prev, preQual: values }));
            setStep('upload');
          }}
        />
      )}

      {step === 'upload' && (
        <section className="space-y-6 rounded-3xl border border-caf-noir/10 bg-white/80 p-8 shadow-xl shadow-caf-noir/5">
          <header className="space-y-2 text-left">
            <p className="text-sm font-semibold uppercase tracking-wide text-air-force-blue">Step 1 of 3</p>
            <h2 className="text-3xl font-heading font-bold text-caf-noir">Upload your menu</h2>
            <p className="text-sm text-caf-noir/70">We accept CSV/Excel, PDF, or a clear photo. Max 5MB.</p>
          </header>
          <FileUpload
            onFileSelected={(file) => {
              setPayload((prev) => ({ ...prev, file }));
            }}
          />
          <div className="flex items-center justify-between">
            <Button variant="outline" onClick={() => setStep('prequal')}>
              Back
            </Button>
            <Button onClick={() => setStep('context')} disabled={!payload.file}>
              Continue
            </Button>
          </div>
        </section>
      )}

      {step === 'context' && (
        <ContextForm
          defaultValues={payload.context}
          onBack={() => setStep('upload')}
          onContinue={(values) => {
            setPayload((prev) => ({ ...prev, context: values }));
            setStep('contact');
          }}
        />
      )}

      {step === 'contact' && (
        <ContactInfo
          defaultValues={payload.contact}
          onBack={() => setStep('context')}
          onSubmit={(values) => {
            setPayload((prev) => ({ ...prev, contact: values }));
            handleSubmit();
          }}
          estimatedDelivery={estimatedDelivery}
          prioritySlotsRemaining={2}
        />
      )}

      {error && <p className="text-center text-sm text-red-500">{error}</p>}
      {submitting && <p className="text-center text-sm text-caf-noir/60">Submitting…</p>}
    </main>
  );
}

type SubmissionStep = 'prequal' | 'upload' | 'context' | 'contact';

function formatDeliveryWindow(hours: number) {
  const deadline = new Date(Date.now() + hours * 3600 * 1000);
  return deadline.toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });
}

function mapPreQual(values: PreQualificationValues) {
  return {
    locationCount: values.locationCount === '1' ? 1 : values.locationCount === '2-10' ? 2 : 10,
    lookingToOptimize: values.timeline === 'this_month' ? 'this_month' : values.timeline === 'one_three_months' ? '1_3_months' : 'exploring',
  };
}

function mapContext(values: ContextValues) {
  return {
    cuisineType: values.cuisineType,
    serviceStyle: values.serviceStyle,
    avgCheck: values.avgCheck ? parseFloat(values.avgCheck) : undefined,
    businessGoal: values.businessGoal === 'both' ? 'both' : values.businessGoal,
    challenges: values.challenges,
    knowsFoodCosts: values.knowsFoodCosts === 'yes',
    avgFoodCostPct: values.avgFoodCostPct ? parseFloat(values.avgFoodCostPct) : undefined,
    posSystem: values.posSystem,
  };
}

function mapContact(values: ContactValues) {
  return {
    email: values.email,
    firstName: values.firstName,
    lastName: values.lastName,
    restaurantName: values.restaurantName,
    phone: values.phone,
    priorityTier: values.priority === 'priority' ? 'PRIORITY' : 'STANDARD',
  };
}
