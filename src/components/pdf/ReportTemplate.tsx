import { CalculatorSubmission } from '@prisma/client';

interface ReportTemplateProps {
  submission: CalculatorSubmission;
  userData?: {
    email?: string;
    firstName?: string;
    lastName?: string;
    companyName?: string;
  };
}

export function ReportTemplate({ submission, userData }: ReportTemplateProps) {
  return (
    <div style={{ fontFamily: 'DM Sans, sans-serif', color: '#473625', padding: '24px' }}>
      <header style={{ marginBottom: '24px' }}>
        <h1 style={{ marginBottom: '4px', fontSize: '28px' }}>Profit Pulse Analysis</h1>
        <p style={{ margin: 0, fontSize: '16px', color: '#6B7280' }}>
          Prepared for {userData?.firstName ? `${userData.firstName} ${userData?.lastName ?? ''}`.trim() : 'you'} on
          {` ${new Date().toLocaleDateString()}`}
        </p>
      </header>

      <section style={{ marginBottom: '16px', padding: '16px', borderRadius: '12px', background: '#FAFAFA' }}>
        <h2 style={{ margin: '0 0 8px', fontSize: '22px' }}>Estimated Annual Profit Uplift</h2>
        <p style={{ margin: 0, fontSize: '40px', fontWeight: 700, color: '#38845C' }}>
          ${submission.estimatedUplift.toLocaleString()}
        </p>
        <p style={{ marginTop: '8px', color: '#6B7280' }}>
          Range: ${submission.confidenceLow.toLocaleString()} – ${submission.confidenceHigh.toLocaleString()} · Payback:{' '}
          {submission.paybackMonths} months
        </p>
      </section>

      <section style={{ marginBottom: '16px' }}>
        <h3 style={{ fontSize: '18px', marginBottom: '8px' }}>Current Snapshot</h3>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '8px' }}>
          <li>Annual revenue: ${submission.annualRevenue.toLocaleString()}</li>
          <li>Segment: {submission.segment}</li>
          <li>Confidence: {submission.confidence}</li>
        </ul>
      </section>

      <section style={{ marginBottom: '16px' }}>
        <h3 style={{ fontSize: '18px', marginBottom: '8px' }}>Uplift Breakdown</h3>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          <li>Price optimization: ${submission.pricingLever.toLocaleString()}</li>
          <li>Smarter promotions: ${submission.promoLever.toLocaleString()}</li>
          <li>Mix management: ${submission.mixLever.toLocaleString()}</li>
        </ul>
      </section>

      <section>
        <h3 style={{ fontSize: '18px', marginBottom: '8px' }}>Methodology</h3>
        <p style={{ margin: 0, color: '#6B7280', lineHeight: 1.6 }}>{submission.methodology}</p>
      </section>
    </div>
  );
}
