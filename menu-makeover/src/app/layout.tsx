import type { Metadata } from 'next';
import { DM_Sans, Clash_Grotesk } from 'next/font/google';
import '@/app/globals.css';

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-heading' });
const clashGrotesk = Clash_Grotesk({ subsets: ['latin'], variable: '--font-body' });

export const metadata: Metadata = {
  title: 'Forkast Menu Makeover',
  description:
    'Upload your menu to receive a personalized pricing analysis from Forkast within 72 hours.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${clashGrotesk.variable}`}>
      <body className="bg-seasalt text-caf-noir min-h-screen">
        {children}
      </body>
    </html>
  );
}
