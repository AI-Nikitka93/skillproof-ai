import { existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { copyFile, mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright-core";

const root = process.cwd();
const outDir = path.join(root, "docs", "demo-video");
const tempDir = path.join(outDir, ".tmp");
const url = process.env.SKILLPROOF_URL || "http://127.0.0.1:3001";

const chromeCandidates = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe"
];

const executablePath = chromeCandidates.find((candidate) => existsSync(candidate));

if (!executablePath) {
  throw new Error("No local Chrome or Edge executable found for demo video capture.");
}

await mkdir(outDir, { recursive: true });
await rm(tempDir, { recursive: true, force: true });
await mkdir(tempDir, { recursive: true });

const browser = await chromium.launch({ executablePath, headless: true });
const context = await browser.newContext({
  viewport: { width: 1280, height: 900 },
  recordVideo: {
    dir: tempDir,
    size: { width: 1280, height: 900 }
  }
});
const page = await context.newPage();

async function pause(ms = 1800) {
  await suppressDevChrome();
  await page.waitForTimeout(ms);
  await suppressDevChrome();
}

async function suppressDevChrome() {
  await page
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
  await page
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

await page.goto(url, { waitUntil: "networkidle", timeout: 30000 });
await pause(2600);

await page.getByRole("button", { name: "Generate mission" }).click();
await pause(2200);

await page.getByRole("button", { name: "Mission", exact: true }).click();
await page.locator(".panel-tabs").scrollIntoViewIfNeeded();
await pause(2800);

await page.getByRole("button", { name: "Proof", exact: true }).click();
await page.locator(".panel-tabs").scrollIntoViewIfNeeded();
await pause(3200);

await page
  .locator('textarea[aria-label="Reflection Proof proof note"]')
  .fill("I chose the proof-first architecture, implemented the rubric adapter, and can explain the limitations and fallback model path.");
await pause(3000);
await page.getByRole("button", { name: "Run validation" }).click();
await pause(2600);

await page.getByRole("button", { name: "Strategy", exact: true }).click();
await page.locator(".panel-tabs").scrollIntoViewIfNeeded();
await pause(3400);

await page.getByRole("button", { name: "Export", exact: true }).click();
await page.locator(".panel-tabs").scrollIntoViewIfNeeded();
await pause(2200);
await page.getByText("Judge Packet").scrollIntoViewIfNeeded();
await pause(3000);

await page.goto(`${url.replace(/\/$/, "")}/submission`, { waitUntil: "networkidle", timeout: 30000 });
await pause(2400);
await page.getByText("Strict Jury Stress Test").scrollIntoViewIfNeeded();
await pause(2200);
await page.getByText("Artifact Evidence Audit").scrollIntoViewIfNeeded();
await pause(5200);

const video = page.video();
await context.close();
await browser.close();

if (!video) {
  throw new Error("Playwright did not produce a video object.");
}

const recordedPath = await video.path();
const outputPath = path.join(outDir, "skillproof-demo-draft.webm");
const ffprobePath = path.join(outDir, "skillproof-demo-ffprobe.json");
const contactSheetPath = path.join(outDir, "skillproof-demo-contact-sheet.jpg");
await copyFile(recordedPath, outputPath);
await rm(tempDir, { recursive: true, force: true });

const probe = execFileSync(
  "ffprobe",
  ["-v", "error", "-show_entries", "format=duration,size", "-show_streams", "-of", "json", outputPath],
  { encoding: "utf8" }
);
await writeFile(ffprobePath, probe);

execFileSync(
  "ffmpeg",
  [
    "-y",
    "-i",
    outputPath,
    "-vf",
    "fps=1/4,scale=320:-1,tile=4x3",
    "-frames:v",
    "1",
    "-update",
    "1",
    contactSheetPath
  ],
  { stdio: "ignore" }
);

console.log(`Saved draft demo video to ${outputPath}`);
