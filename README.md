<div align="center">

# 🏆 SkillProof AI

> **Agentic lab for verifiable learning, evidence-based skill proof, and hackathon-ready portfolio packs.**

<br>

**🚀 [Experience SkillProof AI Live](https://skillproof-ai-zeta.vercel.app)**

<br>

<img src="./docs/screenshots/01-mission.png" alt="SkillProof AI Dashboard Screenshot" width="800" style="border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.15);" />

</div>

---

## ✨ Why This Project

FutureAI Global Hackathon 2026 scores projects on Innovation (30%), Technical Complexity (25%), Real-world Impact (20%), UI/UX (15%), and Presentation (10%). SkillProof AI is built to hit those criteria directly:

- **Targeted Utility:** It is not another generic AI tutor. It turns a learning goal into a concrete mission, guides the student, validates evidence, and packages proof.
- **Real-World Impact:** It targets a real global problem: students can generate answers with AI, but schools, employers, and hackathons still need trustworthy evidence of mastery.
- **Demo-Friendly:** One flow shows input, generated mission, evidence graph, validation, jury score forecast, and Devpost-ready export.

---

## 🤖 Multi-Agent Workflow

SkillProof AI leverages a highly specialized multi-agent architecture to validate student learning outcomes efficiently and rigorously. 

```mermaid
flowchart LR
    A([🏛️ Mission Architect]) -->|Defines Goal & Steps| B([🎓 Mentor])
    B -->|Guides & Collects Evidence| C([🔍 Evidence Validator])
    C -->|Verifies Authenticity| D([🛡️ Risk Reviewer])
    D -->|Evaluates Edge Cases| E([📦 Portfolio Packager])
    E -->|Generates Ready Portfolio| F((🚀 Devpost Export))
    
    style A fill:#10B981,stroke:#047857,stroke-width:2px,color:#fff
    style B fill:#3B82F6,stroke:#1D4ED8,stroke-width:2px,color:#fff
    style C fill:#8B5CF6,stroke:#6D28D9,stroke-width:2px,color:#fff
    style D fill:#F59E0B,stroke:#B45309,stroke-width:2px,color:#fff
    style E fill:#EC4899,stroke:#BE185D,stroke-width:2px,color:#fff
    style F fill:#1F2937,stroke:#111827,stroke-width:2px,color:#fff
```

---

## 🚀 Deployment & Testing

### Deploying to Vercel
SkillProof AI is built on Next.js and optimized for a zero-config deployment on Vercel:
1. Push your code to a GitHub repository.
2. Import the project into Vercel.
3. Configure any optional environment variables (e.g., `OPENAI_API_KEY`, `OPENAI_BASE_URL`, `OPENAI_MODEL`).
4. Click **Deploy**. Vercel will automatically detect the Next.js framework and handle the build process natively.

### Running Tests and Verification
Ensure the integrity of your code before deploying or submitting by running the provided QA suite:

```bash
# 1. Linting and Type Checking
npm run lint

# 2. Production Build Check
npm run build

# 3. Security Audit
npm audit --audit-level=moderate

# 4. Artifact & Demo QA checks
npm run qa:screenshots
npm run qa:artifact-audit
npm run qa:demo-video
npm run qa:demo-mp4
npm run qa:deck
npm run qa:pre-submit
```

> [!TIP]
> `qa:pre-submit` reports local readiness and the remaining external gates for GitHub, deployment, eligibility, video review, and final Devpost refresh.

---

## 📅 Hackathon Facts Checked

- **Event:** FutureAI Global Hackathon 2026
- **Official Devpost:** [Link](https://futureai-global-hackthon.devpost.com/)
- **Submission deadline:** July 5, 2026 at 5:00 PM IST / 2:30 PM GMT+3
- **Judging period:** July 6-12, 2026
- **Winners announced:** July 13, 2026
- **Live Devpost status checked on 2026-06-04:** The rules page lists team size 1-4, current enrollment in a recognized educational institution, hackathon-period work, working demo requirement, open-source/API allowance, and plagiarism disqualification. The public participant count was 70 and remains volatile.
- **Source conflict policy:** Devpost Rules lists the hackathon start as June 1, 2026 while Devpost Resources / the official site content lists May 29, 2026; use June 1 as the safer build-start gate. Devpost overview and Rules list the deadline as July 5, 2026 at 5:00 PM IST; a 5:30 PM IST note was observed in the official landing bundle, so submit before the stricter 5:00 PM IST cutoff.

---

## 💻 Product Demo

The MVP is a Next.js app that runs without external credentials. It uses deterministic strategy logic by default and can call an OpenAI-compatible model endpoint when environment variables are provided.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

If port `3000` is occupied:

```bash
npm run dev -- --hostname 127.0.0.1 --port 3001
```

**Optional model environment:**

```bash
OPENAI_API_KEY=<your_key_here>
OPENAI_BASE_URL=https://api.openai.com/v1
OPENAI_MODEL=gpt-4.1-mini
```

> [!NOTE]
> The app still works without these variables, which keeps the hackathon demo reliable and failsafe.

---

## 🏆 Winning Demo Scenario

1. Select a student goal such as *"Build a deployable AI agent project in two weeks"*.
2. Generate a mission plan.
3. Show the proof lab: repository proof, demo proof, reflection proof, evaluation proof, and integrity proof.
4. Run the rule gate, validation checklist, and risk review.
5. Open the strategy tab for architecture, monetization, and judge Q&A.
6. Export the Devpost pitch, README outline, demo timeline, and submission checklist.

---

## 🧩 Current MVP Surface

- **Mission generation** with deterministic fallback.
- **Evidence readiness scoring** and editable proof notes.
- **Server-side proof validation API** with node-specific proof-signal checks, visible pass/warn/fail report, matched signals, and missing signals.
- **Judge-facing submission console** at `/submission` and machine-readable readiness report at `/api/readiness`.
- **Machine-readable contest truth contract** at `/api/contest-truth`.
- **Strict jury stress-test API** at `/api/jury-review`.
- **Artifact evidence audit API** at `/api/artifact-audit`.
- **Rules gate** mapped to live Devpost constraints.
- **Submission console sections** for track strategy, required Devpost fields, evidence assets, local GO gates, and external NO-GO gates.
- **FutureAI judging score forecast.**
- **Architecture, monetization, and judge Q&A panels.**
- **Devpost-ready copy fields** and demo timeline.
- **Export-tab Judge Packet** with track fit, evidence assets, and public-gate honesty.
- **Artifact-level audit** for required files, package scripts, contest truth, screenshots, MP4 metadata, and narrative consistency.
- **Copy/download submission pack** from the Export tab.
- **Exportable pitch deck route** at `/deck` with PDF and slide screenshots.

---

## 💎 Core Differentiator

Most education AI projects optimize for answers. SkillProof AI optimizes for **proof**. That distinction is the product thesis, the technical architecture, and the pitch.

---

## 📜 License

MIT. See `LICENSE`.
