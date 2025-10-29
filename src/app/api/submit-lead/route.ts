import { NextRequest, NextResponse } from 'next/server';
import { Client } from '@hubspot/api-client';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';
import type { CalculatorSubmission } from '@prisma/client';
import { TIMELINES, Timeline } from '@/types';
import { Timeline as PrismaTimeline } from '@prisma/client';

const leadSchema = z.object({
  submissionId: z.string().min(1),
  email: z.string().email(),
  firstName: z.string().min(1),
  lastName: z.string().optional(),
  companyName: z.string().optional(),
  phone: z.string().optional(),
  timeline: z.enum(TIMELINES).optional(),
});

const hubspotClient = process.env.HUBSPOT_API_KEY
  ? new Client({ accessToken: process.env.HUBSPOT_API_KEY })
  : null;

export async function POST(request: NextRequest) {
  try {
    const payload = await request.json();
    const input = leadSchema.parse(payload);

    const submission = await prisma.calculatorSubmission.findUnique({
      where: { id: input.submissionId },
    });

    if (!submission) {
      return NextResponse.json({ success: false, error: 'Submission not found' }, { status: 404 });
    }

    const qualificationScore = calculateQualificationScore(submission, input.timeline);

    const contactProperties = {
      email: input.email,
      firstname: input.firstName,
      lastname: input.lastName ?? '',
      company: input.companyName ?? '',
      phone: input.phone ?? '',
      calculator_completed_date: submission.completedAt?.toISOString() ?? new Date().toISOString(),
      estimated_annual_uplift: submission.estimatedUplift.toString(),
      current_annual_revenue: submission.annualRevenue.toString(),
      food_cost_pct: submission.foodCostPct.toString(),
      pos_system: submission.posSystem,
      location_count: submission.locationCount.toString(),
      qualification_score: qualificationScore.toString(),
      timeline_to_implement: input.timeline ?? '',
    } as const;

    let contactId: string | undefined;
    if (hubspotClient) {
      const contact = await hubspotClient.crm.contacts.basicApi.create({ properties: contactProperties });
      contactId = contact.id;
    }

    await prisma.calculatorSubmission.update({
      where: { id: input.submissionId },
      data: {
        email: input.email,
        firstName: input.firstName,
        lastName: input.lastName,
        companyName: input.companyName,
        phone: input.phone,
        timeline: (input.timeline as PrismaTimeline | undefined),
        emailCaptured: true,
        emailCapturedAt: new Date(),
        qualificationScore,
        hubspotContactId: contactId,
      },
    });

    return NextResponse.json({ success: true, qualificationScore, contactId });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, errors: error.flatten() }, { status: 400 });
    }

    console.error('Lead submission error', error);
    return NextResponse.json({ success: false, error: 'Lead submission failed' }, { status: 500 });
  }
}

function calculateQualificationScore(submission: CalculatorSubmission, timeline?: Timeline | null) {
  let score = 0;

  const revenue = submission.annualRevenue;
  if (revenue > 1_000_000) score += 30;
  else if (revenue > 500_000) score += 21;
  else if (revenue > 200_000) score += 12;
  else score += 6;

  if (timeline === 'ACTIVELY_EVALUATING') score += 30;
  else if (timeline === 'PLANNING_AHEAD') score += 21;
  else if (timeline === 'JUST_EXPLORING') score += 15;
  else score += 18;

  const locations = submission.locationCount;
  if (locations >= 2 && locations <= 10) score += 25;
  else if (locations === 1) score += 15;
  else score += 10;

  score += 15;

  return Math.min(score, 100);
}
