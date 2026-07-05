import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const outDir = path.join(root, "docs", "demo-video");
const sourcePath = path.join(outDir, "skillproof-demo-draft.webm");
const captionsPath = path.join(outDir, "skillproof-demo-captions.srt");
const outputPath = path.join(outDir, "skillproof-demo-subtitled.mp4");
const ffprobePath = path.join(outDir, "skillproof-demo-mp4-ffprobe.json");
const contactSheetPath = path.join(outDir, "skillproof-demo-mp4-contact-sheet.jpg");

if (!existsSync(sourcePath)) {
  throw new Error(`Missing source video: ${sourcePath}`);
}

await mkdir(outDir, { recursive: true });

const sourceProbe = JSON.parse(
  execFileSync(
    "ffprobe",
    ["-v", "error", "-show_entries", "format=duration", "-of", "json", sourcePath],
    { encoding: "utf8" }
  )
);

const duration = Math.max(1, Number(sourceProbe.format?.duration || 0));
const captionPlan = [
  [0, 0.12, "AI makes answers cheap. SkillProof AI proves applied capability."],
  [0.12, 0.25, "Mission agent turns a learner goal into a bounded project."],
  [0.25, 0.44, "Proof Lab collects repository, demo, reflection, evaluation, and integrity evidence."],
  [0.44, 0.61, "Validation converts proof nodes into pass, warn, fail, and an integrity score."],
  [0.61, 0.76, "Strategy and Export turn the work into Devpost-ready narrative."],
  [0.76, 0.9, "Submission console keeps local-ready and external gates honest."],
  [0.9, 0.96, "Strict jury stress test names the score, risks, and final blockers."],
  [0.96, 1, "Artifact audit checks real files, scripts, screenshots, and MP4 metadata."]
];

function timestamp(seconds) {
  const clamped = Math.max(0, seconds);
  const hours = Math.floor(clamped / 3600);
  const minutes = Math.floor((clamped % 3600) / 60);
  const wholeSeconds = Math.floor(clamped % 60);
  const milliseconds = Math.round((clamped - Math.floor(clamped)) * 1000);
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(
    wholeSeconds
  ).padStart(2, "0")},${String(milliseconds).padStart(3, "0")}`;
}

const srt = captionPlan
  .map(([startRatio, endRatio, text], index) => {
    const start = Number(startRatio) * duration;
    const end = Math.min(duration, Math.max(start + 1.2, Number(endRatio) * duration));
    return `${index + 1}\n${timestamp(start)} --> ${timestamp(end)}\n${text}\n`;
  })
  .join("\n");

await writeFile(captionsPath, srt, "utf8");

execFileSync(
  "ffmpeg",
  [
    "-y",
    "-i",
    sourcePath,
    "-f",
    "lavfi",
    "-t",
    String(duration),
    "-i",
    "anullsrc=channel_layout=stereo:sample_rate=48000",
    "-i",
    captionsPath,
    "-map",
    "0:v:0",
    "-map",
    "1:a:0",
    "-map",
    "2:0",
    "-c:v",
    "libx264",
    "-preset",
    "veryfast",
    "-crf",
    "22",
    "-pix_fmt",
    "yuv420p",
    "-c:a",
    "aac",
    "-b:a",
    "128k",
    "-c:s",
    "mov_text",
    "-shortest",
    "-movflags",
    "+faststart",
    outputPath
  ],
  { stdio: "ignore" }
);

const outputProbe = execFileSync(
  "ffprobe",
  ["-v", "error", "-show_entries", "format=duration,size", "-show_streams", "-of", "json", outputPath],
  { encoding: "utf8" }
);
await writeFile(ffprobePath, outputProbe);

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

console.log(`Exported MP4 demo draft to ${outputPath}`);
