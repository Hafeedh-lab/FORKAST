export type AnalyticsEventPayload = {
  event: string;
  properties?: Record<string, unknown>;
};

export async function trackEvent(payload: AnalyticsEventPayload) {
  try {
    await fetch('/api/analytics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    console.warn('Analytics event failed', error);
  }
}
