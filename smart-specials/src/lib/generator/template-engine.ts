import type { SpecialTemplate } from '@prisma/client';
import { prisma } from '@/lib/prisma';
import type { GenerationInput, GeneratedSpecial } from '@/types/special';

export async function generateSpecials(
  input: GenerationInput,
): Promise<GeneratedSpecial[]> {
  const templates = await prisma.specialTemplate.findMany({
    where: {
      cuisine: input.cuisine,
      goalAlignment: { has: input.goal },
      active: true,
    },
    orderBy: {
      usageCount: 'desc',
    },
    take: 12,
  });

  if (templates.length === 0) {
    return getGenericSpecials(input);
  }

  const scored = templates.map((template) => ({
    template,
    score: scoreTemplate(template, input),
  }));

  scored.sort((a, b) => b.score - a.score);

  const topTemplates = scored.slice(0, 3);
  const specials = topTemplates.map(({ template }) =>
    customizeTemplate(template, input),
  );

  await Promise.all(
    topTemplates.map(({ template }) =>
      prisma.specialTemplate.update({
        where: { id: template.id },
        data: {
          usageCount: { increment: 1 },
          lastUsed: new Date(),
        },
      }),
    ),
  );

  return specials;
}

function scoreTemplate(template: SpecialTemplate, input: GenerationInput): number {
  let score = 0;

  if (template.goalAlignment.includes(input.goal)) {
    score += 40;
  }

  const timeMap: Record<GenerationInput['timeSlot'], string> = {
    today_lunch: 'lunch',
    today_dinner: 'dinner',
    tomorrow: 'dinner',
    weekend: 'weekend',
    next_week: 'weekday',
  };
  const targetTime = timeMap[input.timeSlot];
  if (template.bestTime.includes(targetTime)) {
    score += 20;
  }

  score += Math.min((template.usageCount / 100) * 20, 20);

  if (template.successRate) {
    score += template.successRate * 20;
  }

  if (input.ingredients && input.ingredients.length > 0) {
    const componentNames = (template.components as Array<{ item: string }>).map((component) =>
      component.item.toLowerCase(),
    );
    const matches = input.ingredients.filter((ingredient) =>
      componentNames.some((name) => name.includes(ingredient.toLowerCase())),
    );
    score += matches.length * 5;
  }

  if (template.name.toLowerCase().includes(input.style)) {
    score += 10;
  }

  return score;
}

function customizeTemplate(
  template: SpecialTemplate,
  input: GenerationInput,
): GeneratedSpecial {
  const components = template.components as Array<{
    item: string;
    qty: number;
    cogs: number;
  }>;

  const totalCogs = components.reduce((sum, component) => sum + component.cogs, 0);

  const marginMap: Record<NonNullable<GenerationInput['targetMargin']>, number> = {
    premium: 0.65,
    standard: 0.55,
    volume: 0.45,
  };
  const targetMargin = marginMap[input.targetMargin ?? 'standard'];

  const calculatedPrice = applyCharmPricing(totalCogs / (1 - targetMargin));
  const suggestedPrice = Math.round(Math.min(calculatedPrice, template.suggestedPrice * 1.1) * 100) / 100;

  const margin = suggestedPrice - totalCogs;
  const marginPct = (margin / suggestedPrice) * 100;

  const rationale = generateRationale(template, input, {
    price: suggestedPrice,
    marginPct,
  });

  return {
    templateId: template.id,
    name: template.name,
    description: template.description,
    components,
    suggestedPrice,
    margin: Math.round(margin * 100) / 100,
    marginPct: Math.round(marginPct * 10) / 10,
    profitPerOrder: Math.round(margin * 100) / 100,
    bestTime: template.bestTime[0] ?? 'dinner',
    rationale,
    upsellItems: template.upsellItems ?? ['chips & queso', 'dessert upgrade'],
    confidence: template.successRate ?? 0.8,
  };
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

function generateRationale(
  template: SpecialTemplate,
  input: GenerationInput,
  analysis: { price: number; marginPct: number },
): string[] {
  const reasons: string[] = [];

  if (analysis.marginPct > 55) {
    reasons.push('High-profit margin items');
  }

  if (template.rationaleCode === 'psychological_pricing') {
    reasons.push(`Psychological price point ($${analysis.price.toFixed(2)})`);
  }

  reasons.push(`Optimized for ${input.timeSlot.replace('_', ' ')} traffic`);

  if (template.usageCount > 50 && template.successRate) {
    const successPct = Math.round(template.successRate * 100);
    const lift =
      typeof template.avgLift === 'number'
        ? `${Math.round(template.avgLift * 100)}%`
        : template.avgLift ?? '20%';
    reasons.push(`${successPct}% of restaurants see ${lift} lift`);
  }

  if (input.goal === 'drive_traffic') {
    reasons.push('Proven traffic driver for slow periods');
  }
  if (input.goal === 'boost_margin') {
    reasons.push('Maximizes profit per order');
  }

  return reasons;
}

function getGenericSpecials(input: GenerationInput): GeneratedSpecial[] {
  return [
    {
      templateId: 'generic_combo',
      name: 'Combo Special',
      description: 'Main + Side + Drink',
      components: [
        { item: 'Main dish', qty: 1, cogs: 4.0 },
        { item: 'Side', qty: 1, cogs: 1.5 },
        { item: 'Drink', qty: 1, cogs: 0.5 },
      ],
      suggestedPrice: 12.99,
      margin: 6.99,
      marginPct: 53.8,
      profitPerOrder: 6.99,
      bestTime: input.timeSlot.includes('lunch') ? 'lunch' : 'dinner',
      rationale: ['Bundle pricing', 'Value perception', 'Drive volume'],
      upsellItems: ['Dessert', 'Premium sides'],
      confidence: 0.7,
    },
  ];
}
