# Deployment And Public Submission

Date: 2026-06-03

## Current Status

- Local app: ready.
- Public GitHub repository: not created in this workspace.
- Public live demo link: not deployed.
- Demo video: script and screenshots are ready; final video is not recorded.
- Devpost submission: copy and screenshot assets are prepared locally.

Public push, deployment, and Devpost submission require explicit approval because they publish the project externally.

## Recommended Public Route

1. Create a public GitHub repository named `skillproof-ai`.
2. Push this project after confirming student/team eligibility.
3. Deploy on Vercel from the GitHub repository.
4. Set no required environment variables for the first public demo; deterministic mode is intentional.
5. Optionally add model variables later:
   - `OPENAI_API_KEY`
   - `OPENAI_BASE_URL`
   - `OPENAI_MODEL`
6. Run the live URL through the same QA gates:
   - `npm run lint`
   - `npm run build`
   - `npm audit --audit-level=moderate`
   - `SKILLPROOF_URL=https://your-live-url npm run qa:screenshots`
   - `npm run qa:artifact-audit`
   - `npm run qa:pre-submit`

## Devpost Checklist

- Project title: `SkillProof AI`
- GitHub repository: required, still external.
- Demo video: required, still external.
- Screenshots: ready in `docs/screenshots/`.
- Technologies used: ready in `docs/SUBMISSION_PACKAGE_2026-06-03.md`.
- Team information: required; must confirm student enrollment and team size 1-4.
- Optional deck: not required; current strategy and screenshots are enough for a first deck if needed.
- Optional live demo link: strongly recommended after Vercel deploy.

## Do Not Claim Yet

- Do not claim production readiness.
- Do not claim verified students, schools, revenue, or adoption.
- Do not claim plagiarism detection is solved; claim proof gating and integrity review.
- Do not claim final submission until GitHub, video, screenshots, and team eligibility are confirmed.
