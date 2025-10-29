import 'dotenv/config';
import { pdfQueue } from '@/lib/queue';
import { prisma } from '@/lib/prisma';

pdfQueue.process(async (job) => {
  const { submissionId } = job.data as { submissionId: string };

  await prisma.menuSubmission.update({ where: { id: submissionId }, data: { reportStatus: 'GENERATING' } });

  // Placeholder implementation - integrate Puppeteer in future iteration
  const reportUrl = `https://example.com/reports/${submissionId}.pdf`;

  await prisma.menuSubmission.update({
    where: { id: submissionId },
    data: {
      reportStatus: 'READY',
      reportUrl,
    },
  });
});

console.log('PDF worker ready');
