import { existsSync } from "node:fs";
import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright-core";

const root = process.cwd();
const outDir = path.join(root, "docs", "pitch-deck");
const url = `${process.env.SKILLPROOF_URL || "http://127.0.0.1:3001"}/deck`;

const chromeCandidates = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe"
];

const executablePath = chromeCandidates.find((candidate) => existsSync(candidate));

if (!executablePath) {
  throw new Error("No local Chrome or Edge executable found for pitch deck export.");
}

await mkdir(outDir, { recursive: true });

const browser = await chromium.launch({ executablePath, headless: true });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
await page.goto(url, { waitUntil: "networkidle", timeout: 30000 });

const pdfPath = path.join(outDir, "skillproof-ai-pitch-deck.pdf");
await page.pdf({
  path: pdfPath,
  width: "1280px",
  height: "720px",
  printBackground: true,
  margin: { top: "0px", right: "0px", bottom: "0px", left: "0px" }
});

const slideCount = await page.locator(".deck-slide").count();
for (let index = 0; index < slideCount; index += 1) {
  const slide = page.locator(".deck-slide").nth(index);
  await slide.screenshot({
    path: path.join(outDir, `${String(index + 1).padStart(2, "0")}-slide.png`)
  });
}

const contactPage = await browser.newPage({ viewport: { width: 1280, height: 720 } });
const slideImages = (
  await Promise.all(
    Array.from({ length: slideCount }, async (_, index) => {
  const filePath = path.join(outDir, `${String(index + 1).padStart(2, "0")}-slide.png`);
      const bytes = await readFile(filePath);
      return `<img src="data:image/png;base64,${bytes.toString("base64")}" alt="Slide ${index + 1}" />`;
    })
  )
).join("");
await contactPage.setContent(
  `<!doctype html>
  <html>
    <head>
      <style>
        * { box-sizing: border-box; }
        body { margin: 0; background: #111; padding: 14px; }
        .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
        img { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; background: white; }
      </style>
    </head>
    <body><div class="grid">${slideImages}</div></body>
  </html>`
);
await contactPage.screenshot({
  path: path.join(outDir, "skillproof-ai-pitch-deck-contact-sheet.jpg"),
  fullPage: false,
  type: "jpeg",
  quality: 88
});
await contactPage.close();
await browser.close();

console.log(`Exported ${slideCount} slides to ${outDir}`);
