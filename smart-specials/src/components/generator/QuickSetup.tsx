'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';

interface QuickSetupProps {
  onComplete: (data: { cuisine: string; goal: string }) => void;
}

export const QuickSetup: React.FC<QuickSetupProps> = ({ onComplete }) => {
  const [cuisine, setCuisine] = useState('');
  const [goal, setGoal] = useState('');

  const cuisines = [
    { value: 'mexican', label: '🌮 Mexican', popular: true },
    { value: 'american', label: '🍔 American', popular: true },
    { value: 'italian', label: '🍝 Italian', popular: true },
    { value: 'asian', label: '🍜 Asian' },
    { value: 'mediterranean', label: '🥙 Mediterranean' },
    { value: 'other', label: '🍽️ Other' },
  ];

  const goals = [
    {
      value: 'drive_traffic',
      icon: '🚀',
      label: 'Drive Traffic',
      desc: 'Fill seats during slow hours',
    },
    {
      value: 'boost_margin',
      icon: '💰',
      label: 'Boost Margin',
      desc: 'Maximize profit per order',
    },
    {
      value: 'clear_inventory',
      icon: '📦',
      label: 'Clear Inventory',
      desc: 'Move slow-moving items',
    },
    {
      value: 'increase_ticket',
      icon: '📈',
      label: 'Increase Ticket',
      desc: 'Upsell and bundle',
    },
  ];

  const canProceed = cuisine && goal;

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="font-heading text-3xl font-bold">Let&apos;s generate your special</h2>
        <p className="text-gray-600">Answer two quick questions to get started.</p>
      </div>

      <div>
        <label className="mb-4 block text-lg font-semibold">What&apos;s your cuisine?</label>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {cuisines.map((c) => (
            <motion.button
              key={c.value}
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => setCuisine(c.value)}
              className={`rounded-xl border-2 p-4 text-left transition-all ${
                cuisine === c.value
                  ? 'border-sea-green bg-sea-green/5'
                  : 'border-ash-gray hover:border-sea-green/50'
              }`}
            >
              <div className="text-2xl">{c.label.split(' ')[0]}</div>
              <div className="font-semibold">{c.label.split(' ').slice(1).join(' ')}</div>
              {c.popular && (
                <span className="mt-2 inline-block rounded-full bg-badge-bg px-2 py-0.5 text-xs text-badge-text">
                  Popular
                </span>
              )}
            </motion.button>
          ))}
        </div>
      </div>

      <div>
        <label className="mb-4 block text-lg font-semibold">What&apos;s your goal today?</label>
        <div className="space-y-3">
          {goals.map((g) => (
            <motion.button
              key={g.value}
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={() => setGoal(g.value)}
              className={`flex w-full items-start gap-3 rounded-xl border-2 p-4 text-left transition-all ${
                goal === g.value
                  ? 'border-sea-green bg-sea-green/5'
                  : 'border-ash-gray hover:border-sea-green/50'
              }`}
            >
              <div className="text-3xl">{g.icon}</div>
              <div className="flex-1">
                <div className="text-lg font-semibold">{g.label}</div>
                <div className="text-sm text-gray-600">{g.desc}</div>
              </div>
              {goal === g.value && (
                <div className="text-sea-green">✔</div>
              )}
            </motion.button>
          ))}
        </div>
      </div>

      <Button
        onClick={() => onComplete({ cuisine, goal })}
        disabled={!canProceed}
        size="lg"
        className="w-full"
      >
        Next: When to run it →
      </Button>
    </div>
  );
};
