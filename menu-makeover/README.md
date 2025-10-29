# Menu Makeover Platform

This repository scaffolds the Menu Makeover intake and operations pipeline for Forkast, combining a high-touch customer intake flow with background processing and analyst workflows.

## Structure

- **Next.js App Router** under `src/app` for both customer-facing intake and internal admin routes.
- **API routes** implement file uploads, queue orchestration, and will host additional processing endpoints.
- **Prisma ORM** models (`prisma/schema.prisma`) capture submissions, menu items, recommendations, and analytics events.
- **Workers** (Bull queues) orchestrate parsing, analysis, and PDF generation.
- **Libraries** in `src/lib` provide integrations for S3 storage, OCR, parsing utilities, and pricing analysis.

## Getting Started

```bash
pnpm install
pnpm prisma generate
pnpm dev
```

Environment variables can be copied from `.env.example` into `.env.local`.

Queue workers can be launched individually once Redis is configured:

```bash
pnpm ts-node src/workers/parse-worker.ts
pnpm ts-node src/workers/analysis-worker.ts
pnpm ts-node src/workers/pdf-worker.ts
```

## Next Steps

- Implement PDF parsing and menu text normalization.
- Build admin dashboard pages for analyst review and analytics.
- Integrate SendGrid webhooks and HubSpot sync.
- Expand unit tests in `tests/` to validate parsers and workflows.
