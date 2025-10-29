import type { Metadata } from 'next';
import './globals.css';
import { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Profit Pulse Calculator | ForkastApp.ai',
  description:
    'Estimate your restaurant\'s profit uplift from AI-driven pricing in under 2 minutes with the Forkast Profit Pulse calculator.',
  viewport: {
    width: 'device-width',
    initialScale: 1,
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-seasalt text-caf-noir">
        {children}
      </body>
    </html>
  );
}
