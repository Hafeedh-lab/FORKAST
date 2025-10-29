import Tesseract from 'tesseract.js';
import { TextractClient, AnalyzeDocumentCommand } from '@aws-sdk/client-textract';

export async function extractTextFromImage(imageBuffer: Buffer): Promise<string> {
  const useTextract = process.env.AWS_TEXTRACT_ENABLED === 'true';
  if (useTextract) {
    return extractWithTextract(imageBuffer);
  }
  return extractWithTesseract(imageBuffer);
}

async function extractWithTextract(imageBuffer: Buffer): Promise<string> {
  if (!process.env.AWS_REGION || !process.env.AWS_ACCESS_KEY_ID || !process.env.AWS_SECRET_ACCESS_KEY) {
    throw new Error('AWS credentials missing for Textract');
  }

  const client = new TextractClient({
    region: process.env.AWS_REGION,
    credentials: {
      accessKeyId: process.env.AWS_ACCESS_KEY_ID,
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    },
  });

  const response = await client.send(
    new AnalyzeDocumentCommand({
      Document: { Bytes: imageBuffer },
      FeatureTypes: ['TABLES', 'FORMS'],
    }),
  );

  return (
    response.Blocks?.filter((block) => block.BlockType === 'LINE')
      .map((block) => block.Text)
      .join('\n') ?? ''
  );
}

async function extractWithTesseract(imageBuffer: Buffer): Promise<string> {
  const { data } = await Tesseract.recognize(imageBuffer, 'eng');
  return data.text;
}
