'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import type { GeneratedSpecial } from '@/types/special';

interface SpecialCardProps {
  special: GeneratedSpecial;
  rank: number;
  onUse: () => void;
  onSave: () => void;
  onShare: () => void;
}

export const SpecialCard: React.FC<SpecialCardProps> = ({
  special,
  rank,
  onUse,
  onSave,
  onShare,
}) => {
  const [expanded, setExpanded] = useState(rank === 1);
  const totalCogs = special.components.reduce((sum, component) => sum + component.cogs, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: rank * 0.08 }}
      className={`rounded-xl border-2 bg-white transition-all ${
        rank === 1 ? 'border-sea-green shadow-lg' : 'border-ash-gray'
      }`}
    >
      <div className="p-6">
        {rank === 1 && (
          <span className="mb-3 inline-block rounded-full bg-sea-green px-3 py-1 text-sm font-semibold text-white">
            ⭐ Recommended
          </span>
        )}
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h3 className="font-heading text-2xl font-bold">{special.name}</h3>
            <p className="text-gray-600">{special.description}</p>
          </div>
        </div>

        <div className="mb-4 grid gap-4 sm:grid-cols-3">
          <div>
            <div className="text-xs uppercase text-gray-500">Suggested price</div>
            <div className="text-2xl font-bold text-sea-green">${special.suggestedPrice.toFixed(2)}</div>
          </div>
          <div>
            <div className="text-xs uppercase text-gray-500">Margin</div>
            <div className="text-2xl font-bold">{special.marginPct}%</div>
          </div>
          <div>
            <div className="text-xs uppercase text-gray-500">Profit / order</div>
            <div className="text-2xl font-bold">${special.profitPerOrder.toFixed(2)}</div>
          </div>
        </div>

        <div className="mb-4 flex items-center gap-2">
          <span className="text-sm text-gray-500">🕐 Best for:</span>
          <span className="rounded-lg bg-air-force-blue/10 px-2 py-1 text-sm text-air-force-blue">
            {special.bestTime}
          </span>
        </div>

        <div>
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="flex items-center gap-2 text-sm font-semibold text-sea-green"
          >
            {expanded ? '▼' : '▶'} Why this works
          </button>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              className="mt-3 space-y-2"
            >
              {special.rationale.map((reason) => (
                <div key={reason} className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="text-sea-green">•</span>
                  <span>{reason}</span>
                </div>
              ))}
            </motion.div>
          )}
        </div>

        {expanded && (
          <div className="mt-5 rounded-xl bg-gray-50 p-4">
            <div className="font-semibold">What&apos;s included</div>
            <ul className="mt-2 space-y-1 text-sm">
              {special.components.map((component) => (
                <li key={component.item}>
                  • {component.qty} × {component.item}{' '}
                  <span className="text-gray-500">(COGS: ${component.cogs.toFixed(2)})</span>
                </li>
              ))}
            </ul>
            <div className="mt-3 border-t border-gray-200 pt-2 text-sm">
              <div className="flex justify-between font-semibold">
                <span>Total COGS</span>
                <span>${totalCogs.toFixed(2)}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-2 border-t border-gray-200 p-4">
        <Button onClick={onUse} className="flex-1">
          Use this special
        </Button>
        <button
          type="button"
          onClick={onSave}
          className="rounded-lg border-2 border-ash-gray px-4 py-2 text-lg transition hover:border-sea-green"
          aria-label="Save special"
        >
          ❤️
        </button>
        <button
          type="button"
          onClick={onShare}
          className="rounded-lg border-2 border-ash-gray px-4 py-2 text-lg transition hover:border-sea-green"
          aria-label="Share special"
        >
          📤
        </button>
      </div>
    </motion.div>
  );
};
