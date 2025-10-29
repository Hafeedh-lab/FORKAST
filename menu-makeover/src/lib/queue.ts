import Queue from 'bull';

const redisUrl = process.env.REDIS_URL;
const redisConfig = redisUrl
  ? { url: redisUrl }
  : {
      host: process.env.REDIS_HOST ?? 'localhost',
      port: parseInt(process.env.REDIS_PORT ?? '6379', 10),
    };

export const parseQueue = new Queue('menu-parsing', redisConfig as any);
export const analysisQueue = new Queue('menu-analysis', redisConfig as any);
export const pdfQueue = new Queue('pdf-generation', redisConfig as any);

export async function queueMenuParsing(submissionId: string) {
  await parseQueue.add({ submissionId }, { attempts: 3, backoff: { type: 'exponential', delay: 2000 } });
}

export async function queueMenuAnalysis(submissionId: string) {
  await analysisQueue.add({ submissionId });
}

export async function queuePdfGeneration(submissionId: string) {
  await pdfQueue.add({ submissionId });
}
