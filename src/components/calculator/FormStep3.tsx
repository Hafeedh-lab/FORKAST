'use client';

import type { FieldErrors, UseFormRegister, UseFormSetValue } from 'react-hook-form';
import type { CalculatorFormValues } from '@/types';
import { Input } from '@/components/ui/Input';

interface FormStep3Props {
  register: UseFormRegister<CalculatorFormValues>;
  errors: FieldErrors<CalculatorFormValues>;
  setValue: UseFormSetValue<CalculatorFormValues>;
}

const posSystems = ['Toast', 'Square', 'Clover', 'Aloha', 'Lightspeed', 'Revel', 'Other'];
const locationOptions = [
  { label: '1', value: 1 },
  { label: '2-5', value: 3 },
  { label: '6-10', value: 8 },
  { label: '11-25', value: 15 },
  { label: '25+', value: 25 },
];

export function FormStep3({ register, errors, setValue }: FormStep3Props) {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h2 className="text-2xl font-semibold">Almost there</h2>
        <p className="text-sm text-gray-600">A few final details help us benchmark your performance.</p>
      </header>

      <div className="space-y-3">
        <label className="text-sm font-medium text-caf-noir" htmlFor="posSystem">
          Which POS are you using?
        </label>
        <select
          id="posSystem"
          className="input w-full"
          {...register('posSystem', { required: 'POS system is required' })}
        >
          <option value="" disabled>
            Select your POS system
          </option>
          {posSystems.map((system) => (
            <option key={system} value={system}>
              {system}
            </option>
          ))}
        </select>
        {errors.posSystem ? <p className="text-sm text-error">{errors.posSystem.message as string}</p> : null}
      </div>

      <fieldset className="space-y-3">
        <legend className="text-sm font-medium text-caf-noir">How many locations do you operate?</legend>
        <div className="flex flex-wrap gap-2">
          {locationOptions.map((option) => (
            <button
              key={option.label}
              type="button"
              className="rounded-full border border-ash-gray px-4 py-2 text-sm text-gray-600 transition hover:border-sea-green hover:text-sea-green"
              onClick={() => setValue('locationCount', option.value, { shouldValidate: true, shouldDirty: true })}
            >
              {option.label}
            </button>
          ))}
        </div>
        <Input
          type="number"
          inputMode="numeric"
          label="Or enter an exact number"
          placeholder="3"
          {...register('locationCount', {
            valueAsNumber: true,
            required: 'Location count is required',
            min: { value: 1, message: 'Must be at least 1 location' },
          })}
          error={errors.locationCount?.message as string}
          required
        />
      </fieldset>
    </div>
  );
}
