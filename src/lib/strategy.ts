import { contestTruth } from "@/lib/contestTruth";

export type Criteria = {
  label: string;
  weight: number;
  target: number;
  rationale: string;
};

export type Milestone = {
  title: string;
  owner: string;
  deliverable: string;
  proof: string;
};

export type EvidenceStatus = "ready" | "needs-proof" | "risk";

export type EvidenceNode = {
  id: string;
  label: string;
  status: EvidenceStatus;
  detail: string;
  validatorRule: string;
  proofSignals: string[];
  minimumSignalMatches: number;
};

export type AgentStep = {
  agent: string;
  output: string;
  guardrail: string;
};

export type ArchitectureLayer = {
  layer: string;
  stack: string;
  reason: string;
};

export type BusinessModel = {
  segment: string;
  offer: string;
  monetization: string;
};

export type TrackStrategy = {
  track: string;
  reason: string;
  demoProof: string;
};

export type SubmissionAsset = {
  label: string;
  status: "ready-local" | "external-needed" | "optional-ready";
  path: string;
  use: string;
};

export type JudgeSignal = {
  signal: string;
  evidence: string;
  whyItMatters: string;
};

export type JudgeQuestion = {
  question: string;
  answer: string;
};

export type DevpostField = {
  field: string;
  value: string;
};

export type SubmissionRule = {
  label: string;
  status: "covered" | "needs-action" | "watch";
  detail: string;
};

export type MissionPack = {
  title: string;
  oneLiner: string;
  learnerGoal: string;
  trackFit: string[];
  thesis: string;
  milestones: Milestone[];
  evidence: EvidenceNode[];
  agents: AgentStep[];
  criteria: Criteria[];
  risks: string[];
  pitch: string;
  demoTimeline: string[];
  exportChecklist: string[];
  architecture: ArchitectureLayer[];
  businessModel: BusinessModel[];
  trackStrategy: TrackStrategy[];
  submissionAssets: SubmissionAsset[];
  judgeSignals: JudgeSignal[];
  judgeQuestions: JudgeQuestion[];
  devpostFields: DevpostField[];
  submissionRules: SubmissionRule[];
  generatedBy: "deterministic" | "model";
};

export type ProofCoverage = {
  completed: number;
  total: number;
  score: number;
  blockerCount: number;
};

export type ProofValidationItem = {
  id: string;
  label: string;
  status: "pass" | "warn" | "fail";
  finding: string;
  matchedSignals: string[];
  missingSignals: string[];
};

export type ProofValidationReport = {
  readiness: ProofCoverage;
  integrityScore: number;
  status: "submission-ready" | "needs-review" | "blocked";
  items: ProofValidationItem[];
  nextActions: string[];
};

export type ReadinessGate = {
  id: string;
  label: string;
  status: "verified" | "external" | "watch";
  proof: string;
  next: string;
};

export type ReadinessReport = {
  localPackageStatus: "local-ready" | "needs-local-work";
  externalSubmissionStatus: "external-no-go" | "ready-to-submit";
  checkedForDate: string;
  localGates: ReadinessGate[];
  externalGates: ReadinessGate[];
  judgeSummary: string;
};

export type JuryCriterionReview = {
  label: string;
  weight: number;
  localScore: number;
  verdict: "strong" | "watch" | "risk";
  judgeValue: string;
  strictConcern: string;
  nextMove: string;
  evidence: string[];
};

export type StrictJuryReview = {
  mode: "strict-local-jury";
  checkedForDate: string;
  localMeritScore: number;
  submittedNowScoreCeiling: number | null;
  submittedNowVerdict: "local-ready-external-no-go" | "ready-to-submit";
  scoreCeilingReason: string;
  criterionReviews: JuryCriterionReview[];
  formalBlockers: string[];
  strategicExternalGates: string[];
  leverageMoves: string[];
  redTeamQuestions: JudgeQuestion[];
  evidenceStandard: string;
};

const targetScoreByCriterion: Record<string, number> = {
  Innovation: 28,
  "Technical Complexity": 23,
  "Real-world Impact": 18,
  "UI/UX": 13,
  Presentation: 9
};

const rationaleByCriterion: Record<string, string> = {
  Innovation: "Proof-first learning agent instead of answer-first tutoring.",
  "Technical Complexity": "Multi-agent orchestration, evidence graph, validation, and export flow.",
  "Real-world Impact": "Students need credible skill evidence in an AI-saturated market.",
  "UI/UX": "One workflow from goal to validated portfolio pack.",
  Presentation: "Clear two-minute before/after demo arc."
};

const criteria: Criteria[] = contestTruth.judgingCriteria.map((item) => ({
  label: item.label,
  weight: item.weight,
  target: targetScoreByCriterion[item.label] ?? Math.round(item.weight * 0.9),
  rationale: rationaleByCriterion[item.label] ?? item.officialMeaning
}));

export const defaultGoal =
  "Build a deployable AI agent project in two weeks and prove real mastery without relying on copied answers.";

export const defaultProofInputs: Record<string, string> = {
  repo: "Local repo includes Next.js app, strategy engine, API adapter, lint/build/audit commands.",
  demo: "Demo video and localhost screenshots show Mission -> Proof -> Strategy -> Export flow.",
  reflection: "",
  evaluation: "FutureAI criteria are mapped to target score, risks, architecture, and Devpost fields.",
  integrity: "Risk review blocks unsupported claims, plagiarism, missing proof, and fake traction."
};

export function buildMissionPack(goal = defaultGoal): MissionPack {
  const cleanGoal = goal.trim() || defaultGoal;

  return {
    title: "SkillProof AI Mission: Verified AI Apprenticeship",
    oneLiner:
      "An agentic learning lab that turns goals into proof-backed projects, not disposable chat answers.",
    learnerGoal: cleanGoal,
    trackFit: [
      "Education AI",
      "AI Agents & Automation",
      "Productivity AI",
      "Open Innovation"
    ],
    thesis:
      "AI has made answers abundant; the scarce asset is trustworthy evidence that a learner can apply knowledge.",
    milestones: [
      {
        title: "Mission Contract",
        owner: "Mission Architect",
        deliverable: "A scoped project brief with acceptance tests and evidence requirements.",
        proof: "Goal, constraints, rubric, and completion definition are captured before work starts."
      },
      {
        title: "Guided Build Sprint",
        owner: "Mentor Agent",
        deliverable: "Checkpoints that give hints, critiques, and unblockers.",
        proof: "The transcript shows guidance without replacing the student's final artifact."
      },
      {
        title: "Evidence Review",
        owner: "Validator Agent",
        deliverable: "Evidence graph with repository, demo, reflection, and evaluation nodes.",
        proof: "Each claim maps to a concrete artifact and a rubric item."
      },
      {
        title: "Risk Pass",
        owner: "Integrity Reviewer",
        deliverable: "Flags for unsupported claims, privacy leaks, shallow work, and model overreach.",
        proof: "The final pack labels unverified claims and removes weak evidence."
      },
      {
        title: "Portfolio Pack",
        owner: "Submission Packager",
        deliverable: "README, Devpost pitch, demo script, screenshots checklist, and judge Q&A.",
        proof: "A complete export can be pasted into the hackathon submission."
      }
    ],
    evidence: [
      {
        id: "repo",
        label: "Repository Proof",
        status: "ready",
        detail: "Implementation, commands, architecture notes, and verification logs prove the product exists.",
        validatorRule: "Must include public GitHub link, setup commands, and at least one reproducible build gate.",
        proofSignals: ["repo", "github", "build", "lint", "api", "route", "architecture"],
        minimumSignalMatches: 3
      },
      {
        id: "demo",
        label: "Demo Proof",
        status: "ready",
        detail: "A short scenario shows mission creation, validation, risk review, strategy, and export.",
        validatorRule: "Must show a full path from input to proof pack in under three minutes.",
        proofSignals: ["demo", "video", "screenshot", "mission", "proof", "strategy", "export"],
        minimumSignalMatches: 3
      },
      {
        id: "reflection",
        label: "Reflection Proof",
        status: "needs-proof",
        detail: "Learner explains decisions, AI usage, limitations, and manual contributions.",
        validatorRule: "Must state what AI helped with and what the student actually understood and changed.",
        proofSignals: ["chose", "decision", "implemented", "limitation", "fallback", "changed", "understood"],
        minimumSignalMatches: 2
      },
      {
        id: "evaluation",
        label: "Evaluation Proof",
        status: "ready",
        detail: "Rubric scores map to FutureAI judging criteria and product-specific acceptance tests.",
        validatorRule: "Must show the official 30/25/20/15/10 criteria and how the project addresses each.",
        proofSignals: ["futureai", "criteria", "score", "rubric", "devpost", "acceptance"],
        minimumSignalMatches: 3
      },
      {
        id: "integrity",
        label: "Integrity Proof",
        status: "risk",
        detail: "Unsupported claims and missing artifacts are blocked from the final submission pack.",
        validatorRule: "Must not claim traction, certification, production readiness, or verified outcomes without evidence.",
        proofSignals: ["risk", "plagiarism", "unsupported", "claim", "artifact", "fake", "evidence"],
        minimumSignalMatches: 3
      }
    ],
    agents: [
      {
        agent: "Mission Architect",
        output: "Converts the learner goal into a bounded, testable project mission.",
        guardrail: "No open-ended advice without acceptance criteria."
      },
      {
        agent: "Mentor",
        output: "Suggests next actions, critiques drafts, and asks targeted questions.",
        guardrail: "Avoids dumping finished answers when a hint is enough."
      },
      {
        agent: "Evidence Validator",
        output: "Links claims to proof nodes and highlights missing artifacts.",
        guardrail: "Every high-value claim needs a source, file, demo, or test."
      },
      {
        agent: "Integrity Reviewer",
        output: "Finds hallucinated claims, privacy issues, and vague outcomes.",
        guardrail: "Marks weak claims as unverified instead of polishing them."
      },
      {
        agent: "Portfolio Packager",
        output: "Creates Devpost copy, README sections, demo beats, screenshots, and judge Q&A.",
        guardrail: "Keeps the story tied to working product evidence."
      }
    ],
    criteria,
    risks: [
      "If judges see only a planner, the demo must emphasize proof validation and rule gates.",
      "If model credentials fail, deterministic mode keeps the full workflow demonstrable.",
      "If the education market feels crowded, position the product as proof infrastructure, not a tutor.",
      "If scope grows, keep the submitted demo to one complete mission from intake to export.",
      "If custom rules change again, refresh the rules gate before final Devpost submission."
    ],
    pitch:
      "SkillProof AI solves the trust gap created by AI-assisted learning. It helps students use AI productively while producing evidence teachers, employers, and hackathon judges can inspect.",
    demoTimeline: [
      "0:00 - State the problem: AI makes answers cheap, proof is missing.",
      "0:15 - Enter the learner goal and generate the mission.",
      "0:35 - Show milestones, specialist agents, and guardrails.",
      "0:55 - Open the proof lab and fill one missing evidence node.",
      "1:15 - Show the FutureAI criteria score forecast and rule gates.",
      "1:35 - Open strategy: architecture, monetization, and judge Q&A.",
      "1:55 - Export README, Devpost pitch, screenshots checklist, and Q&A.",
      "2:15 - Open the submission console and show local-ready versus external gates.",
      "2:35 - Close on the thesis: verified capability beats generated answers."
    ],
    exportChecklist: [
      "GitHub repository with build instructions and architecture notes.",
      "Demo video under three minutes showing the full mission-to-proof flow.",
      "Screenshots of mission, proof lab, strategy, risk review, and export pack.",
      "Judge-facing submission console and readiness JSON for local-ready / external-gate truth.",
      "Devpost description that names the trust gap and proof-first solution.",
      "Team information proving eligible student participation and team size 1-4.",
      "Optional live deployment with deterministic fallback mode enabled."
    ],
    architecture: [
      {
        layer: "Experience",
        stack: "Next.js, React, TypeScript, responsive dashboard UI",
        reason: "Fast to ship, easy to deploy, and readable for judges during a live demo."
      },
      {
        layer: "Agent Kernel",
        stack: "Mission, mentor, validator, integrity, and packager agents",
        reason: "Shows real multi-step automation instead of a single chatbot response."
      },
      {
        layer: "Proof Engine",
        stack: "Evidence graph, rubric scoring, rule gates, and export validators",
        reason: "Turns vague learning claims into inspectable evidence."
      },
      {
        layer: "Model Adapter",
        stack: "OpenAI-compatible API with deterministic fallback",
        reason: "Keeps the demo reliable while allowing model-assisted generation when credentials exist."
      },
      {
        layer: "Production Path",
        stack: "Supabase/Postgres, auth, object storage, LMS/GitHub integrations",
        reason: "Clear path from hackathon MVP to school and bootcamp pilots."
      }
    ],
    businessModel: [
      {
        segment: "Students and hackathon teams",
        offer: "Free individual proof packs and portfolio exports.",
        monetization: "Free acquisition layer; paid premium exports and team workspaces later."
      },
      {
        segment: "Bootcamps and cohort programs",
        offer: "Cohort dashboard with rubric templates and evidence review queues.",
        monetization: "Per-seat or per-cohort SaaS pricing."
      },
      {
        segment: "Universities and career centers",
        offer: "Institution-controlled proof workflows with policy and integrity settings.",
        monetization: "Annual institutional license after pilots."
      },
      {
        segment: "Employers and scholarship programs",
        offer: "Candidate proof packets mapped to role or award criteria.",
        monetization: "Assessment workflow licensing, not resale of student data."
      }
    ],
    trackStrategy: [
      {
        track: "Education AI",
        reason: "The core user is a learner who needs proof of applied mastery, not another answer generator.",
        demoProof: "Mission, Proof, and Export tabs show a complete learning-to-evidence loop."
      },
      {
        track: "AI Agents & Automation",
        reason: "The product coordinates specialist agents with explicit guardrails and artifact outputs.",
        demoProof: "Mission architect, mentor, validator, integrity reviewer, and packager roles are visible in the workflow."
      },
      {
        track: "Productivity AI",
        reason: "It compresses the work of turning learning into a portfolio, rubric review, and Devpost package.",
        demoProof: "The Export tab and submission console reduce the final handoff to judge-ready assets."
      },
      {
        track: "Open Innovation",
        reason: "It addresses a broad trust gap created by AI-assisted education and hiring.",
        demoProof: "Readiness JSON and rule gates make the proof layer inspectable instead of opaque."
      }
    ],
    submissionAssets: [
      {
        label: "Working product demo",
        status: "ready-local",
        path: "/",
        use: "Main judge walkthrough from goal intake to proof pack export."
      },
      {
        label: "Judge submission console",
        status: "ready-local",
        path: "/submission",
        use: "Single-screen truth surface for value, criteria fit, assets, and external gates."
      },
      {
        label: "Contest truth API",
        status: "ready-local",
        path: "/api/contest-truth",
        use: "Machine-readable source for rules, deadline, tracks, criteria, and required fields."
      },
      {
        label: "Readiness API",
        status: "ready-local",
        path: "/api/readiness",
        use: "Honest local-ready versus external-no-go status for final submission discipline."
      },
      {
        label: "Pitch deck export",
        status: "optional-ready",
        path: "docs/pitch-deck/skillproof-ai-pitch-deck.pdf",
        use: "Optional Devpost deck and backup for judges who prefer slide format."
      },
      {
        label: "Demo video draft",
        status: "ready-local",
        path: "docs/demo-video/skillproof-demo-subtitled.mp4",
        use: "Local MP4 draft with subtitles; final upload still needs review and public links."
      },
      {
        label: "Public GitHub URL",
        status: "external-needed",
        path: "Devpost field",
        use: "Required by FutureAI; must be created and pushed before final submission."
      },
      {
        label: "Final uploaded demo video URL",
        status: "external-needed",
        path: "Devpost field",
        use: "Required by FutureAI; must be watched end to end after upload."
      }
    ],
    judgeSignals: [
      {
        signal: "Non-obvious education angle",
        evidence: "The demo sells proof of capability, not tutoring or generated homework.",
        whyItMatters: "This protects the idea from the crowded AI tutor pattern and scores on Innovation."
      },
      {
        signal: "Real technical surface",
        evidence: "Evidence graph, validation API, readiness API, contest truth contract, and export pipeline.",
        whyItMatters: "Judges can inspect architecture and automation rather than only a prompt wrapper."
      },
      {
        signal: "Submission discipline",
        evidence: "Local-ready and external-no-go are separated in the app and pre-submit audit.",
        whyItMatters: "It avoids overclaiming and makes the project look more mature under questioning."
      },
      {
        signal: "Fast judge comprehension",
        evidence: "A two-minute demo arc maps every screen to the official 30/25/20/15/10 rubric.",
        whyItMatters: "Presentation is only 10%, but clarity also improves perceived impact and feasibility."
      }
    ],
    judgeQuestions: [
      {
        question: "Why is this not just another AI tutor?",
        answer:
          "The product does not optimize for answers. It optimizes for evidence: mission scope, proof nodes, validation rules, integrity flags, and exportable artifacts."
      },
      {
        question: "What is technically complex here?",
        answer:
          "The complexity is in orchestrating specialist agents with guardrails, maintaining an evidence graph, mapping proof to official criteria, and keeping the demo reliable through fallback execution."
      },
      {
        question: "How do you prevent plagiarism?",
        answer:
          "The system asks for process evidence, repository proof, reflection, and risk review. Unsupported claims are marked, not polished into the final pack."
      },
      {
        question: "Who would pay for this?",
        answer:
          "Individuals can use a free proof-pack workflow; bootcamps, universities, career centers, and scholarship programs pay for cohort validation and policy-controlled review."
      },
      {
        question: "What is the next technical step?",
        answer:
          "Add GitHub import, artifact storage, rubric templates, and a model-backed validator that compares claims to actual files, commits, and demo evidence."
      }
    ],
    devpostFields: [
      {
        field: "Project title",
        value: "SkillProof AI"
      },
      {
        field: "Tagline",
        value: "AI learning should produce proof, not just answers."
      },
      {
        field: "What it does",
        value:
          "SkillProof AI turns a learning goal into a project mission, guides the learner, validates evidence, flags weak claims, and exports a hackathon-ready proof pack."
      },
      {
        field: "How we built it",
        value:
          "Next.js, React, TypeScript, a deterministic agent kernel, an evidence graph, official FutureAI criteria scoring, and an optional OpenAI-compatible model adapter."
      },
      {
        field: "What makes it different",
        value:
          "Most AI education tools generate answers. SkillProof AI generates inspectable proof that a student can apply knowledge."
      },
      {
        field: "What's next",
        value:
          "GitHub evidence import, LMS integrations, cohort dashboards, rubric marketplace, and privacy-preserving institutional pilots."
      }
    ],
    submissionRules: [
      {
        label: "Student eligibility",
        status: "needs-action",
        detail: "Final submitter must be currently enrolled in a recognized educational institution."
      },
      {
        label: "Team size",
        status: "covered",
        detail: `Rules allow ${contestTruth.team.minSize}-${contestTruth.team.maxSize} participants; keep team info explicit in Devpost.`
      },
      {
        label: "Hackathon-period work",
        status: "covered",
        detail: "Repository should clearly show work built during the hackathon period."
      },
      {
        label: "Working demo",
        status: "covered",
        detail: "Local MVP is functional; add deployment or video before final submission."
      },
      {
        label: "Open-source libraries and APIs",
        status: "covered",
        detail: "Allowed by current contest-truth contract; document used libraries and optional API mode."
      },
      {
        label: "Plagiarism disqualification",
        status: "watch",
        detail: "Do not copy competitor assets or claims; keep provenance in README and demo."
      }
    ],
    generatedBy: "deterministic"
  };
}

export function totalTargetScore(items = criteria) {
  return items.reduce((sum, item) => sum + item.target, 0);
}

export function evaluateProofCoverage(
  evidence: EvidenceNode[],
  proofInputs: Record<string, string>
): ProofCoverage {
  const completed = evidence.filter((node) => (proofInputs[node.id] || "").trim().length >= 24).length;
  const blockerCount = evidence.filter(
    (node) => node.status !== "ready" && (proofInputs[node.id] || "").trim().length < 24
  ).length;

  return {
    completed,
    total: evidence.length,
    score: Math.round((completed / evidence.length) * 100),
    blockerCount
  };
}

export function validateProofPack(
  evidence: EvidenceNode[],
  proofInputs: Record<string, string>
): ProofValidationReport {
  const readiness = evaluateProofCoverage(evidence, proofInputs);
  const items = evidence.map((node) => {
    const proof = (proofInputs[node.id] || "").trim();
    const hasProof = proof.length >= 24;
    const normalizedProof = proof.toLowerCase();
    const matchedSignals = node.proofSignals.filter((signal) =>
      normalizedProof.includes(signal.toLowerCase())
    );
    const missingSignals = node.proofSignals.filter((signal) => !matchedSignals.includes(signal));
    const hasSpecificSignals = matchedSignals.length >= node.minimumSignalMatches;

    if (!hasProof) {
      return {
        id: node.id,
        label: node.label,
        status: node.status === "ready" ? "warn" : "fail",
        finding: `${node.label} is missing a concrete proof note.`,
        matchedSignals,
        missingSignals
      } satisfies ProofValidationItem;
    }

    if (!hasSpecificSignals) {
      return {
        id: node.id,
        label: node.label,
        status: "warn",
        finding: `${node.label} found ${matchedSignals.length}/${node.minimumSignalMatches} required proof signals. Add inspectable evidence for ${missingSignals.slice(0, 3).join(", ")}.`,
        matchedSignals,
        missingSignals
      } satisfies ProofValidationItem;
    }

    return {
      id: node.id,
      label: node.label,
      status: "pass",
      finding: `${node.label} passes with ${matchedSignals.length} matched proof signals: ${matchedSignals.join(", ")}.`,
      matchedSignals,
      missingSignals
    } satisfies ProofValidationItem;
  });

  const failCount = items.filter((item) => item.status === "fail").length;
  const warnCount = items.filter((item) => item.status === "warn").length;
  const passCount = items.filter((item) => item.status === "pass").length;
  const integrityScore = Math.round((passCount / items.length) * 100 - warnCount * 4);

  const nextActions = [
    failCount > 0 ? "Fill every failed proof node before recording the final demo." : "",
    warnCount > 0 ? "Replace vague proof notes with file paths, commands, screenshots, or clear decisions." : "",
    "Before Devpost submission, attach public GitHub, reviewed video, screenshots, and team eligibility details."
  ].filter(Boolean);

  return {
    readiness,
    integrityScore: Math.max(0, integrityScore),
    status: failCount > 0 ? "blocked" : warnCount > 0 ? "needs-review" : "submission-ready",
    items,
    nextActions
  };
}

export function buildReadinessReport(): ReadinessReport {
  const localGates: ReadinessGate[] = [
    {
      id: "rules",
      label: "Rules and criteria",
      status: "verified",
      proof: "FutureAI rules, timeline, eligibility, submission requirements, and 30/25/20/15/10 rubric are mapped in the strategy and app.",
      next: "Refresh Devpost immediately before final submission."
    },
    {
      id: "mvp",
      label: "Working MVP",
      status: "verified",
      proof: "Next.js app runs the Mission, Proof, Strategy, Export, proof validation, and deck routes without external credentials.",
      next: "Use deterministic mode for the live demo unless model credentials are already stable."
    },
    {
      id: "proof-validation",
      label: "Proof validation",
      status: "verified",
      proof: "Server-side validation produces pass/warn/fail findings and an integrity score for repository, demo, reflection, evaluation, and integrity proof nodes.",
      next: "Attach real public GitHub and final video URLs after publication."
    },
    {
      id: "assets",
      label: "Submission assets",
      status: "verified",
      proof: "Screenshots, pitch deck export, draft demo video, research ledger, strategy, and Devpost copy are prepared locally.",
      next: "Record the final narrated video after the public URL is known."
    },
    {
      id: "qa",
      label: "Mechanical QA",
      status: "verified",
      proof: "Local gates cover lint, production build, npm audit, screenshots, deck export, demo-video capture, and pre-submit audit.",
      next: "Run the same commands again after every public-link edit."
    }
  ];

  const externalGates: ReadinessGate[] = [
    {
      id: "eligibility",
      label: "Student eligibility",
      status: "external",
      proof: "FutureAI requires currently enrolled student participation.",
      next: "Final submitter must confirm recognized educational institution enrollment."
    },
    {
      id: "github",
      label: "Public GitHub",
      status: "external",
      proof: "Code is prepared locally with MIT license and CI, but public repository publication is not performed by the local audit.",
      next: "Create the public repository, make the first commit with real author identity, push, and add the link to Devpost."
    },
    {
      id: "deployment",
      label: "Live demo link",
      status: "external",
      proof: "Live demo link is optional, but judges benefit from a public working URL.",
      next: "Deploy after approval or explicitly submit without an optional live link."
    },
    {
      id: "final-video",
      label: "Final reviewed demo video",
      status: "external",
      proof: "A local draft capture exists; the final public video must show the published repo/demo links and be watched end to end.",
      next: "Record, review, and upload the final video before Devpost submission."
    },
    {
      id: "devpost-refresh",
      label: "Final Devpost refresh",
      status: "watch",
      proof: `${contestTruth.publicState.projectGallery}; participant count is ${contestTruth.publicState.participantCount}.`,
      next: "Refresh overview, rules, and gallery immediately before clicking submit."
    }
  ];

  return {
    localPackageStatus: "local-ready",
    externalSubmissionStatus: "external-no-go",
    checkedForDate: "2026-06-03",
    localGates,
    externalGates,
    judgeSummary:
      "SkillProof AI is locally ready as a proof-first agentic education project; final submission must still clear student eligibility, public GitHub, final video, and last Devpost refresh."
  };
}

export function buildStrictJuryReview(
  pack = buildMissionPack(),
  readiness = buildReadinessReport()
): StrictJuryReview {
  const localMeritScore = totalTargetScore(pack.criteria);
  const formalBlockerIds = new Set(["eligibility", "github", "final-video", "devpost-refresh"]);
  const formalBlockers = readiness.externalGates
    .filter((gate) => formalBlockerIds.has(gate.id))
    .map((gate) => `${gate.label}: ${gate.next}`);
  const strategicExternalGates = readiness.externalGates
    .filter((gate) => !formalBlockerIds.has(gate.id))
    .map((gate) => `${gate.label}: ${gate.next}`);
  const hasFormalBlockers = formalBlockers.length > 0;

  const criterionDetails: Record<
    string,
    Omit<JuryCriterionReview, "label" | "weight" | "localScore">
  > = {
    Innovation: {
      verdict: "strong",
      judgeValue: "Proof-first learning is a sharper angle than another answer-first tutor.",
      strictConcern:
        "The demo must keep showing evidence validation; otherwise judges may downgrade it to a planner.",
      nextMove: "Open Proof and Export before Strategy in the final video so validation is visible early.",
      evidence: ["Proof Lab", "node-specific proof signals", "Judge Packet", "contest truth contract"]
    },
    "Technical Complexity": {
      verdict: "strong",
      judgeValue:
        "Multi-agent mission flow, evidence graph, proof-signal validation, APIs, and deterministic fallback create a real system surface.",
      strictConcern:
        "The optional model path still needs public credentials or a clear fallback story; do not overclaim autonomous grading.",
      nextMove: "After public GitHub exists, point the video at validation API responses and reproducible QA commands.",
      evidence: ["/api/validate-proof", "/api/readiness", "/api/contest-truth", "pre-submit audit"]
    },
    "Real-world Impact": {
      verdict: "watch",
      judgeValue:
        "The trust gap in AI-assisted learning is real and easy for students, teachers, and employers to understand.",
      strictConcern:
        "Impact is currently argued from market logic, not user interviews or pilot data.",
      nextMove:
        "Frame the submitted scope as a student/hackathon proof workflow and avoid claims about institutional adoption.",
      evidence: ["research ledger", "business model", "Devpost copy", "submission risks"]
    },
    "UI/UX": {
      verdict: "strong",
      judgeValue:
        "The workflow is scannable: Mission, Proof, Strategy, Export, and a dedicated submission console.",
      strictConcern:
        "Dense panels can overwhelm if the video does not guide the viewer with a clear before/after arc.",
      nextMove: "Use the final video script to narrate one complete mission instead of touring every panel.",
      evidence: ["screenshots", "mobile overflow checks", "/submission", "Export Judge Packet"]
    },
    Presentation: {
      verdict: hasFormalBlockers ? "risk" : "strong",
      judgeValue:
        "Deck, screenshots, MP4 draft, Devpost copy, and Q&A are prepared as one coherent package.",
      strictConcern:
        "Required public GitHub and final uploaded demo video are not attached yet, so a real submission remains NO-GO.",
      nextMove: "Create public links, record the final reviewed video, then refresh Devpost rules before submit.",
      evidence: ["pitch deck export", "demo MP4 draft", "submission package", "readiness JSON"]
    }
  };

  const criterionReviews = pack.criteria.map((criterion) => ({
    label: criterion.label,
    weight: criterion.weight,
    localScore: criterion.target,
    ...(criterionDetails[criterion.label] ?? {
      verdict: "watch" as const,
      judgeValue: criterion.rationale,
      strictConcern: "No extra strict-jury detail has been mapped for this criterion.",
      nextMove: "Refresh the criterion map before final submission.",
      evidence: ["FutureAI rubric"]
    })
  }));

  return {
    mode: "strict-local-jury",
    checkedForDate: readiness.checkedForDate,
    localMeritScore,
    submittedNowScoreCeiling: hasFormalBlockers ? null : localMeritScore,
    submittedNowVerdict: hasFormalBlockers ? "local-ready-external-no-go" : "ready-to-submit",
    scoreCeilingReason: hasFormalBlockers
      ? "Not a valid final submission yet: required external proof is still missing, even though the local package is strong."
      : "All formal external blockers are cleared; score ceiling equals current local merit score.",
    criterionReviews,
    formalBlockers,
    strategicExternalGates,
    leverageMoves: [
      "Make the final video start with the trust gap, then show Proof Lab validation within the first minute.",
      "Use the public GitHub README as evidence, not just as a required link.",
      "Keep the live demo deterministic unless model credentials are stable and already tested.",
      "Do not claim plagiarism detection, adoption, revenue, or production readiness; claim proof gating and integrity review.",
      "Refresh Devpost overview, rules, and gallery immediately before final submission."
    ],
    redTeamQuestions: [
      {
        question: "Where is the public proof that this was built and can run?",
        answer:
          "The local package has reproducible build and QA gates; final answer requires attaching a public GitHub URL after the first commit and push."
      },
      {
        question: "Does the validator inspect real files and commits yet?",
        answer:
          "The MVP validates structured proof notes with node-specific signals. GitHub import and file-level claim checks are the next technical step, not a current claim."
      },
      {
        question: "Why should this win over a polished AI tutor?",
        answer:
          "Tutors generate explanations. SkillProof AI creates evidence that a learner can apply knowledge and packages that evidence for judges, teachers, and employers."
      },
      {
        question: "What would disqualify or weaken the submission?",
        answer:
          "Missing student eligibility, missing public GitHub, unreviewed demo video, copied claims, or pretending local-ready means final submitted."
      }
    ],
    evidenceStandard:
      "Treat local tests and generated artifacts as local proof only. Treat public GitHub, uploaded demo video, eligibility, and Devpost refresh as external proof that must be checked separately."
  };
}

export function buildSubmissionMarkdown(pack: MissionPack) {
  const fields = pack.devpostFields
    .map((field) => `## ${field.field}\n\n${field.value}`)
    .join("\n\n");
  const timeline = pack.demoTimeline.map((item) => `- ${item}`).join("\n");
  const checklist = pack.exportChecklist.map((item) => `- [ ] ${item}`).join("\n");
  const tracks = pack.trackStrategy
    .map((item) => `- ${item.track}: ${item.reason} Proof in demo: ${item.demoProof}`)
    .join("\n");
  const assets = pack.submissionAssets
    .map((item) => `- ${item.label} [${item.status}]: ${item.path} - ${item.use}`)
    .join("\n");
  const signals = pack.judgeSignals
    .map((item) => `- ${item.signal}: ${item.evidence} Why it matters: ${item.whyItMatters}`)
    .join("\n");
  const questions = pack.judgeQuestions
    .map((item) => `### ${item.question}\n\n${item.answer}`)
    .join("\n\n");

  return `# ${pack.devpostFields[0]?.value || "SkillProof AI"} Submission Pack

${pack.pitch}

${fields}

## Demo Timeline

${timeline}

## Submission Checklist

${checklist}

## Track Strategy

${tracks}

## Evidence Assets

${assets}

## Judge Signals

${signals}

## Judge Q&A

${questions}
`;
}
