'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';

interface ImplementationKitProps {
  specialName: string;
}

interface EmailPayload {
  email: string;
  firstName?: string;
  restaurantName?: string;
  weeklyEmail: boolean;
}

const KIT_COMPONENTS = [
  {
    icon: '📄',
    title: 'Ready-to-print flyer',
    description: '8.5×11 counter sign with psychological pricing cues',
    action: 'Preview',
  },
  {
    icon: '📱',
    title: 'Social media kit',
    description: 'Instagram & Facebook captions plus story assets',
    action: 'Copy text',
  },
  {
    icon: '📝',
    title: 'Staff training note',
    description: 'Talk tracks, upsells, and kitchen reminders',
    action: 'View',
  },
  {
    icon: '💳',
    title: 'POS setup guide',
    description: 'Toast, Square, and Clover step-by-step instructions',
    action: 'Open guide',
  },
  {
    icon: '📊',
    title: 'Success tracking sheet',
    description: 'Track orders, revenue, and actual margin',
    action: 'Download',
  },
];

export const ImplementationKit: React.FC<ImplementationKitProps> = ({ specialName }) => {
  const [showEmailGate, setShowEmailGate] = useState(false);

  const sendKitEmail = async (payload: EmailPayload) => {
    try {
      await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    } catch (error) {
      console.warn('Failed to subscribe user for kit email', error);
    }
  };

  return (
    <section className="space-y-6">
      <header className="text-center">
        <h2 className="font-heading text-2xl font-bold">Launch {specialName} in minutes</h2>
        <p className="text-sm text-gray-600">Everything your team needs, packaged for speed and consistency.</p>
      </header>
      <div className="space-y-3">
        {KIT_COMPONENTS.map((component) => (
          <div key={component.title} className="flex items-center gap-4 rounded-xl border-2 border-ash-gray bg-white p-4">
            <div className="text-3xl">{component.icon}</div>
            <div className="flex-1">
              <div className="font-heading text-lg font-semibold">{component.title}</div>
              <div className="text-sm text-gray-600">{component.description}</div>
            </div>
            <Button variant="outline" size="sm">
              {component.action}
            </Button>
          </div>
        ))}
      </div>
      <div className="card border-2 border-sea-green bg-sea-green/5">
        <div className="flex items-start gap-4">
          <div className="text-3xl">📧</div>
          <div className="flex-1">
            <h3 className="font-heading text-lg font-semibold">Email me everything</h3>
            <p className="text-sm text-gray-600">
              Get the flyer, social copy, staff training note, POS instructions, and tracking sheet in one email.
            </p>
            <Button onClick={() => setShowEmailGate(true)}>Send my kit →</Button>
          </div>
        </div>
      </div>
      {showEmailGate && (
        <EmailGateModal
          onClose={() => setShowEmailGate(false)}
          onSubmit={async (details) => {
            await sendKitEmail(details);
            setShowEmailGate(false);
          }}
        />
      )}
    </section>
  );
};

interface EmailGateModalProps {
  onSubmit: (payload: EmailPayload) => Promise<void> | void;
  onClose: () => void;
}

const EmailGateModal: React.FC<EmailGateModalProps> = ({ onSubmit, onClose }) => {
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [restaurantName, setRestaurantName] = useState('');
  const [optIn, setOptIn] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!email) return;
    setLoading(true);
    await onSubmit({ email, firstName, restaurantName, weeklyEmail: optIn });
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
        <h3 className="font-heading text-xl font-semibold">Send the implementation kit to my inbox</h3>
        <p className="mt-2 text-sm text-gray-600">
          Drop your details and we&apos;ll deliver the full asset pack every Monday.
        </p>
        <div className="mt-4 space-y-3">
          <InputField label="Work email" value={email} onChange={setEmail} required type="email" />
          <InputField label="First name" value={firstName} onChange={setFirstName} required />
          <InputField label="Restaurant" value={restaurantName} onChange={setRestaurantName} />
          <label className="flex items-center gap-2 text-sm text-gray-600">
            <input type="checkbox" checked={optIn} onChange={(event) => setOptIn(event.target.checked)} />
            Send me weekly Fresh Pack drops (every Monday)
          </label>
        </div>
        <div className="mt-6 flex gap-3">
          <Button className="flex-1" onClick={handleSubmit} disabled={!email || loading}>
            {loading ? 'Sending…' : 'Send my kit'}
          </Button>
          <Button variant="outline" className="flex-1" onClick={onClose}>
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
};

interface InputFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  type?: string;
}

const InputField: React.FC<InputFieldProps> = ({ label, value, onChange, required, type = 'text' }) => (
  <label className="block text-left text-sm font-semibold text-caf-noir">
    {label}
    {required && <span className="text-sea-green">*</span>}
    <input
      className="mt-1 w-full rounded-full border border-ash-gray px-4 py-2 text-sm focus:border-sea-green focus:outline-none"
      value={value}
      type={type}
      onChange={(event) => onChange(event.target.value)}
      required={required}
    />
  </label>
);
