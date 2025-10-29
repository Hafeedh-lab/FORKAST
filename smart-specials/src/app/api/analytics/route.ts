import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  const { event, properties, sessionId, userId } = await request.json();

  if (!event || !sessionId) {
    return NextResponse.json({ error: 'Missing event or sessionId' }, { status: 400 });
  }

  await prisma.analyticsEvent.create({
    data: {
      eventName: event,
      properties: properties ?? {},
      sessionId,
      userId,
    },
  });

  return NextResponse.json({ success: true });
}
