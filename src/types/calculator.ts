import type { PromoLevel, Timeline } from './enums';

export interface CalculatorFormValues {
  avgTicket: number;
  weeklyOrders: number;
  foodCostPct: number;
  promoUsage: PromoLevel;
  posSystem: string;
  locationCount: number;
}

export interface LeadCaptureValues {
  submissionId: string;
  email: string;
  firstName: string;
  lastName?: string;
  companyName?: string;
  phone?: string;
  timeline?: Timeline;
}
