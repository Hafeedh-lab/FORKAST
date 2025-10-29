import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { ReportTemplate } from '@/components/pdf/ReportTemplate';
import { renderToStaticMarkup } from 'react-dom/server';
import puppeteer from 'puppeteer';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';

const s3Client = new S3Client({
  region: process.env.AWS_REGION,
  credentials:
    process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_ACCESS_KEY
      ? {
          accessKeyId: process.env.AWS_ACCESS_KEY_ID,
          secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
        }
      : undefined,
});

export async function POST(request: NextRequest) {
  try {
    const { submissionId, userData } = await request.json();

    if (!submissionId) {
      return NextResponse.json({ success: false, error: 'Submission ID is required' }, { status: 400 });
    }

    const submission = await prisma.calculatorSubmission.findUnique({
      where: { id: submissionId },
    });

    if (!submission) {
      return NextResponse.json({ success: false, error: 'Submission not found' }, { status: 404 });
    }

    const markup = renderToStaticMarkup(<ReportTemplate submission={submission} userData={userData} />);

    const html = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charSet="utf-8" />
    <style>
      body { margin: 0; font-family: 'DM Sans', sans-serif; }
    </style>
  </head>
  <body>
    ${markup}
  </body>
</html>`;

    const browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: 'networkidle0' });
    const pdfBuffer = await page.pdf({
      format: 'letter',
      printBackground: true,
      margin: { top: '0.5in', bottom: '0.5in', left: '0.5in', right: '0.5in' },
    });
    await browser.close();

    if (!process.env.AWS_S3_BUCKET) {
      return NextResponse.json(
        { success: true, pdfBase64: pdfBuffer.toString('base64'), warning: 'S3 bucket not configured' },
        { status: 200 }
      );
    }

    const key = `profit-pulse/${submissionId}-${Date.now()}.pdf`;
    await s3Client.send(
      new PutObjectCommand({
        Bucket: process.env.AWS_S3_BUCKET,
        Key: key,
        Body: pdfBuffer,
        ContentType: 'application/pdf',
      })
    );

    const pdfUrl = `https://${process.env.AWS_S3_BUCKET}.s3.${process.env.AWS_REGION}.amazonaws.com/${key}`;

    await prisma.calculatorSubmission.update({
      where: { id: submissionId },
      data: { pdfGenerated: true, pdfUrl },
    });

    return NextResponse.json({ success: true, pdfUrl });
  } catch (error) {
    console.error('PDF generation error', error);
    return NextResponse.json({ success: false, error: 'PDF generation failed' }, { status: 500 });
  }
}
