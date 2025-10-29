'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';

interface StylePickerProps {
  onBack: () => void;
  onSubmit: (style: 'bold' | 'comfort' | 'premium' | 'playful') => void;
  initialStyle?: 'bold' | 'comfort' | 'premium' | 'playful';
  loading?: boolean;
}

const styles = [
  {
    value: 'bold',
    title: '🔥 Bold & Exciting',
    description: 'High energy, craveable specials built to capture attention.',
  },
  {
    value: 'comfort',
    title: '😋 Comfort & Craveable',
    description: 'Warm, familiar flavors that drive repeat orders.',
  },
  {
    value: 'premium',
    title: '🌟 Premium & Upscale',
    description: 'Elevated experiences that justify higher price points.',
  },
  {
    value: 'playful',
    title: '🎉 Fun & Playful',
    description: 'Delight guests with unexpected twists and social buzz.',
  },
] as const;

export const StylePicker: React.FC<StylePickerProps> = ({ onBack, onSubmit, initialStyle, loading }) => {
  const [style, setStyle] = useState(initialStyle ?? 'comfort');

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h2 className="font-heading text-3xl font-bold">Pick your vibe</h2>
        <p className="text-sm text-gray-600">Match the tone of your dining room or today&apos;s guests.</p>
      </div>
      <div className="space-y-3">
        {styles.map((option) => (
          <motion.button
            key={option.value}
            type="button"
            whileTap={{ scale: 0.98 }}
            onClick={() => setStyle(option.value)}
            className={`flex w-full flex-col items-start gap-2 rounded-xl border-2 p-4 text-left transition-all ${
              style === option.value
                ? 'border-sea-green bg-sea-green/5'
                : 'border-ash-gray hover:border-sea-green/50'
            }`}
          >
            <div className="text-lg font-semibold">{option.title}</div>
            <p className="text-sm text-gray-600">{option.description}</p>
          </motion.button>
        ))}
      </div>
      <div className="flex gap-3">
        <Button variant="outline" className="flex-1" onClick={onBack}>
          Back
        </Button>
        <Button
          className="flex-1"
          disabled={loading}
          onClick={() => onSubmit(style)}
        >
          {loading ? 'Generating…' : 'Generate my specials →'}
        </Button>
      </div>
    </div>
  );
};
