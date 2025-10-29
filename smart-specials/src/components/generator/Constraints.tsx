'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';

interface ConstraintsData {
  timeSlot: 'today_lunch' | 'today_dinner' | 'tomorrow' | 'weekend' | 'next_week';
  ingredients: string[];
  targetMargin?: 'premium' | 'standard' | 'volume';
}

interface ConstraintsProps {
  initial?: ConstraintsData;
  onBack: () => void;
  onNext: (data: ConstraintsData) => void;
}

const times = [
  { value: 'today_lunch', label: 'Today (Lunch)' },
  { value: 'today_dinner', label: 'Today (Dinner)' },
  { value: 'tomorrow', label: 'Tomorrow' },
  { value: 'weekend', label: 'This Weekend' },
  { value: 'next_week', label: 'Next Week' },
] as const;

const margins = [
  { value: 'premium', label: '<25% food cost (Premium)' },
  { value: 'standard', label: '25-35% food cost (Standard)' },
  { value: 'volume', label: '35-45% food cost (Volume)' },
] as const;

export const Constraints: React.FC<ConstraintsProps> = ({ initial, onBack, onNext }) => {
  const [timeSlot, setTimeSlot] = useState(initial?.timeSlot ?? 'today_dinner');
  const [ingredients, setIngredients] = useState<string[]>(initial?.ingredients ?? []);
  const [targetMargin, setTargetMargin] = useState<ConstraintsData['targetMargin']>(
    initial?.targetMargin ?? 'standard',
  );
  const [inputValue, setInputValue] = useState('');

  const addIngredient = () => {
    if (!inputValue) return;
    setIngredients((prev) => Array.from(new Set([...prev, inputValue.trim()])));
    setInputValue('');
  };

  const removeIngredient = (ingredient: string) => {
    setIngredients((prev) => prev.filter((item) => item !== ingredient));
  };

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <h2 className="font-heading text-2xl font-bold">When will you run this?</h2>
        <p className="text-sm text-gray-600">
          Timing helps the engine recommend specials that match guest expectations and prep windows.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {times.map((option) => (
            <motion.button
              key={option.value}
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={() => setTimeSlot(option.value)}
              className={`rounded-xl border-2 p-4 text-left transition-all ${
                timeSlot === option.value
                  ? 'border-sea-green bg-sea-green/5'
                  : 'border-ash-gray hover:border-sea-green/50'
              }`}
            >
              {option.label}
            </motion.button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="font-heading text-xl font-semibold">Ingredients to highlight (optional)</h3>
        <div className="flex flex-wrap gap-2">
          {ingredients.map((ingredient) => (
            <span
              key={ingredient}
              className="inline-flex items-center gap-2 rounded-full bg-card-hover px-3 py-1 text-sm"
            >
              {ingredient}
              <button type="button" onClick={() => removeIngredient(ingredient)} aria-label={`Remove ${ingredient}`}>
                ✕
              </button>
            </span>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
            className="flex-1 rounded-full border border-ash-gray px-4 py-2 text-sm focus:border-sea-green focus:outline-none"
            placeholder="e.g. avocado, brisket, cauliflower"
          />
          <Button type="button" variant="outline" onClick={addIngredient}>
            Add
          </Button>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="font-heading text-xl font-semibold">Target food cost</h3>
        <div className="grid gap-3 sm:grid-cols-3">
          {margins.map((option) => (
            <motion.button
              key={option.value}
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={() => setTargetMargin(option.value)}
              className={`rounded-xl border-2 p-4 text-left transition-all ${
                targetMargin === option.value
                  ? 'border-sea-green bg-sea-green/5'
                  : 'border-ash-gray hover:border-sea-green/50'
              }`}
            >
              {option.label}
            </motion.button>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <Button variant="outline" className="flex-1" onClick={onBack}>
          Back
        </Button>
        <Button
          className="flex-1"
          onClick={() => onNext({ timeSlot, ingredients, targetMargin })}
        >
          Next: Pick your vibe →
        </Button>
      </div>
    </div>
  );
};
