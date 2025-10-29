import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Profit Pulse Results | ForkastApp.ai',
};

export default function ResultsPage() {
  return (
    <main className="min-h-screen bg-seasalt py-16">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-4 text-center">
        <h1 className="text-4xl font-bold">View your Profit Pulse results</h1>
        <p className="text-gray-600">
          To protect your data, results are only available immediately after completing the calculator. Start a fresh run to see your estimated uplift and personalized recommendations.
        </p>
        <Link href="/calculator" className="btn btn-primary">
          Relaunch calculator
        </Link>
      </div>
    </main>
  );
}
