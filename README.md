# Profit Pulse Calculator

A production-ready, mobile-first ROI calculator for ForkastApp.ai built with Next.js 14, TypeScript, Tailwind CSS, Prisma, and serverless APIs. The experience guides restaurant operators through a six-question flow, instantly models profit uplift from AI-driven pricing, and routes qualified leads to HubSpot and Calendly.

## Getting started

```bash
pnpm install
pnpm prisma generate
pnpm dev
```

Create a `.env.local` file (see `.env.example`) with database credentials, integration keys, and analytics configuration before running the server.

## Available scripts

- `pnpm dev` – run Next.js in development mode.
- `pnpm build` – create an optimized production build.
- `pnpm start` – run the production build.
- `pnpm lint` – lint the codebase with Next.js ESLint configuration.
- `pnpm test` / `pnpm test:unit` – execute Jest unit tests.
- `pnpm tsc` – type-check the project without emitting files.

## Project structure

```
src/
├── app/                # App Router routes and layouts
├── components/         # Reusable UI, calculator, and PDF components
├── lib/                # Core logic, Prisma client, analytics helpers
├── styles/             # Global Tailwind styles
└── types/              # Shared TypeScript definitions
```

## Key features

- Multi-step calculator form with progress tracking and accessibility-first controls.
- Calculation engine grounded in conservative revenue uplift heuristics with confidence bands.
- Serverless API routes for calculations, PDF generation (Puppeteer + S3), HubSpot lead capture, and analytics logging.
- Downloadable PDF report rendered from a React template.
- Comprehensive Prisma schema for storing submissions, leads, and analytics events.
- Jest unit coverage for the calculation engine.

## Testing checklist

```bash
pnpm lint
pnpm test
pnpm tsc
pnpm build
```

Run these commands before deploying to ensure linting, unit tests, type-checking, and builds succeed.
