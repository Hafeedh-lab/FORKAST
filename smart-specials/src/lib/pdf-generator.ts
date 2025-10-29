import puppeteer from 'puppeteer';

interface FlyerSpecial {
  name: string;
  description: string;
  suggestedPrice: number;
  bestTime: string;
}

export async function generateFlyerPDF(
  special: FlyerSpecial,
  restaurant: string,
): Promise<Buffer> {
  const html = `<!DOCTYPE html>
<html>
  <head>
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      body {
        font-family: 'Arial', sans-serif;
        width: 8.5in;
        height: 11in;
        padding: 0.5in;
        background: white;
      }
      .container {
        width: 100%;
        height: 100%;
        border: 4px solid #38845C;
        border-radius: 20px;
        padding: 40px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        text-align: center;
      }
      .badge {
        background: #38845C;
        color: white;
        padding: 10px 30px;
        border-radius: 50px;
        font-size: 24px;
        font-weight: bold;
        margin-bottom: 30px;
      }
      h1 {
        font-size: 72px;
        color: #473625;
        margin-bottom: 20px;
        line-height: 1.2;
      }
      .description {
        font-size: 36px;
        color: #6B7280;
        margin-bottom: 40px;
      }
      .price {
        font-size: 96px;
        color: #38845C;
        font-weight: bold;
        margin-bottom: 20px;
      }
      .value {
        font-size: 24px;
        color: #9CA3AF;
        margin-bottom: 40px;
      }
      .time {
        font-size: 28px;
        color: #473625;
        margin-bottom: 60px;
        padding: 20px 40px;
        background: #F3F4F6;
        border-radius: 10px;
      }
      .footer {
        margin-top: auto;
        padding-top: 40px;
        border-top: 2px solid #E5E7EB;
        width: 100%;
      }
      .restaurant {
        font-size: 32px;
        font-weight: bold;
        color: #473625;
        margin-bottom: 10px;
      }
      .powered {
        font-size: 14px;
        color: #9CA3AF;
      }
    </style>
  </head>
  <body>
    <div class="container">
      <div class="badge">🌮 TONIGHT ONLY 🌮</div>
      <h1>${special.name}</h1>
      <p class="description">${special.description}</p>
      <div class="price">$${special.suggestedPrice.toFixed(2)}</div>
      <p class="value">(Regular $${(special.suggestedPrice * 1.3).toFixed(2)} value!)</p>
      <div class="time">Available: ${special.bestTime}</div>
      <div class="footer">
        <div class="restaurant">${restaurant}</div>
        <p class="powered">Powered by Forkast</p>
      </div>
    </div>
  </body>
</html>`;

  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: 'networkidle0' });
  const pdf = await page.pdf({ format: 'Letter', printBackground: true });
  await browser.close();
  return pdf;
}
