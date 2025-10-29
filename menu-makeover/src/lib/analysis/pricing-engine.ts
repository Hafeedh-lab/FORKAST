interface MenuItem {
  id: string;
  name: string;
  price?: number;
  category?: string;
  estimatedCogs?: number;
}

interface Recommendation {
  itemId: string;
  rank: number;
  currentPrice: number;
  recommendedPrice: number;
  changePct: number;
  annualImpact: number;
  rationale: string;
  confidence: number;
  category: string;
}

export async function generateRecommendations(
  items: MenuItem[],
  context: {
    cuisineType: string;
    businessGoal: string;
    avgCheck?: number;
    locationCount: number;
  },
): Promise<Recommendation[]> {
  const opportunities: Recommendation[] = [];

  for (const item of items) {
    if (!item.price || item.price <= 0) continue;

    const analysis = analyzeItem(item, context);

    if (analysis.opportunityScore > 70) {
      opportunities.push({
        itemId: item.id,
        rank: 0,
        currentPrice: item.price,
        recommendedPrice: analysis.recommendedPrice,
        changePct: ((analysis.recommendedPrice - item.price) / item.price) * 100,
        annualImpact: analysis.estimatedImpact,
        rationale: analysis.rationale,
        confidence: analysis.confidence,
        category: item.category ?? 'Uncategorized',
      });
    }
  }

  opportunities.sort((a, b) => b.annualImpact - a.annualImpact);
  opportunities.forEach((opp, index) => {
    opp.rank = index + 1;
  });

  return opportunities.slice(0, 10);
}

function analyzeItem(item: MenuItem, context: { cuisineType: string; businessGoal: string; locationCount: number }) {
  const currentPrice = item.price ?? 0;
  const benchmarkPrice = getBenchmarkPrice(item.category ?? '', context.cuisineType);
  const cogs = item.estimatedCogs ?? estimateCOGS(item.category ?? '', context.cuisineType);
  const currentMargin = currentPrice > 0 ? (currentPrice - cogs) / currentPrice : 0;
  const targetMargin = context.businessGoal === 'margin' ? 0.65 : context.businessGoal === 'traffic' ? 0.5 : 0.55;
  const priceFromMargin = cogs / (1 - targetMargin);
  const recommendedPrice = applyCharmPricing(priceFromMargin);
  const finalPrice = Math.min(recommendedPrice, benchmarkPrice * 1.1);
  const priceDiff = finalPrice - currentPrice;
  const opportunityScore = Math.max(0, Math.min((priceDiff / Math.max(currentPrice, 0.01)) * 1000, 100));
  const weeklyOrders = 30;
  const annualImpact = priceDiff * weeklyOrders * 52 * context.locationCount;

  let rationale = '';
  if (benchmarkPrice && currentPrice < benchmarkPrice * 0.9) {
    rationale += `Currently priced at $${currentPrice.toFixed(2)}, which is ${(100 - (currentPrice / benchmarkPrice) * 100).toFixed(0)}% below the local market average of $${benchmarkPrice.toFixed(2)}. `;
  }
  rationale += `Raising to $${finalPrice.toFixed(2)} uses charm pricing psychology while maintaining competitive positioning. `;
  if (currentMargin < targetMargin) {
    rationale += `Improves margin from ${(currentMargin * 100).toFixed(0)}% toward a ${(targetMargin * 100).toFixed(0)}% target.`;
  }

  return {
    recommendedPrice: finalPrice,
    opportunityScore,
    estimatedImpact: Math.round(annualImpact),
    rationale,
    confidence: 0.75,
  };
}

function getBenchmarkPrice(category: string, cuisine: string): number {
  const benchmarks: Record<string, Record<string, number>> = {
    mexican: {
      taco: 4.5,
      burrito: 9.5,
      quesadilla: 8.0,
      nachos: 10.0,
    },
    american: {
      burger: 12.0,
      sandwich: 11.0,
      salad: 10.0,
      pizza: 14.0,
    },
  };

  const cuisineKey = cuisine.toLowerCase();
  const categoryKey = category.toLowerCase();
  return benchmarks[cuisineKey]?.[categoryKey] ?? 12.0;
}

function estimateCOGS(category: string, cuisine: string): number {
  const cogsMap: Record<string, number> = {
    taco: 1.5,
    burrito: 3.0,
    burger: 4.0,
    salad: 3.5,
  };

  return cogsMap[category.toLowerCase()] ?? (cuisine.toLowerCase().includes('fine') ? 8 : 4);
}

function applyCharmPricing(price: number): number {
  const integer = Math.floor(price);
  const decimal = price - integer;
  if (decimal < 0.5) {
    return integer + 0.49;
  }
  if (decimal < 0.95) {
    return integer + 0.95;
  }
  return integer + 0.99;
}
