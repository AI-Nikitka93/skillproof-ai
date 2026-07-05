import { buildMissionPack, totalTargetScore } from "@/lib/strategy";

const pack = buildMissionPack();
const score = totalTargetScore(pack.criteria);

const sources = [
  "FutureAI Devpost",
  "McKinsey AI Trust 2026",
  "Deloitte State of AI 2026",
  "Springer AI Literacy 2026",
  "edX Academic Integrity 2026"
];

export default function PitchDeck() {
  return (
    <main className="deck-shell">
      <section className="deck-slide title-slide">
        <p className="deck-eyebrow">FutureAI Global Hackathon 2026</p>
        <h1>SkillProof AI</h1>
        <p className="deck-subtitle">AI learning should produce proof, not just answers.</p>
        <div className="deck-meta">
          <span>Education AI</span>
          <span>AI Agents & Automation</span>
          <span>Productivity AI</span>
          <span>Open Innovation</span>
        </div>
      </section>

      <section className="deck-slide split-slide">
        <div>
          <p className="deck-eyebrow">Problem</p>
          <h2>Generated answers are abundant. Verified capability is scarce.</h2>
        </div>
        <div className="deck-proof-list">
          <p>Students can create polished outputs quickly, but judges, schools, and employers still need process evidence.</p>
          <p>AI literacy research highlights hallucinations, ethics, plagiarism, and critical evaluation as active obstacles.</p>
          <p>Academic integrity guidance is shifting from detection-only to observable reasoning, drafts, checkpoints, and reflections.</p>
        </div>
      </section>

      <section className="deck-slide">
        <p className="deck-eyebrow">Hackathon Fit</p>
        <h2>{score}/100 target fit against FutureAI criteria</h2>
        <div className="deck-criteria">
          {pack.criteria.map((item) => (
            <article key={item.label}>
              <strong>{item.label}</strong>
              <span>
                {item.target}/{item.weight}
              </span>
              <p>{item.rationale}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="deck-slide split-slide">
        <div>
          <p className="deck-eyebrow">Solution</p>
          <h2>SkillProof AI turns a learning goal into a verifiable mission.</h2>
        </div>
        <ol className="deck-flow">
          <li>Mission Architect scopes the project.</li>
          <li>Mentor Agent guides without replacing the learner.</li>
          <li>Evidence Validator links claims to artifacts.</li>
          <li>Integrity Reviewer blocks weak or unsupported claims.</li>
          <li>Portfolio Packager exports Devpost-ready proof.</li>
        </ol>
      </section>

      <section className="deck-slide">
        <p className="deck-eyebrow">Product</p>
        <h2>Proof Lab is the core wedge.</h2>
        <div className="deck-proof-grid">
          {pack.evidence.map((node) => (
            <article key={node.id}>
              <strong>{node.label}</strong>
              <p>{node.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="deck-slide">
        <p className="deck-eyebrow">Architecture</p>
        <h2>Controlled agents, auditable proof, reliable demo fallback.</h2>
        <div className="deck-stack">
          {pack.architecture.map((layer) => (
            <article key={layer.layer}>
              <strong>{layer.layer}</strong>
              <span>{layer.stack}</span>
              <p>{layer.reason}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="deck-slide split-slide">
        <div>
          <p className="deck-eyebrow">Business</p>
          <h2>Start with students. Expand into cohorts and institutions.</h2>
        </div>
        <div className="deck-proof-list">
          {pack.businessModel.map((item) => (
            <p key={item.segment}>
              <strong>{item.segment}:</strong> {item.monetization}
            </p>
          ))}
        </div>
      </section>

      <section className="deck-slide close-slide">
        <p className="deck-eyebrow">Why We Win</p>
        <h2>SkillProof AI is not a tutor. It is the trust layer for AI-assisted learning.</h2>
        <div className="deck-close-grid">
          <span>Non-obvious product angle</span>
          <span>Visible multi-agent workflow</span>
          <span>Rules and integrity gates</span>
          <span>Devpost-ready export path</span>
        </div>
        <p className="deck-sources">Sources: {sources.join(" · ")}</p>
      </section>
    </main>
  );
}

