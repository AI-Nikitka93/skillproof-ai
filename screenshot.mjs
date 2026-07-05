import { chromium } from 'playwright';


(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  // Set viewport to a standard desktop size
  await page.setViewportSize({ width: 1280, height: 800 });
  
  console.log('Navigating to site...');
  await page.goto('https://skillproof-ai-zeta.vercel.app', { waitUntil: 'networkidle' });
  
  const savePath = 'C:\\Users\\admin\\.gemini\\antigravity\\brain\\d79cae3a-7c5a-4dce-99d1-aa4f1d2bf504\\screenshot.png';
  await page.screenshot({ path: savePath, fullPage: true });
  
  console.log(`Screenshot saved to ${savePath}`);
  await browser.close();
})();
