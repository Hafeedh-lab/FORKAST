import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { calculateUplift } from '@/lib/calculation-engine';
import { PROMO_LEVELS } from '@/types';
import { PromoLevel as PrismaPromoLevel } from '@prisma/client';

const calculationSchema = z.object({
  avgTicket: z.number().min(3).max(200),
  weeklyOrders: z.number().int().min(50).max(50000),
  foodCostPct: z.number().min(15).max(60),
  promoUsage: z.enum(PROMO_LEVELS),
  posSystem: z.string().min(1),
  locationCount: z.number().int().min(1).max(100),
  source: z.string().optional(),
  sessionId: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const payload = await request.json();
    const input = calculationSchema.parse(payload);

    const results = calculateUplift(input);

    const submission = await prisma.calculatorSubmission.create({
      data: {
        ...input,
        annualRevenue: results.annualRevenue,
        estimatedUplift: results.estimatedUplift,
        confidenceLow: results.confidenceLow,
        confidenceHigh: results.confidenceHigh,
        paybackMonths: results.paybackMonths,
        pricingLever: results.breakdown.pricing,
        promoLever: results.breakdown.promos,
        mixLever: results.breakdown.mix,
        segment: results.segment,
        confidence: results.confidence,
        methodology: results.methodology,
        completed: true,
        completedAt: new Date(),
        ipAddress: request.headers.get('x-forwarded-for') ?? 'unknown',
        userAgent: request.headers.get('user-agent') ?? 'unknown',
        source: input.source,
        promoUsage: input.promoUsage as PrismaPromoLevel,
      },
    });

    return NextResponse.json({
      success: true,
      submissionId: submission.id,
      results,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, errors: error.flatten() }, { status: 400 });
    }

    console.error('Calculation error', error);
    return NextResponse.json({ success: false, error: 'Calculation failed' }, { status: 500 });
  }
}
