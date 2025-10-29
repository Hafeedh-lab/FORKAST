import 'dotenv/config';
import fetch from 'node-fetch';
import { parseQueue, queueMenuAnalysis } from '@/lib/queue';
import { prisma } from '@/lib/prisma';
import { parseCSV } from '@/lib/parsers/csv-parser';
import { extractTextFromImage } from '@/lib/parsers/image-ocr';

async function parsePDF(_buffer: Buffer) {
  throw new Error('PDF parsing not yet implemented');
}

async function parseMenuText(_text: string) {
  throw new Error('Text parsing not yet implemented');
}

parseQueue.process(async (job) => {
  const { submissionId } = job.data as { submissionId: string };

  await prisma.menuSubmission.update({ where: { id: submissionId }, data: { parseStatus: 'IN_PROGRESS' } });

  const submission = await prisma.menuSubmission.findUnique({ where: { id: submissionId } });
  if (!submission) {
    throw new Error('Submission not found');
  }

  const response = await fetch(submission.fileUrl);
  const buffer = Buffer.from(await response.arrayBuffer());

  let parseResult;
  if (submission.fileType === 'csv') {
    parseResult = await parseCSV(buffer.toString('utf-8'));
  } else if (submission.fileType === 'image') {
    const text = await extractTextFromImage(buffer);
    parseResult = await parseMenuText(text);
  } else if (submission.fileType === 'pdf') {
    parseResult = await parsePDF(buffer);
  } else {
    throw new Error(`Unsupported file type: ${submission.fileType}`);
  }

  const menuItems = await Promise.all(
    parseResult.items.map((item) =>
      prisma.menuItem.create({
        data: {
          submissionId,
          name: item.name,
          price: item.price ?? null,
          category: item.category ?? null,
          description: item.description ?? null,
          estimatedCogs: item.cogs ?? null,
        },
      }),
    ),
  );

  await prisma.menuSubmission.update({
    where: { id: submissionId },
    data: {
      parseStatus: 'COMPLETED',
      parseConfidence: parseResult.confidence,
      parsedData: parseResult as any,
      parseErrors: { errors: parseResult.errors, warnings: parseResult.warnings },
      itemCount: menuItems.length,
    },
  });

  if (parseResult.confidence > 0.7) {
    await queueMenuAnalysis(submissionId);
  } else {
    await prisma.menuSubmission.update({
      where: { id: submissionId },
      data: {
        reviewStatus: 'ESCALATED',
        flaggedIssues: ['Low parse confidence - needs manual review'],
      },
    });
  }
});

console.log('Parse worker ready');
