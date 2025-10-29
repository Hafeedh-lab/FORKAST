export interface RecommendationSummary {
  itemId: string;
  itemName: string;
  currentPrice: number;
  recommendedPrice: number;
  changePct: number;
  annualImpact: number;
  rationale: string;
  confidence: number;
  category: string;
  rank: number;
}
