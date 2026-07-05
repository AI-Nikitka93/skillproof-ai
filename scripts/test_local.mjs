import { chromium } from 'playwright';
import path from 'path';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  
  await page.setViewportSize({ width: 1280, height: 800 });
  
  console.log('Navigating to http://localhost:3000...');
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  
  console.log('Entering goal...');
  await page.fill('textarea[aria-label="Learner goal"]', 'Build a deployable AI agent project in two weeks');
  
  console.log('Clicking generate...');
  await page.click('button:has-text("Generate mission")');
  
  console.log('Waiting for generation...');
  // Wait for the button text to change back to Generate mission (not Generating)
  // or wait for network idle if it makes an API call
  await page.waitForTimeout(3000); // Simple wait for demo purposes
  
  const savePath = path.resolve('C:\\Users\\admin\\.gemini\\antigravity\\brain\\a17fda8d-7228-468a-9643-62bd1964e913', 'screenshot_generated.png');
  await page.screenshot({ path: savePath, fullPage: true });
  
  console.log(`Screenshot saved to ${savePath}`);
  await browser.close();
})();
