import { existsSync } from "node:fs";
import { readdir, readFile, stat } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import path from "node:path";

const root = process.cwd();

const requiredFiles = [
  "README.md",
  "LICENSE",
  "package.json",
  ".env.example",
  "src/data/contest-truth.json",
  "docs/WIN_STRATEGY_2026-06-03.md",
  "docs/RESEARCH_LEDGER_2026-06-03.md",
  "docs/SUBMISSION_PACKAGE_2026-06-03.md",
  "docs/DEPLOYMENT_AND_PUBLIC_SUBMISSION.md",
  "docs/DEMO_VIDEO_PLAN_2026-06-03.md",
  ".github/workflows/ci.yml",
  "src/app/page.tsx",
  "src/app/submission/page.tsx",
  "src/lib/contestTruth.ts",
  "src/data/artifact-audit-snapshot.json",
  "src/app/api/mission/route.ts",
  "src/app/api/artifact-audit/route.ts",
  "src/app/api/contest-truth/route.ts",
  "src/app/api/jury-review/route.ts",
  "src/app/api/readiness/route.ts",
  "src/app/api/validate-proof/route.ts",
  "src/lib/strategy.ts"
];

const requiredScreenshots = [
  "01-mission.png",
  "02-proof-lab.png",
  "03-strategy.png",
  "04-export.png",
  "05-mobile-home.png",
  "06-submission-console.png",
  "07-strict-jury.png",
  "08-artifact-audit.png"
];

const localDemoArtifacts = [
  "docs/demo-video/skillproof-demo-draft.webm",
  "docs/demo-video/skillproof-demo-contact-sheet.jpg",
  "docs/demo-video/skillproof-demo-ffprobe.json",
  "docs/demo-video/skillproof-demo-captions.srt",
  "docs/demo-video/skillproof-demo-subtitled.mp4",
  "docs/demo-video/skillproof-demo-mp4-contact-sheet.jpg",
  "docs/demo-video/skillproof-demo-mp4-ffprobe.json"
];

const pitchDeckArtifacts = [
  "docs/pitch-deck/skillproof-ai-pitch-deck.pdf",
  "docs/pitch-deck/skillproof-ai-pitch-deck-contact-sheet.jpg",
  "docs/pitch-deck/01-slide.png",
  "docs/pitch-deck/02-slide.png",
  "docs/pitch-deck/03-slide.png",
  "docs/pitch-deck/04-slide.png",
  "docs/pitch-deck/05-slide.png",
  "docs/pitch-deck/06-slide.png",
  "docs/pitch-deck/07-slide.png",
  "docs/pitch-deck/08-slide.png"
];

const requiredPackageScripts = [
  "dev",
  "build",
  "lint",
  "qa:screenshots",
  "qa:deck",
  "qa:artifact-audit",
  "qa:demo-video",
  "qa:demo-mp4",
  "qa:pre-submit"
];

const requiredSubmissionTerms = [
  "SkillProof AI",
  "GitHub Repository",
  "Demo Video",
  "Screenshots",
  "Technologies Used",
  "Team Information",
  "student",
  "team size 1-4",
  "plagiarism",
  "validation",
  "readiness"
];

const requiredSubmissionPackageTerms = [
  "Artifact Evidence Audit",
  "Judge Packet",
  "proof-signal",
  "Evidence Asset Map",
  "Strict Jury Stress Test"
];

const externalGates = [
  "Confirm final submitter is currently enrolled in a recognized educational institution.",
  "Create and push a public GitHub repository.",
  "Deploy a public live demo link or decide to submit without the optional live link.",
  "Record and review the final demo video.",
  "Refresh Devpost rules and project gallery immediately before submission."
];

const failures = [];
const warnings = [];

async function assertFile(relativePath) {
  const absolutePath = path.join(root, relativePath);
  if (!existsSync(absolutePath)) {
    failures.push(`Missing required file: ${relativePath}`);
    return "";
  }
  const fileStat = await stat(absolutePath);
  if (fileStat.size === 0) {
    failures.push(`Required file is empty: ${relativePath}`);
  }
  return readFile(absolutePath, "utf8").catch(() => "");
}

for (const file of requiredFiles) {
  await assertFile(file);
}

for (const file of localDemoArtifacts) {
  await assertFile(file);
}

for (const file of pitchDeckArtifacts) {
  await assertFile(file);
}

const packageJson = JSON.parse(await readFile(path.join(root, "package.json"), "utf8"));
if (packageJson.license !== "MIT") {
  failures.push("package.json must declare the MIT license for public GitHub submission clarity.");
}
for (const script of requiredPackageScripts) {
  if (!packageJson.scripts?.[script]) {
    failures.push(`Missing package script: ${script}`);
  }
}

const contestTruth = JSON.parse(await assertFile("src/data/contest-truth.json"));
const criteriaWeightTotal = contestTruth.judgingCriteria?.reduce(
  (sum, item) => sum + Number(item.weight || 0),
  0
);
if (criteriaWeightTotal !== 100) {
  failures.push(`Contest truth criteria weights must sum to 100, got ${criteriaWeightTotal}.`);
}
if (contestTruth.team?.minSize !== 1 || contestTruth.team?.maxSize !== 4) {
  failures.push("Contest truth team size must remain 1-4 until Devpost rules change.");
}
for (const requiredField of [
  "Project Title",
  "Project Description",
  "GitHub Repository",
  "Demo Video",
  "Screenshots",
  "Technologies Used",
  "Team Information"
]) {
  if (!contestTruth.submissionRequirements?.includes(requiredField)) {
    failures.push(`Contest truth missing required submission field: ${requiredField}`);
  }
}
if (!contestTruth.buildRules?.workingDemoRequired || !contestTruth.buildRules?.plagiarismDisqualification) {
  failures.push("Contest truth must preserve working demo and plagiarism disqualification gates.");
}

const screenshotsDir = path.join(root, "docs", "screenshots");
if (!existsSync(screenshotsDir)) {
  failures.push("Missing screenshot folder: docs/screenshots");
} else {
  const screenshotNames = new Set((await readdir(screenshotsDir)).filter((name) => name.endsWith(".png")));
  for (const name of requiredScreenshots) {
    const screenshotPath = path.join(screenshotsDir, name);
    if (!screenshotNames.has(name)) {
      failures.push(`Missing screenshot: ${name}`);
      continue;
    }
    const screenshotStat = await stat(screenshotPath);
    if (screenshotStat.size < 20_000) {
      failures.push(`Screenshot looks too small to be useful: ${name}`);
    }
  }
}

const submissionPackage = await assertFile("docs/SUBMISSION_PACKAGE_2026-06-03.md");
for (const term of requiredSubmissionTerms) {
  if (!submissionPackage.toLowerCase().includes(term.toLowerCase())) {
    failures.push(`Submission package missing term: ${term}`);
  }
}
for (const term of requiredSubmissionPackageTerms) {
  if (!submissionPackage.toLowerCase().includes(term.toLowerCase())) {
    failures.push(`Submission package missing strengthened judge packet term: ${term}`);
  }
}

const strategyText = await assertFile("docs/WIN_STRATEGY_2026-06-03.md");
for (const term of ["Innovation 30%", "Technical Complexity 25%", "Real-world Impact 20%", "UI/UX 15%", "Presentation 10%"]) {
  if (!strategyText.includes(term)) {
    failures.push(`Strategy missing judging criterion: ${term}`);
  }
}

const gitDir = path.join(root, ".git");
if (!existsSync(gitDir)) {
  warnings.push("This folder is not a git repository yet. Public GitHub repository remains an external gate.");
} else {
  try {
    execFileSync("git", ["rev-parse", "--verify", "HEAD"], { cwd: root, stdio: "ignore" });
  } catch {
    warnings.push("Git repository has no commits yet. Create the first commit with the final author identity before pushing.");
  }

  try {
    execFileSync("git", ["remote", "get-url", "origin"], { cwd: root, stdio: "ignore" });
  } catch {
    warnings.push("No git remote 'origin' is configured. Public GitHub repository remains an external gate.");
  }
}

const secretScanFiles = [
  "README.md",
  ".env.example",
  "docs/SUBMISSION_PACKAGE_2026-06-03.md",
  "docs/DEPLOYMENT_AND_PUBLIC_SUBMISSION.md",
  "src/app/api/mission/route.ts",
  "src/app/api/artifact-audit/route.ts",
  "src/app/api/contest-truth/route.ts",
  "src/app/api/jury-review/route.ts",
  "src/app/api/readiness/route.ts",
  "src/app/api/validate-proof/route.ts"
];
const secretPatterns = [/sk-[A-Za-z0-9_-]{20,}/, /OPENAI_API_KEY[^\S\r\n]*=[^\S\r\n]*(?!$)[A-Za-z0-9_-]{12,}/m];
for (const file of secretScanFiles) {
  const text = await assertFile(file);
  for (const pattern of secretPatterns) {
    if (pattern.test(text)) {
      failures.push(`Possible secret pattern found in ${file}`);
    }
  }
}

const result = {
  status: failures.length === 0 ? "local-ready" : "failed",
  checkedAt: new Date().toISOString(),
  localFailures: failures,
  localWarnings: warnings,
  externalGates,
  evidence: {
    requiredFiles: requiredFiles.length,
    requiredScreenshots: requiredScreenshots.length,
    requiredPackageScripts: requiredPackageScripts.length,
    localDemoArtifacts: localDemoArtifacts.length,
    pitchDeckArtifacts: pitchDeckArtifacts.length
  }
};

console.log(JSON.stringify(result, null, 2));

if (failures.length > 0) {
  process.exit(1);
}
