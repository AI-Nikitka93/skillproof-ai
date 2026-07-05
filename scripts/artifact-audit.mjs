import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = process.cwd();

const requiredFiles = [
  "README.md",
  "LICENSE",
  "src/data/contest-truth.json",
  "src/lib/strategy.ts",
  "src/app/page.tsx",
  "src/app/submission/page.tsx",
  "src/app/api/artifact-audit/route.ts",
  "src/app/api/jury-review/route.ts",
  "src/app/api/readiness/route.ts",
  "src/app/api/validate-proof/route.ts",
  "docs/SUBMISSION_PACKAGE_2026-06-03.md",
  "docs/WIN_STRATEGY_2026-06-03.md",
  "docs/RESEARCH_LEDGER_2026-06-03.md"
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

const requiredScripts = [
  "build",
  "lint",
  "qa:screenshots",
  "qa:demo-video",
  "qa:demo-mp4",
  "qa:deck",
  "qa:artifact-audit",
  "qa:pre-submit"
];

function readJson(relativePath) {
  const filePath = path.join(root, relativePath);
  if (!existsSync(filePath)) {
    return null;
  }

  try {
    return JSON.parse(readFileSync(filePath, "utf8"));
  } catch {
    return null;
  }
}

function sizeOf(relativePath) {
  const filePath = path.join(root, relativePath);
  return existsSync(filePath) ? statSync(filePath).size : null;
}

const items = [];
function add(id, label, status, evidence, next) {
  items.push({ id, label, status, evidence, next });
}

const missingFiles = requiredFiles.filter((relativePath) => !existsSync(path.join(root, relativePath)));
add(
  "required-files",
  "Required source and evidence files",
  missingFiles.length === 0 ? "pass" : "fail",
  missingFiles.length === 0 ? `${requiredFiles.length} required files exist.` : `Missing: ${missingFiles.join(", ")}.`,
  "Keep strategy, app routes, APIs, and evidence docs in the repo before public push."
);

const packageJson = readJson("package.json");
const missingScripts = requiredScripts.filter((script) => !packageJson?.scripts?.[script]);
add(
  "package-scripts",
  "Reproducible package scripts",
  packageJson?.license === "MIT" && missingScripts.length === 0 ? "pass" : "fail",
  packageJson
    ? `license=${packageJson.license || "missing"}; missing scripts=${missingScripts.length ? missingScripts.join(", ") : "none"}.`
    : "package.json could not be read.",
  "Keep MIT license and all QA scripts available for judges and CI."
);

const contestTruth = readJson("src/data/contest-truth.json");
const criteriaWeightTotal = contestTruth?.judgingCriteria?.reduce(
  (sum, criterion) => sum + Number(criterion.weight || 0),
  0
);
const hasRequiredPublicFields =
  contestTruth?.submissionRequirements?.includes("GitHub Repository") &&
  contestTruth.submissionRequirements.includes("Demo Video");
add(
  "contest-truth",
  "Contest truth contract",
  criteriaWeightTotal === 100 && hasRequiredPublicFields && contestTruth?.team?.maxSize === 4
    ? "pass"
    : "fail",
  `criteriaWeightTotal=${criteriaWeightTotal ?? "missing"}; required public fields=${hasRequiredPublicFields ? "present" : "missing"}; teamMax=${contestTruth?.team?.maxSize ?? "missing"}.`,
  "Refresh Devpost before final submission and keep official requirements machine-readable."
);

const screenshotSizes = requiredScreenshots.map((name) => ({
  name,
  size: sizeOf(path.join("docs", "screenshots", name))
}));
const missingScreenshots = screenshotSizes.filter((shot) => shot.size === null);
const smallScreenshots = screenshotSizes.filter((shot) => shot.size !== null && shot.size < 20_000);
add(
  "screenshots",
  "Submission screenshots",
  missingScreenshots.length === 0 && smallScreenshots.length === 0 ? "pass" : "fail",
  `${screenshotSizes.filter((shot) => shot.size !== null).length}/${requiredScreenshots.length} screenshots present; small=${smallScreenshots.length}.`,
  "Regenerate screenshots after any visible UI change."
);

const mp4Probe = readJson("docs/demo-video/skillproof-demo-mp4-ffprobe.json");
const videoCodec = mp4Probe?.streams?.find((stream) => stream.codec_type === "video")?.codec_name ?? null;
const audioCodec = mp4Probe?.streams?.find((stream) => stream.codec_type === "audio")?.codec_name ?? null;
const subtitleCodec = mp4Probe?.streams?.find((stream) => stream.codec_type === "subtitle")?.codec_name ?? null;
const durationSeconds = mp4Probe?.format?.duration ? Number(mp4Probe.format.duration) : null;
const sizeBytes = mp4Probe?.format?.size
  ? Number(mp4Probe.format.size)
  : sizeOf("docs/demo-video/skillproof-demo-subtitled.mp4");
const hasGoodMp4 =
  existsSync(path.join(root, "docs/demo-video/skillproof-demo-subtitled.mp4")) &&
  videoCodec === "h264" &&
  audioCodec === "aac" &&
  subtitleCodec === "mov_text" &&
  durationSeconds !== null &&
  durationSeconds >= 20 &&
  durationSeconds <= 180;
add(
  "demo-video",
  "Local MP4 demo draft",
  hasGoodMp4 ? "pass" : "fail",
  `video=${videoCodec || "missing"}; audio=${audioCodec || "missing"}; subtitles=${subtitleCodec || "missing"}; duration=${durationSeconds ?? "missing"}s.`,
  "After public links exist, record and review the final uploaded video; this local draft is not the final Devpost URL."
);

const submissionPackagePath = path.join(root, "docs/SUBMISSION_PACKAGE_2026-06-03.md");
const submissionPackage = existsSync(submissionPackagePath)
  ? readFileSync(submissionPackagePath, "utf8")
  : "";
const requiredNarrativeTerms = [
  "Artifact Evidence Audit",
  "Strict Jury Stress Test",
  "Evidence Asset Map",
  "node-specific proof-signal validation",
  "local-ready-external-no-go"
];
const missingNarrativeTerms = requiredNarrativeTerms.filter((term) => !submissionPackage.includes(term));
add(
  "narrative-consistency",
  "Submission narrative consistency",
  missingNarrativeTerms.length === 0 ? "pass" : "fail",
  missingNarrativeTerms.length === 0
    ? "Submission package includes artifact audit, strict jury, evidence map, proof-signal validation, and external NO-GO wording."
    : `Missing narrative terms: ${missingNarrativeTerms.join(", ")}.`,
  "Keep markdown, app surface, and audit APIs aligned before final video recording."
);

const failCount = items.filter((item) => item.status === "fail").length;
const warnCount = items.filter((item) => item.status === "warn").length;
const passCount = items.filter((item) => item.status === "pass").length;

const report = {
  status: failCount > 0 ? "fail" : warnCount > 0 ? "warn" : "pass",
  checkedAt: new Date().toISOString(),
  root,
  score: Math.max(0, Math.round((passCount / items.length) * 100 - warnCount * 5)),
  passCount,
  warnCount,
  failCount,
  items,
  demoVideo: {
    path: "docs/demo-video/skillproof-demo-subtitled.mp4",
    durationSeconds,
    sizeBytes,
    videoCodec,
    audioCodec,
    subtitleCodec
  },
  externalBoundary: [
    "Public GitHub URL is not proven by local artifact audit.",
    "Uploaded final demo video URL is not proven by local artifact audit.",
    "Student eligibility is not proven by local artifact audit.",
    "Final Devpost refresh is not proven by local artifact audit."
  ]
};

const snapshotPath = path.join(root, "src", "data", "artifact-audit-snapshot.json");
mkdirSync(path.dirname(snapshotPath), { recursive: true });
writeFileSync(snapshotPath, `${JSON.stringify(report, null, 2)}\n`, "utf8");

console.log(JSON.stringify(report, null, 2));

if (failCount > 0) {
  process.exit(1);
}
