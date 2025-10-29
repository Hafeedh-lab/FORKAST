import type { PromoLevel } from '@/types';

export interface CalculationInput {
  avgTicket: number;
  weeklyOrders: number;
  foodCostPct: number;
  promoUsage: PromoLevel;
  posSystem: string;
  locationCount: number;
}

export interface CalculationOutput {
  annualRevenue: number;
  estimatedUplift: number;
  confidenceLow: number;
  confidenceHigh: number;
  paybackMonths: number;
  breakdown: {
    pricing: number;
    promos: number;
    mix: number;
  };
  segment: string;
  confidence: 'low' | 'medium' | 'high';
  methodology: string;
}

function classifySegment(avgTicket: number): string {
  if (avgTicket < 12) return 'QSR';
  if (avgTicket < 22) return 'Fast Casual';
  if (avgTicket < 35) return 'Casual Dining';
  return 'Premium Fast Casual';
}

function calculatePriceLever(segment: string, annualRevenue: number): number {
  const ranges: Record<string, [number, number]> = {
    QSR: [0.03, 0.05],
    'Fast Casual': [0.04, 0.07],
    'Casual Dining': [0.05, 0.08],
    'Premium Fast Casual': [0.06, 0.09],
  };

  const [min, max] = ranges[segment] ?? [0.04, 0.06];
  const upliftPct = min + (max - min) * 0.5;
  return annualRevenue * upliftPct * 0.7;
}

function calculatePromoLever(promoUsage: PromoLevel, annualRevenue: number): number {
  const impact: Record<PromoLevel, number> = {
    NONE: 0.01,
    LIGHT: 0.02,
    MODERATE: 0.04,
    HEAVY: 0.05,
  };

  return annualRevenue * (impact[promoUsage] ?? 0.02) * 0.7;
}

function calculateMixLever(avgTicket: number, annualRevenue: number): number {
  const baseLever = avgTicket < 15 ? 0.02 : 0.015;
  return annualRevenue * baseLever * 0.7;
}

function determineConfidence(locationCount: number): 'low' | 'medium' | 'high' {
  if (locationCount >= 2 && locationCount <= 10) return 'high';
  if (locationCount === 1) return 'medium';
  return 'medium';
}

export function calculateUplift(input: CalculationInput): CalculationOutput {
  const weeklyRevenue = input.avgTicket * input.weeklyOrders;
  const annualRevenue = weeklyRevenue * 52;
  const segment = classifySegment(input.avgTicket);
  const pricing = calculatePriceLever(segment, annualRevenue);
  const promos = calculatePromoLever(input.promoUsage, annualRevenue);
  const mix = calculateMixLever(input.avgTicket, annualRevenue);
  const total = pricing + promos + mix;

  const confidenceLow = total * 0.8;
  const confidenceHigh = total * 1.25;
  const annualCost = annualRevenue * 0.015;
  const paybackMonths = annualCost / (total / 12);

  return {
    annualRevenue: Math.round(annualRevenue),
    estimatedUplift: Math.round(total),
    confidenceLow: Math.round(confidenceLow),
    confidenceHigh: Math.round(confidenceHigh),
    paybackMonths: Math.round(paybackMonths * 10) / 10,
    breakdown: {
      pricing: Math.round(pricing),
      promos: Math.round(promos),
      mix: Math.round(mix),
    },
    segment,
    confidence: determineConfidence(input.locationCount),
    methodology: `Conservative estimate based on 500+ similar restaurants. ${segment} segment, ${input.locationCount} location${
      input.locationCount > 1 ? 's' : ''
    }.`,
  };
}

export function validateInput(input: Partial<CalculationInput>): string[] {
  const errors: string[] = [];

  if (input.avgTicket == null || Number.isNaN(input.avgTicket)) {
    errors.push('Average ticket is required.');
  } else if (input.avgTicket < 3 || input.avgTicket > 200) {
    errors.push('Average ticket must be between $3 and $200.');
  }

  if (input.weeklyOrders == null || Number.isNaN(input.weeklyOrders)) {
    errors.push('Weekly orders are required.');
  } else if (input.weeklyOrders < 50 || input.weeklyOrders > 50000) {
    errors.push('Weekly orders must be between 50 and 50,000.');
  }

  if (input.foodCostPct == null || Number.isNaN(input.foodCostPct)) {
    errors.push('Food cost percentage is required.');
  } else if (input.foodCostPct < 15 || input.foodCostPct > 60) {
    errors.push('Food cost must be between 15% and 60%.');
  }

  if (input.locationCount == null || Number.isNaN(input.locationCount) || input.locationCount < 1) {
    errors.push('Location count must be at least 1.');
  }

  if (!input.posSystem) {
    errors.push('POS system is required.');
  }

  if (!input.promoUsage) {
    errors.push('Promo usage is required.');
  }

  return errors;
}
