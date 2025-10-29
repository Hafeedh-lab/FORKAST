'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';

export const InstallPrompt = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<Event | null>(null);
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    const handler = (event: Event) => {
      event.preventDefault();
      setDeferredPrompt(event);

      const visits = Number.parseInt(localStorage.getItem('visitCount') ?? '0', 10) + 1;
      localStorage.setItem('visitCount', visits.toString());

      if (visits >= 2) {
        setTimeout(() => setShowPrompt(true), 3000);
      }
    };

    window.addEventListener('beforeinstallprompt', handler);

    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;

    // @ts-expect-error the event has prompt() in supported browsers
    deferredPrompt.prompt();
    // @ts-expect-error userChoice is available after prompt
    const { outcome } = await deferredPrompt.userChoice;

    if (outcome === 'accepted') {
      console.info('PWA install accepted');
    }

    setDeferredPrompt(null);
    setShowPrompt(false);
  };

  if (!showPrompt || !deferredPrompt) {
    return null;
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        className="fixed bottom-4 left-4 right-4 z-50 md:left-auto md:right-4 md:w-96"
      >
        <div className="card border-2 border-sea-green">
          <div className="mb-4 flex items-start gap-3">
            <div className="text-3xl">📱</div>
            <div className="flex-1">
              <h3 className="font-heading text-lg font-semibold">Add to home screen</h3>
              <p className="text-sm text-gray-600">
                Quick access to the specials generator. No app store required.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowPrompt(false)}
              className="text-gray-400 transition hover:text-gray-600"
              aria-label="Dismiss install prompt"
            >
              ✕
            </button>
          </div>
          <div className="flex gap-2">
            <Button onClick={handleInstall} className="flex-1">
              Install
            </Button>
            <Button variant="outline" onClick={() => setShowPrompt(false)}>
              Not now
            </Button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
