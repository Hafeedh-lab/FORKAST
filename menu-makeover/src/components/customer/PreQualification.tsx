'use client';

import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/Button';

const schema = z.object({
  locationCount: z.enum(['1', '2-10', '11-25', '25+']),
  menuFormat: z.enum(['csv', 'pdf', 'photo', 'handwritten']),
  timeline: z.enum(['this_month', 'one_three_months', 'exploring']),
});

export type PreQualificationValues = z.infer<typeof schema>;

interface Props {
  defaultValues?: Partial<PreQualificationValues>;
  onContinue: (values: PreQualificationValues) => void;
}

export function PreQualification({ defaultValues, onContinue }: Props) {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<PreQualificationValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      locationCount: defaultValues?.locationCount ?? '2-10',
      menuFormat: defaultValues?.menuFormat ?? 'csv',
      timeline: defaultValues?.timeline ?? 'one_three_months',
    },
  });

  return (
    <form
      onSubmit={handleSubmit(onContinue)}
      className="space-y-8 rounded-3xl border border-caf-noir/10 bg-white/80 p-8 shadow-xl shadow-caf-noir/5"
    >
      <header className="space-y-2 text-left">
        <p className="text-sm font-semibold uppercase tracking-wide text-air-force-blue">Step 1 of 3</p>
        <h1 className="text-3xl font-heading font-bold text-caf-noir">Quick fit check</h1>
        <p className="text-sm text-caf-noir/70">We want to make sure Menu Makeover is the best resource for you.</p>
      </header>

      <div className="space-y-6">
        <Controller
          control={control}
          name="locationCount"
          render={({ field }) => (
            <fieldset className="space-y-3">
              <legend className="text-sm font-semibold text-caf-noir">How many locations do you operate?</legend>
              <div className="grid gap-3 md:grid-cols-2">
                {[
                  { value: '1', label: '1 (try Profit Pulse instead)' },
                  { value: '2-10', label: '2-10 (ideal fit)' },
                  { value: '11-25', label: '11-25 (great fit)' },
                  { value: '25+', label: '25+ (let’s chat enterprise)' },
                ].map((option) => (
                  <label
                    key={option.value}
                    className={`cursor-pointer rounded-2xl border p-4 text-left transition ${
                      field.value === option.value
                        ? 'border-sea-green bg-sea-green/5 text-sea-green'
                        : 'border-caf-noir/10 hover:border-caf-noir/30'
                    }`}
                  >
                    <input
                      type="radio"
                      value={option.value}
                      checked={field.value === option.value}
                      onChange={(event) => field.onChange(event.target.value)}
                      className="hidden"
                    />
                    <span className="text-sm font-semibold">{option.label}</span>
                  </label>
                ))}
              </div>
              {errors.locationCount && <p className="text-sm text-red-500">Select one option.</p>}
            </fieldset>
          )}
        />

        <Controller
          control={control}
          name="menuFormat"
          render={({ field }) => (
            <fieldset className="space-y-3">
              <legend className="text-sm font-semibold text-caf-noir">What format is your menu in?</legend>
              <div className="grid gap-3 md:grid-cols-2">
                {[
                  { value: 'csv', label: 'CSV/Excel export (best)' },
                  { value: 'pdf', label: 'PDF menu (good)' },
                  { value: 'photo', label: 'Photo of printed menu (works if clear)' },
                  { value: 'handwritten', label: 'Handwritten menu (not supported)' },
                ].map((option) => (
                  <label
                    key={option.value}
                    className={`cursor-pointer rounded-2xl border p-4 text-left transition ${
                      field.value === option.value
                        ? 'border-sea-green bg-sea-green/5 text-sea-green'
                        : 'border-caf-noir/10 hover:border-caf-noir/30'
                    }`}
                  >
                    <input
                      type="radio"
                      value={option.value}
                      checked={field.value === option.value}
                      onChange={(event) => field.onChange(event.target.value)}
                      className="hidden"
                    />
                    <span className="text-sm font-semibold">{option.label}</span>
                  </label>
                ))}
              </div>
              {errors.menuFormat && <p className="text-sm text-red-500">Select one option.</p>}
            </fieldset>
          )}
        />

        <Controller
          control={control}
          name="timeline"
          render={({ field }) => (
            <fieldset className="space-y-3">
              <legend className="text-sm font-semibold text-caf-noir">When are you looking to optimize pricing?</legend>
              <div className="grid gap-3 md:grid-cols-2">
                {[
                  { value: 'this_month', label: 'This month (priority review)' },
                  { value: 'one_three_months', label: '1-3 months (standard)' },
                  { value: 'exploring', label: 'Just exploring (consider Profit Pulse)' },
                ].map((option) => (
                  <label
                    key={option.value}
                    className={`cursor-pointer rounded-2xl border p-4 text-left transition ${
                      field.value === option.value
                        ? 'border-sea-green bg-sea-green/5 text-sea-green'
                        : 'border-caf-noir/10 hover:border-caf-noir/30'
                    }`}
                  >
                    <input
                      type="radio"
                      value={option.value}
                      checked={field.value === option.value}
                      onChange={(event) => field.onChange(event.target.value)}
                      className="hidden"
                    />
                    <span className="text-sm font-semibold">{option.label}</span>
                  </label>
                ))}
              </div>
              {errors.timeline && <p className="text-sm text-red-500">Select one option.</p>}
            </fieldset>
          )}
        />
      </div>

      <div className="flex items-center justify-end gap-3">
        <Button type="submit">Continue</Button>
      </div>
    </form>
  );
}
