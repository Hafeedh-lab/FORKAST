import type { Metadata } from 'next';
import './globals.css';
import { InstallPrompt } from '@/components/pwa/InstallPrompt';

export const metadata: Metadata = {
  title: 'Forkast Specials Generator',
  description: 'Generate profitable daily specials in 30 seconds with full implementation kits.',
  manifest: '/manifest.json',
  themeColor: '#38845C',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-seasalt text-caf-noir">
        <div className="min-h-screen pb-24">
          {children}
        </div>
        <InstallPrompt />
      </body>
    </html>
  );
}
