import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

const analyticsSchema = z.object({
  sessionId: z.string().min(1),
  submissionId: z.string().optional(),
  eventName: z.string().min(1),
  properties: z.record(z.any()).optional(),
});

export async function POST(request: NextRequest) {
  try {
    const payload = await request.json();
    const data = analyticsSchema.parse(payload);

    await prisma.analyticsEvent.create({
      data: {
        sessionId: data.sessionId,
        submissionId: data.submissionId,
        eventName: data.eventName,
        properties: data.properties,
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, errors: error.flatten() }, { status: 400 });
    }

    console.error('Analytics logging error', error);
    return NextResponse.json({ success: false, error: 'Analytics logging failed' }, { status: 500 });
  }
}
