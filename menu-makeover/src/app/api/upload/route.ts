import { NextRequest, NextResponse } from 'next/server';
import { uploadToS3 } from '@/lib/s3';
import { prisma } from '@/lib/prisma';
import { queueMenuParsing } from '@/lib/queue';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file');
    const metadataRaw = formData.get('metadata');

    if (!(file instanceof File) || !metadataRaw) {
      return NextResponse.json({ success: false, error: 'Invalid payload' }, { status: 400 });
    }

    const metadata = JSON.parse(metadataRaw.toString());

    const maxSize = parseInt(process.env.NEXT_PUBLIC_MAX_FILE_SIZE ?? '5242880', 10);
    if (file.size > maxSize) {
      return NextResponse.json({ success: false, error: 'File too large. Max 5MB.' }, { status: 400 });
    }

    const allowedTypes = [
      'text/csv',
      'application/pdf',
      'image/jpeg',
      'image/png',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    ];

    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json({ success: false, error: 'Invalid file type' }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const fileUrl = await uploadToS3(buffer, file.name, file.type || 'application/octet-stream');

    const priorityTier = metadata.priorityTier ?? 'STANDARD';
    const hoursToAdd = priorityTier === 'PRIORITY' ? 48 : 72;
    const slaDeadline = new Date(Date.now() + hoursToAdd * 3600 * 1000);

    const submission = await prisma.menuSubmission.create({
      data: {
        originalFileName: file.name,
        fileType: determineFileType(file.type),
        fileSize: file.size,
        fileUrl,
        locationCount: metadata.locationCount ?? 1,
        lookingToOptimize: metadata.lookingToOptimize ?? 'exploring',
        cuisineType: metadata.cuisineType ?? 'Unknown',
        avgCheck: metadata.avgCheck ?? null,
        serviceStyle: metadata.serviceStyle ?? [],
        businessGoal: metadata.businessGoal ?? 'margin',
        challenges: metadata.challenges ?? [],
        knowsFoodCosts: metadata.knowsFoodCosts ?? false,
        avgFoodCostPct: metadata.avgFoodCostPct ?? null,
        posSystem: metadata.posSystem ?? null,
        email: metadata.email,
        firstName: metadata.firstName,
        lastName: metadata.lastName ?? null,
        restaurantName: metadata.restaurantName,
        phone: metadata.phone ?? null,
        priorityTier,
        slaDeadline,
        deliveryWindow: formatDeliveryWindow(slaDeadline),
        ipAddress: request.headers.get('x-forwarded-for') ?? 'unknown',
        source: metadata.source ?? null,
        categoriesFound: [],
        flaggedIssues: [],
      },
    });

    await queueMenuParsing(submission.id);

    return NextResponse.json({ success: true, submissionId: submission.id, slaDeadline: submission.slaDeadline.toISOString() });
  } catch (error) {
    console.error('Upload error', error);
    return NextResponse.json({ success: false, error: 'Upload failed' }, { status: 500 });
  }
}

function determineFileType(mimeType: string) {
  if (mimeType.includes('csv') || mimeType.includes('excel') || mimeType.includes('spreadsheet')) {
    return 'csv';
  }
  if (mimeType.includes('pdf')) {
    return 'pdf';
  }
  if (mimeType.includes('image')) {
    return 'image';
  }
  return 'unknown';
}

function formatDeliveryWindow(deadline: Date) {
  return deadline.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });
}
