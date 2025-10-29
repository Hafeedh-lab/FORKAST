'use client';

import { CalculationOutput } from '@/lib/calculation-engine';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { analytics } from '@/lib/analytics';

interface ResultsDisplayProps {
  results: CalculationOutput;
  onDownloadPDF: () => void;
  onBookDemo: () => void;
}

export function ResultsDisplay({ results, onDownloadPDF, onBookDemo }: ResultsDisplayProps) {
  const chartData = [
    { name: 'Price optimization', value: results.breakdown.pricing },
    { name: 'Smarter promotions', value: results.breakdown.promos },
    { name: 'Mix management', value: results.breakdown.mix },
  ];

  return (
    <div className="space-y-8">
      <Card className="text-center">
        <div className="mb-4 inline-flex items-center justify-center gap-2 rounded-full bg-sea-green/10 px-4 py-1 text-sm font-semibold text-sea-green">
          Conservative estimate
        </div>
        <h2 className="text-4xl font-bold text-sea-green md:text-5xl">
          ${results.estimatedUplift.toLocaleString()}
        </h2>
        <p className="mt-2 text-base text-gray-600">Estimated annual profit uplift</p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-6 text-sm">
          <div>
            <span className="text-gray-500">Range</span>
            <p className="font-semibold text-caf-noir">
              ${results.confidenceLow.toLocaleString()} – ${results.confidenceHigh.toLocaleString()}
            </p>
          </div>
          <div>
            <span className="text-gray-500">Payback</span>
            <p className="font-semibold text-caf-noir">{results.paybackMonths} months</p>
          </div>
        </div>
      </Card>

      <Card>
        <h3 className="text-xl font-semibold">Your current state</h3>
        <dl className="mt-4 grid gap-4 md:grid-cols-3">
          <div>
            <dt className="text-sm text-gray-500">Annual revenue</dt>
            <dd className="text-lg font-semibold text-caf-noir">
              ${results.annualRevenue.toLocaleString()}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-gray-500">Segment</dt>
            <dd className="text-lg font-semibold text-caf-noir">{results.segment}</dd>
          </div>
          <div>
            <dt className="text-sm text-gray-500">Confidence level</dt>
            <dd className="text-lg font-semibold capitalize text-caf-noir">{results.confidence}</dd>
          </div>
        </dl>
      </Card>

      <Card>
        <h3 className="text-xl font-semibold">Where the uplift comes from</h3>
        <div className="mt-6 h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} role="img" aria-label="Uplift breakdown by lever">
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tickFormatter={(value) => `$${value / 1000}k`} width={60} />
              <Tooltip formatter={(value: number) => `$${value.toLocaleString()}`} />
              <Bar dataKey="value" fill="var(--sea-green)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card className="space-y-3">
        <h3 className="text-xl font-semibold">How we estimate</h3>
        <p className="text-sm text-gray-600">{results.methodology}</p>
      </Card>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button
          className="flex-1"
          onClick={() => {
            analytics.pdfDownloadClicked();
            onDownloadPDF();
          }}
        >
          📄 Download full report
        </Button>
        <Button
          variant="secondary"
          className="flex-1"
          onClick={() => {
            analytics.demoClicked();
            onBookDemo();
          }}
        >
          📅 Book a 20-min demo
        </Button>
      </div>
    </div>
  );
}
