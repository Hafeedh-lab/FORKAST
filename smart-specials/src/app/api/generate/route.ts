import { NextResponse } from 'next/server';
import { generateSpecials } from '@/lib/generator/template-engine';
import type { GenerationInput } from '@/types/special';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  const body = (await request.json()) as Partial<GenerationInput> & { sessionId?: string; userId?: string };

  if (!body.cuisine || !body.goal || !body.timeSlot || !body.style) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }

  const sessionId = body.sessionId ?? crypto.randomUUID();
  const specials = await generateSpecials(body as GenerationInput);

  await Promise.all(
    specials.map((special) =>
      prisma.generatedSpecial.create({
        data: {
          sessionId,
          userId: body.userId,
          cuisine: body.cuisine!,
          goal: body.goal!,
          timeSlot: body.timeSlot!,
          ingredients: body.ingredients ?? [],
          targetMargin: body.targetMargin,
          style: body.style!,
          templateId: special.templateId,
          specialName: special.name,
          specialDesc: special.description,
          suggestedPrice: special.suggestedPrice,
          margin: special.margin,
          components: special.components,
          rationale: special.rationale.join('\n'),
        },
      }),
    ),
  );

  return NextResponse.json({ specials, sessionId });
}
