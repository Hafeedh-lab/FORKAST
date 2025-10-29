import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  const { userId, specialId } = await request.json();

  if (!userId || !specialId) {
    return NextResponse.json({ error: 'Missing userId or specialId' }, { status: 400 });
  }

  await prisma.savedSpecial.upsert({
    where: {
      userId_specialId: { userId, specialId },
    },
    update: {},
    create: {
      userId,
      specialId,
    },
  });

  await prisma.generatedSpecial.update({
    where: { id: specialId },
    data: { saved: true },
  });

  return NextResponse.json({ success: true });
}
