import { existsSync } from "node:fs";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright-core";

const root = process.cwd();
const outDir = path.join(root, "docs", "screenshots");
const url = process.env.SKILLPROOF_URL || "http://127.0.0.1:3001";

const chromeCandidates = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe"
];

const executablePath = chromeCandidates.find((candidate) => existsSync(candidate));

if (!executablePath) {
  throw new Error("No local Chrome or Edge executable found for screenshot capture.");
}

await mkdir(outDir, { recursive: true });

const browser = await chromium.launch({
  executablePath,
  headless: true
});

const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
await page.goto(url, { waitUntil: "networkidle", timeout: 30000 });
await suppressDevChrome(page);

async function suppressDevChrome(targetPage) {
  await targetPage
    .addStyleTag({
      content: `
        nextjs-portal,
        [data-nextjs-toast],
        [data-nextjs-dev-tools],
        [data-nextjs-dev-tools-button],
        [data-nextjs-build-indicator],
        [aria-label="Next.js Dev Tools"],
        [aria-label="Open Next.js Dev Tools"],
        button[aria-label*="Next.js"] {
          display: none !important;
          visibility: hidden !important;
          opacity: 0 !important;
          pointer-events: none !important;
        }
      `
    })
    .catch(() => {});
  await targetPage
    .evaluate(() => {
      const selectors = [
        "nextjs-portal",
        "[data-nextjs-toast]",
        "[data-nextjs-dev-tools]",
        "[data-nextjs-dev-tools-button]",
        "[data-nextjs-build-indicator]",
        '[aria-label="Next.js Dev Tools"]',
        '[aria-label="Open Next.js Dev Tools"]',
        'button[aria-label*="Next.js"]'
      ];
      const roots = [document];
      document.querySelectorAll("*").forEach((element) => {
        if (element.shadowRoot) {
          roots.push(element.shadowRoot);
        }
      });
      roots.forEach((rootNode) => {
        selectors.forEach((selector) => {
          rootNode.querySelectorAll?.(selector).forEach((node) => node.remove());
        });
      });
    })
    .catch(() => {});
}

const desktopShots = [
  ["Mission", "01-mission.png", "top"],
  ["Proof", "02-proof-lab.png", "panel"],
  ["Strategy", "03-strategy.png", "panel"],
  ["Export", "04-export.png", "panel"]
];

for (const [buttonName, fileName, frame] of desktopShots) {
  await page.getByRole("button", { name: buttonName, exact: true }).click();
  await suppressDevChrome(page);
  await page.waitForTimeout(300);
  if (buttonName === "Proof") {
    await page
      .locator('textarea[aria-label="Reflection Proof proof note"]')
      .fill("I chose the proof-first architecture, implemented the rubric adapter, and can explain the limitations and fallback model path.");
    await page.getByRole("button", { name: "Run validation" }).click();
    await page.waitForTimeout(700);
  }
  if (frame === "panel") {
    await page.locator(".panel-tabs").scrollIntoViewIfNeeded();
    if (buttonName === "Export") {
      await page.getByText("Judge Packet").scrollIntoViewIfNeeded();
    }
  } else {
    await page.evaluate(() => window.scrollTo(0, 0));
  }
  await page.waitForTimeout(100);
  await suppressDevChrome(page);
  await page.screenshot({ path: path.join(outDir, fileName), fullPage: false });
}

await page.setViewportSize({ width: 390, height: 844 });
await page.waitForTimeout(300);
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(100);
await suppressDevChrome(page);
await page.screenshot({ path: path.join(outDir, "05-mobile-home.png"), fullPage: false });

await page.setViewportSize({ width: 1280, height: 900 });
await page.goto(`${url.replace(/\/$/, "")}/submission`, { waitUntil: "networkidle", timeout: 30000 });
await suppressDevChrome(page);
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(100);
await page.screenshot({ path: path.join(outDir, "06-submission-console.png"), fullPage: false });
await page.getByText("Strict Jury Stress Test").scrollIntoViewIfNeeded();
await page.waitForTimeout(100);
await page.screenshot({ path: path.join(outDir, "07-strict-jury.png"), fullPage: false });
await page.getByText("Artifact Evidence Audit").scrollIntoViewIfNeeded();
await page.waitForTimeout(100);
await page.screenshot({ path: path.join(outDir, "08-artifact-audit.png"), fullPage: false });

await browser.close();

console.log(`Saved ${desktopShots.length + 4} screenshots to ${outDir}`);
