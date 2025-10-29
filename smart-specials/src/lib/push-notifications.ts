import webpush from 'web-push';
import { prisma } from '@/lib/prisma';

if (process.env.VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY) {
  webpush.setVapidDetails(
    'mailto:team@forkastapp.ai',
    process.env.VAPID_PUBLIC_KEY,
    process.env.VAPID_PRIVATE_KEY,
  );
}

export async function subscribeUser(subscription: unknown, userId: string) {
  await prisma.user.update({
    where: { id: userId },
    data: {
      pushEnabled: true,
      pushSubscription: subscription as object,
    },
  });
}

export async function sendPushNotification(userId: string, payload: unknown) {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user?.pushEnabled || !user.pushSubscription) return;

  try {
    await webpush.sendNotification(user.pushSubscription as any, JSON.stringify(payload));
  } catch (error: any) {
    console.error('Push notification error:', error);
    if (error?.statusCode === 410) {
      await prisma.user.update({
        where: { id: userId },
        data: { pushEnabled: false },
      });
    }
  }
}

export async function sendWeeklyReminders() {
  const users = await prisma.user.findMany({
    where: {
      pushEnabled: true,
      weeklyEmail: true,
    },
  });

  for (const user of users) {
    await sendPushNotification(user.id, {
      title: '🎯 Time to plan your specials!',
      body: "It\'s Monday—generate this week\'s specials in 30 seconds.",
      icon: '/icons/icon-192x192.png',
      data: {
        url: '/generate',
      },
    });
  }
}
