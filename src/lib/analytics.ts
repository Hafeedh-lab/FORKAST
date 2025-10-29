'use client';

import posthog from 'posthog-js';

type Properties = Record<string, unknown> | undefined;

let initialized = false;

export function initAnalytics() {
  if (initialized || typeof window === 'undefined') {
    return;
  }

  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  if (!key) {
    if (process.env.NODE_ENV === 'development') {
      console.warn('PostHog key missing – analytics disabled');
    }
    return;
  }

  posthog.init(key, {
    api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST ?? 'https://app.posthog.com',
    capture_pageview: true,
    autocapture: false,
    loaded: (client) => {
      if (process.env.NODE_ENV === 'development') {
        client.debug();
      }
    },
  });
  initialized = true;
}

export function trackEvent(name: string, properties?: Properties) {
  if (typeof window === 'undefined' || !initialized) return;
  posthog.capture(name, properties);
}

export const analytics = {
  calculatorStarted: () => trackEvent('calculator_started'),
  calculatorStepCompleted: (step: number) => trackEvent('calculator_step_completed', { step }),
  calculatorCompleted: (results: Properties) => trackEvent('calculator_completed', results),
  pdfDownloadClicked: () => trackEvent('pdf_download_clicked'),
  demoClicked: () => trackEvent('demo_clicked'),
  emailSubmitted: () => trackEvent('email_submitted'),
};
