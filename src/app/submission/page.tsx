import {
  BadgeCheck,
  CheckCircle2,
  ExternalLink,
  FileText,
  GitBranch,
  Gauge,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Trophy
} from "lucide-react";
import Link from "next/link";
import { contestTruth } from "@/lib/contestTruth";
import {
  buildMissionPack,
  buildReadinessReport,
  buildStrictJuryReview,
  defaultGoal,
  defaultProofInputs,
  totalTargetScore,
  validateProofPack
} from "@/lib/strategy";
import artifactAudit from "@/data/artifact-audit-snapshot.json";

const reflectionProof =
  "I chose the proof-first architecture, implemented the rubric adapter, validation API, fallback model path, and can explain the current limitations.";

export default function SubmissionPage() {
  const pack = buildMissionPack(defaultGoal);
  const readiness = buildReadinessReport();
  const validation = validateProofPack(pack.evidence, {
    ...defaultProofInputs,
    reflection: reflectionProof
  });
  const jury = buildStrictJuryReview(pack, readiness);
  const totalScore = totalTargetScore(pack.criteria);

  return (
    <main className="submission-shell">
      <section className="submission-hero">
        <div>
          <p className="eyebrow">Judge Submission Console</p>
          <h1>SkillProof AI</h1>
          <p>
            A proof-first agentic learning lab for FutureAI Global Hackathon 2026. It turns
            a student goal into a guided mission, validates evidence, blocks weak claims,
            and exports a portfolio-ready proof pack.
          </p>
          <div className="submission-actions" aria-label="Project routes">
            <Link href="/">
              <ExternalLink size={17} aria-hidden="true" />
              Product demo
            </Link>
            <Link href="/deck">
              <FileText size={17} aria-hidden="true" />
              Pitch deck
            </Link>
            <a href="/api/readiness">
              <ShieldCheck size={17} aria-hidden="true" />
              Readiness JSON
            </a>
            <a href="/api/contest-truth">
              <Scale size={17} aria-hidden="true" />
              Contest truth
            </a>
            <a href="/api/jury-review">
              <Gauge size={17} aria-hidden="true" />
              Jury JSON
            </a>
            <a href="/api/artifact-audit">
              <BadgeCheck size={17} aria-hidden="true" />
              Artifact JSON
            </a>
          </div>
        </div>
        <aside className="submission-status-card" aria-label="Readiness status">
          <Trophy size={28} aria-hidden="true" />
          <p className="eyebrow">Current Truth</p>
          <strong>{readiness.localPackageStatus}</strong>
          <span>External submission: {readiness.externalSubmissionStatus}</span>
          <small>{readiness.judgeSummary}</small>
        </aside>
      </section>

      <section className="submission-metrics" aria-label="Judge fit metrics">
        <article>
          <strong>{totalScore}/100</strong>
          <span>target judge fit</span>
        </article>
        <article>
          <strong>{validation.integrityScore}/100</strong>
          <span>proof integrity</span>
        </article>
        <article>
          <strong>5</strong>
          <span>specialist agents</span>
        </article>
        <article>
          <strong>4</strong>
          <span>track fit lanes</span>
        </article>
      </section>

      <section className="submission-grid">
        <div className="submission-panel wide-panel">
          <div className="section-heading">
            <Scale size={20} aria-hidden="true" />
            <div>
              <p className="eyebrow">Track Strategy</p>
              <h2>One product, four defensible judging lanes</h2>
            </div>
          </div>
          <div className="track-strategy-list">
            {pack.trackStrategy.map((item) => (
              <article key={item.track}>
                <strong>{item.track}</strong>
                <p>{item.reason}</p>
                <small>{item.demoProof}</small>
              </article>
            ))}
          </div>
        </div>

        <div className="submission-panel">
          <div className="section-heading">
            <FileText size={20} aria-hidden="true" />
            <div>
              <p className="eyebrow">Devpost Requirements</p>
              <h2>Required fields first</h2>
            </div>
          </div>
          <div className="requirements-list">
            {contestTruth.submissionRequirements.map((item) => (
              <span key={item}>{item}</span>
            ))}
            {contestTruth.optionalSubmissionItems.map((item) => (
              <span className="optional" key={item}>
                Optional: {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="submission-grid">
        <div className="submission-panel wide-panel">
          <div className="section-heading">
            <BadgeCheck size={20} aria-hidden="true" />
            <div>
              <p className="eyebrow">Why This Can Win</p>
              <h2>Generated answers are abundant. Verified capability is scarce.</h2>
            </div>
          </div>
          <div className="submission-proof-grid">
            {pack.criteria.map((criterion) => (
              <article key={criterion.label}>
                <strong>{criterion.label}</strong>
                <span>
                  {criterion.target}/{criterion.weight}
                </span>
                <p>{criterion.rationale}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="submission-panel">
          <div className="section-heading">
            <GitBranch size={20} aria-hidden="true" />
            <div>
              <p className="eyebrow">Demo Arc</p>
              <h2>Under three minutes</h2>
            </div>
          </div>
          <ol className="submission-list">
            {pack.demoTimeline.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </div>
      </section>

      <section className="submission-grid">
        <div className="submission-panel wide-panel">
          <div className="section-heading">
            <Gauge size={20} aria-hidden="true" />
            <div>
              <p className="eyebrow">Strict Jury Stress Test</p>
              <h2>Strong local package, not a final submission yet</h2>
            </div>
          </div>
          <div className="jury-verdict">
            <article>
              <strong>{jury.localMeritScore}/100</strong>
              <span>local merit score</span>
            </article>
            <article className="no-go">
              <strong>{jury.submittedNowVerdict}</strong>
              <span>{jury.scoreCeilingReason}</span>
            </article>
          </div>
          <div className="jury-criteria-list">
            {jury.criterionReviews.map((item) => (
              <article className={item.verdict} key={item.label}>
                <div>
                  <strong>{item.label}</strong>
                  <span>
                    {item.localScore}/{item.weight}
                  </span>
                </div>
                <p>{item.judgeValue}</p>
                <small>{item.strictConcern}</small>
              </article>
            ))}
          </div>
        </div>

        <div className="submission-panel">
          <div className="section-heading">
            <ShieldAlert size={20} aria-hidden="true" />
            <div>
              <p className="eyebrow">Win Leverage</p>
              <h2>Do next, in order</h2>
            </div>
          </div>
          <ol className="submission-list">
            {jury.leverageMoves.slice(0, 5).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </div>
      </section>

      <section className="submission-grid">
        <div className="submission-panel wide-panel">
          <div className="section-heading">
            <BadgeCheck size={20} aria-hidden="true" />
            <div>
              <p className="eyebrow">Artifact Evidence Audit</p>
              <h2>Real files, scripts, screenshots, and video metadata</h2>
            </div>
          </div>
          <div className="artifact-audit-summary">
            <article>
              <strong>{artifactAudit.score}/100</strong>
              <span>artifact evidence score</span>
            </article>
            <article>
              <strong>{artifactAudit.status}</strong>
              <span>
                {artifactAudit.passCount} pass, {artifactAudit.warnCount} warn, {artifactAudit.failCount} fail
              </span>
            </article>
            <article>
              <strong>MP4 checked</strong>
              <span>
                {artifactAudit.demoVideo.videoCodec || "no video"} /{" "}
                {artifactAudit.demoVideo.audioCodec || "no audio"} /{" "}
                {artifactAudit.demoVideo.subtitleCodec || "no subtitles"}
              </span>
            </article>
          </div>
          <div className="artifact-audit-grid">
            {artifactAudit.items.map((auditItem) => (
              <article className={auditItem.status} key={auditItem.id}>
                <div>
                  <strong>{auditItem.label}</strong>
                  <span>{auditItem.status}</span>
                </div>
                <p>{auditItem.evidence}</p>
                <small>{auditItem.next}</small>
              </article>
            ))}
          </div>
        </div>

        <div className="submission-panel">
          <div className="section-heading">
            <ShieldAlert size={20} aria-hidden="true" />
            <div>
              <p className="eyebrow">Audit Boundary</p>
              <h2>Still not public proof</h2>
            </div>
          </div>
          <ul className="boundary-list">
            {artifactAudit.externalBoundary.map((boundary) => (
              <li key={boundary}>{boundary}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="submission-grid">
        <div className="submission-panel">
          <div className="section-heading">
            <ShieldCheck size={20} aria-hidden="true" />
            <div>
              <p className="eyebrow">Local GO Gates</p>
              <h2>Verified locally</h2>
            </div>
          </div>
          <div className="gate-list">
            {readiness.localGates.map((gate) => (
              <article className="gate-row verified" key={gate.id}>
                <CheckCircle2 size={18} aria-hidden="true" />
                <div>
                  <strong>{gate.label}</strong>
                  <p>{gate.proof}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="submission-panel">
          <div className="section-heading">
            <ShieldAlert size={20} aria-hidden="true" />
            <div>
              <p className="eyebrow">External NO-GO Gates</p>
              <h2>Do not fake these</h2>
            </div>
          </div>
          <div className="gate-list">
            {readiness.externalGates.map((gate) => (
              <article className={`gate-row ${gate.status}`} key={gate.id}>
                <ShieldAlert size={18} aria-hidden="true" />
                <div>
                  <strong>{gate.label}</strong>
                  <p>{gate.next}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="submission-grid">
        <div className="submission-panel wide-panel">
          <div className="section-heading">
            <ShieldCheck size={20} aria-hidden="true" />
            <div>
              <p className="eyebrow">Evidence Asset Map</p>
              <h2>What a judge can inspect</h2>
            </div>
          </div>
          <div className="asset-map">
            {pack.submissionAssets.map((asset) => (
              <article className={asset.status} key={asset.label}>
                <div>
                  <strong>{asset.label}</strong>
                  <span>{asset.status}</span>
                </div>
                <p>{asset.use}</p>
                <small>{asset.path}</small>
              </article>
            ))}
          </div>
        </div>

        <div className="submission-panel">
          <div className="section-heading">
            <Trophy size={20} aria-hidden="true" />
            <div>
              <p className="eyebrow">Judge Signals</p>
              <h2>Why it feels mature</h2>
            </div>
          </div>
          <div className="judge-signal-list">
            {pack.judgeSignals.map((item) => (
              <article key={item.signal}>
                <strong>{item.signal}</strong>
                <p>{item.evidence}</p>
                <small>{item.whyItMatters}</small>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="submission-grid">
        <div className="submission-panel wide-panel">
          <div className="section-heading">
            <FileText size={20} aria-hidden="true" />
            <div>
              <p className="eyebrow">Devpost Copy</p>
              <h2>Paste-ready fields</h2>
            </div>
          </div>
          <div className="devpost-fields">
            {pack.devpostFields.map((field) => (
              <article key={field.field}>
                <strong>{field.field}</strong>
                <p>{field.value}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="submission-panel">
          <div className="section-heading">
            <Trophy size={20} aria-hidden="true" />
            <div>
              <p className="eyebrow">Judge Questions</p>
              <h2>Sharp answers</h2>
            </div>
          </div>
          <div className="qa-list">
            {pack.judgeQuestions.slice(0, 3).map((item) => (
              <article key={item.question}>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
