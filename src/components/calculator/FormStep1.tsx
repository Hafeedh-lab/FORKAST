'use client';

import type { FieldErrors, UseFormRegister, UseFormSetValue } from 'react-hook-form';
import { Input } from '@/components/ui/Input';
import type { CalculatorFormValues } from '@/types';

interface FormStep1Props {
  register: UseFormRegister<CalculatorFormValues>;
  errors: FieldErrors<CalculatorFormValues>;
  setValue: UseFormSetValue<CalculatorFormValues>;
}

const quickPicks = [12, 18, 25];

export function FormStep1({ register, errors, setValue }: FormStep1Props) {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h2 className="text-2xl font-semibold">Let&apos;s start with the basics</h2>
        <p className="text-sm text-gray-600">Tell us about your average order value and weekly volume.</p>
      </header>

      <div className="space-y-3">
        <label className="block text-sm font-medium text-caf-noir" htmlFor="avgTicket">
          Average ticket size
        </label>
        <div className="relative">
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">$</span>
          <input
            id="avgTicket"
            type="number"
            step="0.01"
            inputMode="decimal"
            className="input w-full pl-8"
            placeholder="18.50"
            {...register('avgTicket', {
              valueAsNumber: true,
              required: 'Average ticket is required',
              min: { value: 3, message: 'Minimum $3' },
              max: { value: 200, message: 'Maximum $200' },
            })}
          />
        </div>
        {errors.avgTicket ? (
          <p className="text-sm text-error">{errors.avgTicket.message as string}</p>
        ) : (
          <p className="text-xs text-gray-500">This is what guests typically spend per order across channels.</p>
        )}
        <div className="flex flex-wrap gap-2" role="group" aria-label="Quick ticket size options">
          {quickPicks.map((value) => (
            <button
              key={value}
              type="button"
              className="rounded-full border border-ash-gray px-3 py-1 text-sm text-gray-600 transition hover:border-sea-green hover:text-sea-green"
              onClick={() => setValue('avgTicket', value, { shouldValidate: true, shouldDirty: true })}
            >
              ${value}
            </button>
          ))}
        </div>
      </div>

      <Input
        type="number"
        inputMode="numeric"
        label="Weekly transactions"
        placeholder="500"
        helperText="Include dine-in, takeout, delivery, and catering orders."
        {...register('weeklyOrders', {
          valueAsNumber: true,
          required: 'Weekly transactions are required',
          min: { value: 50, message: 'Minimum 50 orders per week' },
        })}
        error={errors.weeklyOrders?.message as string}
        required
      />
    </div>
  );
}
