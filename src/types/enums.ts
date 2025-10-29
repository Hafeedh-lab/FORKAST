export const PROMO_LEVELS = ['NONE', 'LIGHT', 'MODERATE', 'HEAVY'] as const;
export type PromoLevel = (typeof PROMO_LEVELS)[number];

export const TIMELINES = ['ACTIVELY_EVALUATING', 'PLANNING_AHEAD', 'JUST_EXPLORING'] as const;
export type Timeline = (typeof TIMELINES)[number];
