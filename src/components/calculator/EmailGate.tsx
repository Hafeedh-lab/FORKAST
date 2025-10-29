'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { analytics } from '@/lib/analytics';
import { TIMELINES } from '@/types';

const emailSchema = z.object({
  submissionId: z.string().min(1),
  email: z.string().email('Enter a valid email'),
  firstName: z.string().min(1, 'First name is required'),
  companyName: z.string().optional(),
  timeline: z.enum(TIMELINES).optional(),
});

type EmailFormValues = z.infer<typeof emailSchema>;

interface EmailGateProps {
  submissionId: string;
  onComplete: (pdfUrl?: string) => void;
}

export function EmailGate({ submissionId, onComplete }: EmailGateProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EmailFormValues>({
    resolver: zodResolver(emailSchema),
    defaultValues: { submissionId },
  });

  const submitLead = async (values: EmailFormValues) => {
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/submit-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        throw new Error('Lead submission failed');
      }

      analytics.emailSubmitted();

      const pdfResponse = await fetch('/api/generate-pdf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ submissionId, userData: values }),
      });

      const pdfData = await pdfResponse.json();
      onComplete(pdfData.pdfUrl);
    } catch (error) {
      console.error(error);
      onComplete();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="space-y-6" onSubmit={handleSubmit(submitLead)}>
      <header className="space-y-2 text-center">
        <h2 className="text-2xl font-semibold">Get your personalized PDF report</h2>
        <p className="text-sm text-gray-600">
          We&apos;ll send a two-page summary with lever-by-lever insights straight to your inbox.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        <Input
          label="Work email"
          placeholder="you@restaurant.com"
          required
          {...register('email')}
          error={errors.email?.message}
        />
        <Input label="First name" placeholder="Jordan" required {...register('firstName')} error={errors.firstName?.message} />
        <Input label="Company" placeholder="Forkast Bistro" {...register('companyName')} error={errors.companyName?.message} />
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-caf-noir" htmlFor="timeline">
            When are you looking to optimize pricing?
          </label>
          <select id="timeline" className="input w-full" {...register('timeline')}>
            <option value="">Select a timeline</option>
            {TIMELINES.map((timeline) => (
              <option key={timeline} value={timeline}>
                {timeline === 'ACTIVELY_EVALUATING'
                  ? 'Actively evaluating (this month)'
                  : timeline === 'PLANNING_AHEAD'
                  ? 'Planning ahead (1-3 months)'
                  : 'Just exploring (3+ months)'}
              </option>
            ))}
          </select>
          {errors.timeline ? <p className="text-xs text-error">{errors.timeline.message}</p> : null}
        </div>
      </div>

      <input type="hidden" value={submissionId} {...register('submissionId')} />

      <Button type="submit" className="w-full" isLoading={isSubmitting}>
        Send my report
      </Button>
      <p className="text-center text-xs text-gray-500">
        By submitting, you agree to receive the Profit Pulse report and follow-up resources from Forkast. Unsubscribe anytime.
      </p>
    </form>
  );
}
