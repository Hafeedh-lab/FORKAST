'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/Button';

const schema = z.object({
  email: z.string().email(),
  firstName: z.string().min(1),
  lastName: z.string().optional(),
  restaurantName: z.string().min(1),
  phone: z.string().optional(),
  priority: z.enum(['priority', 'standard']),
  termsAccepted: z.literal(true, {
    errorMap: () => ({ message: 'You must accept the terms to continue.' }),
  }),
});

export type ContactValues = z.infer<typeof schema>;

interface Props {
  defaultValues?: Partial<ContactValues>;
  onBack: () => void;
  onSubmit: (values: ContactValues) => void;
  estimatedDelivery: string;
  prioritySlotsRemaining?: number;
}

export function ContactInfo({ defaultValues, onBack, onSubmit, estimatedDelivery, prioritySlotsRemaining = 3 }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      email: defaultValues?.email ?? '',
      firstName: defaultValues?.firstName ?? '',
      lastName: defaultValues?.lastName ?? '',
      restaurantName: defaultValues?.restaurantName ?? '',
      phone: defaultValues?.phone ?? '',
      priority: defaultValues?.priority ?? 'standard',
      termsAccepted: defaultValues?.termsAccepted ?? false,
    },
  });

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-8 rounded-3xl border border-caf-noir/10 bg-white/80 p-8 shadow-xl shadow-caf-noir/5"
    >
      <header className="space-y-2 text-left">
        <p className="text-sm font-semibold uppercase tracking-wide text-air-force-blue">Step 3 of 3</p>
        <h1 className="text-3xl font-heading font-bold text-caf-noir">Where should we send the report?</h1>
        <p className="text-sm text-caf-noir/70">
          We&apos;ll deliver your personalized PDF to this email within your selected SLA.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        <label className="space-y-2">
          <span className="text-sm font-semibold text-caf-noir">Work email</span>
          <input
            type="email"
            className="w-full rounded-2xl border border-caf-noir/10 bg-white px-4 py-3 text-sm focus:border-sea-green focus:outline-none"
            placeholder="you@restaurant.com"
            {...register('email')}
          />
          {errors.email && <p className="text-sm text-red-500">Enter a valid email.</p>}
        </label>

        <label className="space-y-2">
          <span className="text-sm font-semibold text-caf-noir">Restaurant name</span>
          <input
            type="text"
            className="w-full rounded-2xl border border-caf-noir/10 bg-white px-4 py-3 text-sm focus:border-sea-green focus:outline-none"
            placeholder="Tasty Tacos"
            {...register('restaurantName')}
          />
          {errors.restaurantName && <p className="text-sm text-red-500">Required.</p>}
        </label>

        <label className="space-y-2">
          <span className="text-sm font-semibold text-caf-noir">First name</span>
          <input
            type="text"
            className="w-full rounded-2xl border border-caf-noir/10 bg-white px-4 py-3 text-sm focus:border-sea-green focus:outline-none"
            placeholder="Alex"
            {...register('firstName')}
          />
          {errors.firstName && <p className="text-sm text-red-500">Required.</p>}
        </label>

        <label className="space-y-2">
          <span className="text-sm font-semibold text-caf-noir">Last name (optional)</span>
          <input
            type="text"
            className="w-full rounded-2xl border border-caf-noir/10 bg-white px-4 py-3 text-sm focus:border-sea-green focus:outline-none"
            {...register('lastName')}
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-semibold text-caf-noir">Phone (optional)</span>
          <input
            type="tel"
            className="w-full rounded-2xl border border-caf-noir/10 bg-white px-4 py-3 text-sm focus:border-sea-green focus:outline-none"
            placeholder="(555) 123-4567"
            {...register('phone')}
          />
        </label>

        <fieldset className="space-y-3 rounded-2xl border border-caf-noir/10 p-6">
          <legend className="text-sm font-semibold text-caf-noir">Delivery timeline</legend>
          <label className="flex items-center justify-between rounded-2xl border border-caf-noir/10 bg-white px-4 py-3 text-sm transition hover:border-sea-green">
            <div>
              <div className="font-semibold">Priority (48 hours)</div>
              <div className="text-xs text-caf-noir/60">{prioritySlotsRemaining} slots left this week</div>
            </div>
            <input type="radio" value="priority" {...register('priority')} />
          </label>
          <label className="flex items-center justify-between rounded-2xl border border-caf-noir/10 bg-white px-4 py-3 text-sm transition hover:border-sea-green">
            <div>
              <div className="font-semibold">Standard (72 hours)</div>
              <div className="text-xs text-caf-noir/60">Guaranteed by {estimatedDelivery}</div>
            </div>
            <input type="radio" value="standard" defaultChecked {...register('priority')} />
          </label>
        </fieldset>
      </div>

      <div className="space-y-3 rounded-2xl border border-caf-noir/10 bg-seasalt/60 p-6 text-sm">
        <div className="flex items-start gap-3">
          <input type="checkbox" className="mt-1" {...register('termsAccepted')} />
          <p>
            I agree to Forkast&apos;s Terms and Privacy Policy. I understand this report is an estimate based on available data and includes human analyst review.
          </p>
        </div>
        {errors.termsAccepted && <p className="text-sm text-red-500">{errors.termsAccepted.message}</p>}
      </div>

      <div className="flex items-center justify-between">
        <Button type="button" variant="outline" onClick={onBack}>
          Back
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Submitting…' : 'Submit & Get My Report'}
        </Button>
      </div>
    </form>
  );
}
