import { calculateUplift, validateInput } from '@/lib/calculation-engine';
import { PromoLevel } from '@/types';

describe('calculation engine', () => {
  it('produces uplift for a fast casual concept', () => {
    const result = calculateUplift({
      avgTicket: 18,
      weeklyOrders: 500,
      foodCostPct: 30,
      promoUsage: 'MODERATE' as PromoLevel,
      posSystem: 'Toast',
      locationCount: 3,
    });

    expect(result.annualRevenue).toBe(468000);
    expect(result.estimatedUplift).toBeGreaterThan(20000);
    expect(result.estimatedUplift).toBeLessThan(80000);
    expect(result.segment).toBe('Fast Casual');
  });

  it('validates obvious out-of-range inputs', () => {
    const errors = validateInput({
      avgTicket: 250,
      weeklyOrders: 10,
      foodCostPct: 75,
      locationCount: 0,
      posSystem: '',
      promoUsage: undefined,
    } as any);

    expect(errors).toHaveLength(6);
  });
});
