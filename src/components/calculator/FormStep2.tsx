'use client';

import type { FieldErrors, UseFormRegister, UseFormSetValue, UseFormWatch } from 'react-hook-form';
import type { CalculatorFormValues, PromoLevel } from '@/types';

interface FormStep2Props {
  register: UseFormRegister<CalculatorFormValues>;
  errors: FieldErrors<CalculatorFormValues>;
  watch: UseFormWatch<CalculatorFormValues>;
  setValue: UseFormSetValue<CalculatorFormValues>;
}

const promoOptions: { value: PromoLevel; label: string; description: string }[] = [
  { value: 'NONE', label: 'None', description: 'We rarely or never run discounts.' },
  { value: 'LIGHT', label: 'Light', description: 'Occasional promos under 10% of orders.' },
  { value: 'MODERATE', label: 'Moderate', description: 'Promos drive 10-20% of orders.' },
  { value: 'HEAVY', label: 'Heavy', description: 'Discounts fuel more than 20% of orders.' },
];

export function FormStep2({ register, errors, watch, setValue }: FormStep2Props) {
  const foodCost = watch('foodCostPct') ?? 30;
  const foodCostField = register('foodCostPct', {
    valueAsNumber: true,
    required: 'Food cost percentage is required',
    min: { value: 15, message: 'Minimum 15%' },
    max: { value: 60, message: 'Maximum 60%' },
  });
  const promoUsage = watch('promoUsage') ?? 'MODERATE';
  const promoField = register('promoUsage', { required: 'Select your promo usage' });

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h2 className="text-2xl font-semibold">Dial in your margins</h2>
        <p className="text-sm text-gray-600">Share how your costs and promotions look today.</p>
      </header>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-caf-noir">Food cost percentage</span>
          <span className="text-sm font-semibold text-sea-green">{foodCost}%</span>
        </div>
        <input
          type="range"
          min={15}
          max={60}
          step={1}
          value={foodCost}
          onChange={(event) => {
            foodCostField.onChange(event);
            setValue('foodCostPct', Number(event.target.value), { shouldDirty: true, shouldValidate: true });
          }}
          onBlur={foodCostField.onBlur}
          name={foodCostField.name}
          ref={foodCostField.ref}
          className="h-2 w-full cursor-pointer appearance-none rounded-full bg-ash-gray/60 accent-sea-green"
          aria-label="Food cost percentage"
        />
        {errors.foodCostPct ? (
          <p className="text-sm text-error">{errors.foodCostPct.message as string}</p>
        ) : (
          <p className="text-xs text-gray-500">Typical range is 25-35% for fast casual concepts.</p>
        )}
      </div>

      <fieldset className="space-y-3">
        <legend className="text-sm font-medium text-caf-noir">How often do you discount or run promos?</legend>
        <div className="grid gap-3 md:grid-cols-2">
          {promoOptions.map((option) => {
            const isActive = promoUsage === option.value;
            return (
              <label
                key={option.value}
                className={`flex cursor-pointer flex-col rounded-lg border p-4 transition focus-within:ring-2 focus-within:ring-sea-green/40 ${
                  isActive ? 'border-sea-green bg-sea-green/5' : 'border-ash-gray hover:border-sea-green/60'
                }`}
              >
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    value={option.value}
                    checked={isActive}
                    onChange={(event) => {
                      promoField.onChange(event);
                      setValue('promoUsage', option.value, { shouldValidate: true, shouldDirty: true });
                    }}
                    onBlur={promoField.onBlur}
                    name={promoField.name}
                    ref={promoField.ref}
                    className="h-4 w-4 border-2 border-ash-gray text-sea-green focus:ring-sea-green"
                  />
                  <span className="text-sm font-semibold text-caf-noir">{option.label}</span>
                </div>
                <p className="mt-2 text-xs text-gray-600">{option.description}</p>
              </label>
            );
          })}
        </div>
        {errors.promoUsage ? <p className="text-sm text-error">{errors.promoUsage.message as string}</p> : null}
      </fieldset>
    </div>
  );
}
