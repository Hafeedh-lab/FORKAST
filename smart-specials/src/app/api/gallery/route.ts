import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const specials = await prisma.generatedSpecial.findMany({
    orderBy: { createdAt: 'desc' },
    take: 24,
  });

  return NextResponse.json({ specials });
}
