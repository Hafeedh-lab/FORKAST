import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  const { email, firstName, restaurantName, weeklyEmail = true } = await request.json();

  if (!email) {
    return NextResponse.json({ error: 'Email is required' }, { status: 400 });
  }

  const user = await prisma.user.upsert({
    where: { email },
    update: {
      firstName: firstName ?? undefined,
      restaurantName: restaurantName ?? undefined,
      weeklyEmail,
      returningUser: true,
      lastActive: new Date(),
    },
    create: {
      email,
      firstName: firstName ?? 'Friend',
      restaurantName: restaurantName ?? null,
      weeklyEmail,
    },
  });

  return NextResponse.json({ success: true, userId: user.id });
}
