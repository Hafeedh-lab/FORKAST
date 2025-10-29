import { NextResponse } from 'next/server';
import { subscribeUser } from '@/lib/push-notifications';

export async function POST(request: Request) {
  const { subscription, userId } = await request.json();

  if (!subscription || !userId) {
    return NextResponse.json({ error: 'Missing subscription or userId' }, { status: 400 });
  }

  await subscribeUser(subscription, userId);
  return NextResponse.json({ success: true });
}
