# SkillProof AI Submission Package

Date: 2026-06-03

## Devpost Fields

Project title: SkillProof AI

Tagline: AI learning should produce proof, not just answers.

What it does:
SkillProof AI turns a learning goal into a project mission, guides the learner, validates evidence, flags weak claims, and exports a hackathon-ready proof pack.

How we built it:
Next.js, React, TypeScript, a deterministic multi-agent strategy kernel, an evidence graph, official FutureAI criteria scoring, a rules gate, and an optional OpenAI-compatible model adapter.

What makes it different:
Most AI education tools generate answers. SkillProof AI generates inspectable proof that a student can apply knowledge.

What is next:
GitHub evidence import, LMS integrations, cohort dashboards, rubric templates, and privacy-preserving institutional pilots.

## Technologies Used

- Next.js
- React
- TypeScript
- Lucide React
- OpenAI-compatible API adapter
- Deterministic fallback agent kernel

## Team Information

Team size 1-4 is allowed by the current rules. Final submission must list the actual student participant or team members and confirm current enrollment in a recognized educational institution.

## Demo Video Script

1. Problem: AI makes answers cheap, but proof of mastery is missing.
2. Enter a learning goal and generate a mission.
3. Show the agent roles and guardrails.
4. Open Proof Lab and fill one missing proof node.
5. Show rule gates and FutureAI scoring.
6. Open Strategy for architecture, monetization, and judge Q&A.
7. Export the Devpost-ready package.
8. Close: SkillProof AI turns learning from chat into verified capability.

## Screenshot Checklist

Local screenshot folder: `docs/screenshots/`

- Mission intake and score forecast.
- Mission plan with specialist agents.
- Proof Lab with evidence readiness score.
- Rules Gate with eligibility/demo/plagiarism constraints.
- Strategy tab with architecture and business model.
- Export tab with Devpost fields, demo timeline, and Judge Packet.
- Submission console with track strategy, required Devpost fields, evidence assets, local GO gates, and external NO-GO gates.
- Strict jury stress test with local merit score, submit-now NO-GO verdict, rubric concerns, and leverage moves.
- Artifact Evidence Audit with real file, script, screenshot, contest-truth, narrative, and MP4 metadata checks.

## Local Evidence Package

- Research ledger: `docs/RESEARCH_LEDGER_2026-06-03.md`
- Deployment plan: `docs/DEPLOYMENT_AND_PUBLIC_SUBMISSION.md`
- Demo video plan: `docs/DEMO_VIDEO_PLAN_2026-06-03.md`
- Proof validation API: `src/app/api/validate-proof/route.ts`
- Node-specific proof-signal validation: `src/lib/strategy.ts`
- Artifact evidence audit API: `src/app/api/artifact-audit/route.ts`
- Artifact evidence audit snapshot: `src/data/artifact-audit-snapshot.json`
- Contest truth contract: `src/data/contest-truth.json`
- Contest truth API: `src/app/api/contest-truth/route.ts`
- Strict jury API: `src/app/api/jury-review/route.ts`
- Readiness API: `src/app/api/readiness/route.ts`
- Judge-facing submission console: `src/app/submission/page.tsx`
- Validation report: pass/warn/fail proof audit inside the Proof tab.
- Draft video: `docs/demo-video/skillproof-demo-draft.webm`
- Draft video contact sheet: `docs/demo-video/skillproof-demo-contact-sheet.jpg`
- MP4 demo draft: `docs/demo-video/skillproof-demo-subtitled.mp4`
- MP4 demo captions: `docs/demo-video/skillproof-demo-captions.srt`
- MP4 demo contact sheet: `docs/demo-video/skillproof-demo-mp4-contact-sheet.jpg`
- Pitch deck PDF: `docs/pitch-deck/skillproof-ai-pitch-deck.pdf`
- Pitch deck contact sheet: `docs/pitch-deck/skillproof-ai-pitch-deck-contact-sheet.jpg`
- Screenshot capture script: `scripts/capture-screenshots.mjs`
- Demo video capture script: `scripts/capture-demo-video.mjs`
- Artifact audit script: `scripts/artifact-audit.mjs`
- Pitch deck export script: `scripts/export-pitch-deck.mjs`
- Pre-submit audit script: `scripts/pre-submit-audit.mjs`

## Track Strategy

- Education AI: lead track. The product helps learners prove applied mastery instead of generating answers.
- AI Agents & Automation: visible specialist agents produce mission, mentoring, validation, integrity review, and packaging outputs.
- Productivity AI: the workflow compresses portfolio, rubric, screenshot, video, and Devpost preparation into one proof pack.
- Open Innovation: the proof layer can extend to scholarships, hiring, bootcamps, universities, and hackathons.

## Evidence Asset Map

- Working product demo: `/`, ready locally.
- Judge submission console: `/submission`, ready locally.
- Contest truth API: `/api/contest-truth`, ready locally.
- Readiness API: `/api/readiness`, ready locally.
- Pitch deck export: `docs/pitch-deck/skillproof-ai-pitch-deck.pdf`, optional-ready.
- Demo video draft: `docs/demo-video/skillproof-demo-subtitled.mp4`, ready local draft with subtitles.
- Public GitHub URL: required external field, not completed locally.
- Final uploaded demo video URL: required external field, not completed locally.

## Judge Signals

- Non-obvious education angle: the demo sells proof of capability, not tutoring or generated homework.
- Technical surface: evidence graph, node-specific proof-signal validation, readiness API, contest truth contract, and export pipeline are inspectable.
- Strict jury discipline: `/api/jury-review` separates local merit from submit-now validity and names the formal blockers.
- Artifact discipline: `/api/artifact-audit` and `npm run qa:artifact-audit` inspect real files, scripts, screenshots, contest truth, narrative consistency, and MP4 metadata.
- Submission discipline: `local-ready` and `external-no-go` stay separated in the product, audit script, and docs.
- Fast judge comprehension: the story maps directly to the official 30/25/20/15/10 rubric.

## Strict Jury Stress Test

- Local merit score: 91/100 against the FutureAI rubric if required external submission fields are attached.
- Submit-now verdict: `local-ready-external-no-go`.
- Formal blockers: student eligibility confirmation, public GitHub URL, final reviewed uploaded demo video, and final Devpost refresh.
- Strategic external gate: live demo link remains optional but useful.
- Evidence standard: local tests and generated artifacts are local proof only; public links and Devpost refresh must be checked separately.

## Artifact Evidence Audit

- API: `/api/artifact-audit`
- CLI and snapshot generator: `npm run qa:artifact-audit`
- Current local target: 100/100 artifact evidence score with zero fail items.
- Checks: required source/evidence files, package scripts, official contest-truth contract, 8 screenshots, H.264/AAC/subtitled MP4 metadata, and narrative consistency.
- Boundary: this audit does not prove public GitHub, uploaded final video URL, student eligibility, or final Devpost refresh.

## Judge Q&A

Q: Why is this not just another AI tutor?
A: It does not optimize for answers. It optimizes for evidence: mission scope, proof nodes, validation rules, integrity flags, and exportable artifacts.

Q: What is technically complex here?
A: The complexity is in orchestrating specialist agents with guardrails, maintaining an evidence graph, mapping proof to official criteria, and keeping the demo reliable through fallback execution.

Q: How do you prevent plagiarism?
A: The system asks for process evidence, repository proof, reflection, and risk review. Unsupported claims are marked, not polished into the final pack.

Q: Who would pay for this?
A: Individuals can use a free proof-pack workflow; bootcamps, universities, career centers, and scholarship programs pay for cohort validation and policy-controlled review.

Q: What is the next technical step?
A: Add GitHub import, artifact storage, rubric templates, and a model-backed validator that compares claims to actual files, commits, and demo evidence.

## Submission Risks

- Student eligibility must be confirmed before final Devpost submission.
- Public GitHub repository is still required.
- Demo video is not final until the public links are known, the recording is reviewed end to end, and the uploaded video URL is attached.
- Live demo link is optional but strategically useful.
- Rules and gallery should be refreshed again before final submission.
