import 'dotenv/config';
import { analysisQueue } from '@/lib/queue';
import { prisma } from '@/lib/prisma';
import { generateRecommendations } from '@/lib/analysis/pricing-engine';

analysisQueue.process(async (job) => {
  const { submissionId } = job.data as { submissionId: string };

  await prisma.menuSubmission.update({ where: { id: submissionId }, data: { analysisStatus: 'IN_PROGRESS' } });

  const submission = await prisma.menuSubmission.findUnique({ where: { id: submissionId } });
  if (!submission) {
    throw new Error('Submission not found');
  }

  const items = await prisma.menuItem.findMany({ where: { submissionId } });
  const recommendations = await generateRecommendations(items, {
    cuisineType: submission.cuisineType,
    businessGoal: submission.businessGoal,
    avgCheck: submission.avgCheck ?? undefined,
    locationCount: submission.locationCount,
  });

  await Promise.all(
    recommendations.map((rec) =>
      prisma.recommendation.create({
        data: {
          submissionId,
          itemId: rec.itemId,
          rank: rec.rank,
          currentPrice: rec.currentPrice,
          recommendedPrice: rec.recommendedPrice,
          changePct: rec.changePct,
          annualImpact: rec.annualImpact,
          rationale: rec.rationale,
          confidence: rec.confidence,
          category: rec.category,
        },
      }),
    ),
  );

  const projectedUplift = recommendations.slice(0, 5).reduce((total, rec) => total + rec.annualImpact, 0);

  await prisma.menuSubmission.update({
    where: { id: submissionId },
    data: {
      analysisStatus: 'COMPLETED',
      recommendations: recommendations as any,
      projectedUplift,
      reviewStatus: 'PENDING',
    },
  });
});

console.log('Analysis worker ready');
