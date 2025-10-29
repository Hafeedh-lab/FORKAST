'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/Button';

const schema = z.object({
  cuisineType: z.string().min(1),
  serviceStyle: z.array(z.enum(['dine_in', 'takeout', 'delivery'])).min(1),
  avgCheck: z.string().optional(),
  businessGoal: z.enum(['margin', 'traffic', 'both']),
  challenges: z.array(z.string()).min(1),
  knowsFoodCosts: z.enum(['yes', 'no']),
  avgFoodCostPct: z.string().optional(),
  posSystem: z.string().optional(),
});

export type ContextValues = z.infer<typeof schema>;

interface Props {
  defaultValues?: Partial<ContextValues>;
  onBack: () => void;
  onContinue: (values: ContextValues) => void;
}

const challengeOptions = [
  'Food costs eating into margin',
  'Not sure if prices are right',
  'Heavy discounting to compete',
  'Menu is too complex',
  'Need data to justify price increases',
];

const cuisineOptions = [
  'Fast Casual - Mexican',
  'Fast Casual - American',
  'Fast Casual - Mediterranean',
  'Casual Dining - Italian',
  'Fine Dining',
  'Café / Bakery',
];

const posOptions = ['Toast', 'Square', 'Clover', 'Aloha', 'Lightspeed', 'Other'];

export function ContextForm({ defaultValues, onBack, onContinue }: Props) {
  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ContextValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      cuisineType: defaultValues?.cuisineType ?? cuisineOptions[0],
      serviceStyle: defaultValues?.serviceStyle ?? ['dine_in', 'takeout'],
      avgCheck: defaultValues?.avgCheck ?? '',
      businessGoal: defaultValues?.businessGoal ?? 'both',
      challenges: defaultValues?.challenges ?? ['Not sure if prices are right'],
      knowsFoodCosts: defaultValues?.knowsFoodCosts ?? 'no',
      avgFoodCostPct: defaultValues?.avgFoodCostPct ?? '',
      posSystem: defaultValues?.posSystem ?? posOptions[0],
    },
  });

  const knowsFoodCosts = watch('knowsFoodCosts');

  return (
    <form
      onSubmit={handleSubmit(onContinue)}
      className="space-y-8 rounded-3xl border border-caf-noir/10 bg-white/80 p-8 shadow-xl shadow-caf-noir/5"
    >
      <header className="space-y-2 text-left">
        <p className="text-sm font-semibold uppercase tracking-wide text-air-force-blue">Step 2 of 3</p>
        <h1 className="text-3xl font-heading font-bold text-caf-noir">Tell us about your concept</h1>
        <p className="text-sm text-caf-noir/70">Context helps our analysts tailor recommendations to your business goals.</p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        <label className="space-y-2">
          <span className="text-sm font-semibold text-caf-noir">Cuisine type</span>
          <select
            className="w-full rounded-2xl border border-caf-noir/10 bg-white px-4 py-3 text-sm focus:border-sea-green focus:outline-none"
            {...register('cuisineType')}
          >
            {cuisineOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.cuisineType && <p className="text-sm text-red-500">Select your cuisine.</p>}
        </label>

        <label className="space-y-2">
          <span className="text-sm font-semibold text-caf-noir">Average check (optional)</span>
          <input
            type="number"
            step="0.01"
            placeholder="$"
            className="w-full rounded-2xl border border-caf-noir/10 bg-white px-4 py-3 text-sm focus:border-sea-green focus:outline-none"
            {...register('avgCheck')}
          />
        </label>

        <Controller
          control={control}
          name="serviceStyle"
          render={({ field }) => (
            <fieldset className="space-y-2">
              <legend className="text-sm font-semibold text-caf-noir">Service style</legend>
              <div className="flex flex-wrap gap-2">
                {[
                  { value: 'dine_in', label: 'Dine-in' },
                  { value: 'takeout', label: 'Takeout' },
                  { value: 'delivery', label: 'Delivery' },
                ].map((option) => {
                  const isActive = field.value?.includes(option.value as any);
                  return (
                    <button
                      type="button"
                      key={option.value}
                      onClick={() => {
                        const set = new Set(field.value ?? []);
                        if (isActive) {
                          set.delete(option.value as any);
                        } else {
                          set.add(option.value as any);
                        }
                        const updated = Array.from(set);
                        field.onChange(updated);
                      }}
                      className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                        isActive
                          ? 'border-sea-green bg-sea-green/10 text-sea-green'
                          : 'border-caf-noir/10 text-caf-noir hover:border-caf-noir/30'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
              {errors.serviceStyle && <p className="text-sm text-red-500">Choose at least one.</p>}
            </fieldset>
          )}
        />

        <Controller
          control={control}
          name="businessGoal"
          render={({ field }) => (
            <fieldset className="space-y-2">
              <legend className="text-sm font-semibold text-caf-noir">Primary business goal</legend>
              <div className="grid gap-2">
                {[
                  { value: 'margin', label: 'Increase profit margin' },
                  { value: 'traffic', label: 'Drive more traffic/volume' },
                  { value: 'both', label: 'Balance both' },
                ].map((option) => (
                  <label
                    key={option.value}
                    className={`cursor-pointer rounded-2xl border px-4 py-3 text-sm transition ${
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
                    {option.label}
                  </label>
                ))}
              </div>
            </fieldset>
          )}
        />
      </div>

      <div className="space-y-6">
        <Controller
          control={control}
          name="challenges"
          render={({ field }) => (
            <fieldset className="space-y-3">
              <legend className="text-sm font-semibold text-caf-noir">Where do you need help?</legend>
              <div className="grid gap-2 md:grid-cols-2">
                {challengeOptions.map((challenge) => {
                  const isChecked = field.value?.includes(challenge) ?? false;
                  return (
                    <label
                      key={challenge}
                      className={`flex items-start gap-3 rounded-2xl border p-4 text-sm transition ${
                        isChecked
                          ? 'border-sea-green bg-sea-green/5 text-sea-green'
                          : 'border-caf-noir/10 hover:border-caf-noir/30'
                      }`}
                    >
                      <input
                        type="checkbox"
                        value={challenge}
                        checked={isChecked}
                        onChange={(event) => {
                          const set = new Set(field.value ?? []);
                          if (event.target.checked) {
                            set.add(challenge);
                          } else {
                            set.delete(challenge);
                          }
                          field.onChange(Array.from(set));
                        }}
                        className="mt-1"
                      />
                      <span>{challenge}</span>
                    </label>
                  );
                })}
              </div>
              {errors.challenges && <p className="text-sm text-red-500">Select at least one challenge.</p>}
            </fieldset>
          )}
        />

        <fieldset className="space-y-3 rounded-2xl border border-caf-noir/10 p-6">
          <legend className="text-sm font-semibold text-caf-noir">Do you track food costs?</legend>
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <label className="flex items-center gap-2">
              <input type="radio" value="yes" {...register('knowsFoodCosts')} checked={knowsFoodCosts === 'yes'} />
              Yes
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" value="no" {...register('knowsFoodCosts')} checked={knowsFoodCosts === 'no'} />
              Not yet
            </label>
          </div>
          {knowsFoodCosts === 'yes' && (
            <label className="space-y-2 text-sm">
              <span>Average food cost %</span>
              <input
                type="number"
                step="0.1"
                placeholder="e.g. 32"
                className="w-full rounded-2xl border border-caf-noir/10 bg-white px-4 py-3 text-sm focus:border-sea-green focus:outline-none"
                {...register('avgFoodCostPct')}
              />
            </label>
          )}
        </fieldset>

        <label className="space-y-2">
          <span className="text-sm font-semibold text-caf-noir">POS System</span>
          <select
            className="w-full rounded-2xl border border-caf-noir/10 bg-white px-4 py-3 text-sm focus:border-sea-green focus:outline-none"
            {...register('posSystem')}
          >
            {posOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="flex items-center justify-between">
        <Button type="button" variant="outline" onClick={onBack}>
          Back
        </Button>
        <Button type="submit">Continue</Button>
      </div>
    </form>
  );
}
