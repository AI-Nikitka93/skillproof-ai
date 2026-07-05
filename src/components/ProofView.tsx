import { useMemo, useState, useEffect, forwardRef } from "react";
import { GitBranch, ShieldCheck, Scale, Loader2, CheckCircle2, ClipboardList, AlertTriangle } from "lucide-react";
import { MissionPack, evaluateProofCoverage, EvidenceStatus, ProofValidationReport } from "@/lib/strategy";
import { motion } from "framer-motion";
import { useAppStore } from "@/store/useAppStore";

const statusIcon: Record<EvidenceStatus, typeof CheckCircle2> = {
  ready: CheckCircle2,
  "needs-proof": ClipboardList,
  risk: AlertTriangle
};

const statusLabel: Record<EvidenceStatus, string> = {
  ready: "Ready",
  "needs-proof": "Needs proof",
  risk: "Risk"
};

const ruleLabel = {
  covered: "Covered",
  "needs-action": "Needs action",
  watch: "Watch"
};

function ValidationSequence() {
  const [logs, setLogs] = useState<string[]>([]);
  useEffect(() => {
    const messages = [
      "System: Initializing validation sequence...",
      "Validator: Parsing GitHub payload...",
      "System: Scanning for structural patterns...",
      "Validator: Cross-referencing against rules engine...",
      "System: Validating proof signals...",
      "System: Finalizing integrity score..."
    ];
    let i = 0;
    const interval = setInterval(() => {
      if (i < messages.length) {
        setLogs(prev => [...prev, messages[i]]);
        i++;
      } else {
        clearInterval(interval);
      }
    }, 400);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ background: '#16201f', color: '#4ade80', padding: '16px', borderRadius: '8px', margin: '16px 0', fontFamily: 'monospace', fontSize: '13px', border: '1px solid #17745d', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}>
      <p style={{ margin: '0 0 12px', color: '#65706c', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '11px' }}>-- VALIDATION SEQUENCE --</p>
      {logs.map((log, idx) => (
        <div key={idx} style={{ margin: '6px 0', opacity: 0.9 }}>{'>'} {log}</div>
      ))}
      <div style={{ display: 'inline-block', marginTop: '8px', color: '#17745d', animation: 'spin 1s linear infinite' }}>⠋</div>
    </div>
  );
}

export const ProofView = forwardRef<HTMLElement, { pack: MissionPack; goal: string }>(({ pack, goal }, ref) => {
  const { proofInputs, setProofInput, validationReport, setValidationReport } = useAppStore();
  const [isValidating, setIsValidating] = useState(false);

  const proofCoverage = useMemo(
    () => evaluateProofCoverage(pack.evidence, proofInputs),
    [pack.evidence, proofInputs]
  );

  async function runProofValidation() {
    setIsValidating(true);
    try {
      const response = await fetch("/api/validate-proof", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ goal, proofInputs })
      });
      setValidationReport((await response.json()) as ProofValidationReport);
    } catch (e) {
      console.error(e);
    } finally {
      setIsValidating(false);
    }
  }

  return (
    <motion.section 
      ref={ref}
      className="content-grid"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
    >
      <div className="workspace-panel wide-panel">
        <div className="section-heading">
          <GitBranch size={20} aria-hidden="true" />
          <div>
            <p className="eyebrow">Proof Lab</p>
            <h2>{proofCoverage.score}% evidence readiness</h2>
          </div>
        </div>
        <div className="proof-score">
          <meter max={proofCoverage.total} value={proofCoverage.completed} />
          <span>
            {proofCoverage.completed}/{proofCoverage.total} proof nodes complete ·{" "}
            {proofCoverage.blockerCount} blockers
          </span>
        </div>
        <button className="secondary-button" onClick={runProofValidation} disabled={isValidating}>
          {isValidating ? <Loader2 className="spin" size={18} /> : <ShieldCheck size={18} />}
          <span>{isValidating ? "Validating" : "Run validation"}</span>
        </button>
        {isValidating && <ValidationSequence />}
        <div className="evidence-grid">
          {pack.evidence.map((node) => {
            const Icon = statusIcon[node.status];
            const hasProof = (proofInputs[node.id] || "").trim().length >= 24;
            return (
              <article className={`evidence-card ${node.status}`} key={node.id}>
                <div>
                  <Icon size={20} aria-hidden="true" />
                  <span>{hasProof ? "Proof attached" : statusLabel[node.status]}</span>
                </div>
                <h3>{node.label}</h3>
                <p>{node.detail}</p>
                <small>{node.validatorRule}</small>
                <textarea
                  className="proof-input"
                  value={proofInputs[node.id] || ""}
                  onChange={(event) => setProofInput(node.id, event.target.value)}
                  rows={4}
                  aria-label={`${node.label} proof note`}
                />
              </article>
            );
          })}
        </div>
      </div>

      <div className="workspace-panel">
        <div className="section-heading">
          <ShieldCheck size={20} aria-hidden="true" />
          <div>
            <p className="eyebrow">Validation Report</p>
            <h2>{validationReport ? validationReport.status : "Not run yet"}</h2>
          </div>
        </div>
        {validationReport ? (
          <div className="validation-report">
            <div className="validation-score">
              <strong>{validationReport.integrityScore}/100</strong>
              <span>integrity score</span>
            </div>
            {validationReport.items.map((item) => (
              <article className={`validation-row ${item.status}`} key={item.id}>
                <strong>{item.label}</strong>
                <span>{item.status}</span>
                <p>{item.finding}</p>
                <small>
                  Matched: {item.matchedSignals.length ? item.matchedSignals.join(", ") : "none"}
                  {item.missingSignals.length ? ` · Missing: ${item.missingSignals.join(", ")}` : ""}
                </small>
              </article>
            ))}
            <ul>
              {validationReport.nextActions.map((action) => (
                <li key={action}>{action}</li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="empty-note">Run validation after proof notes change. This checks GitHub links or codebase validity.</p>
        )}
      </div>

      <div className="workspace-panel">
        <div className="section-heading">
          <Scale size={20} aria-hidden="true" />
          <div>
            <p className="eyebrow">Rules Gate</p>
            <h2>Submission constraints</h2>
          </div>
        </div>
        <div className="rule-list">
          {pack.submissionRules.map((rule) => (
            <article className={`rule-row ${rule.status}`} key={rule.label}>
              <strong>{rule.label}</strong>
              <span>{ruleLabel[rule.status]}</span>
              <p>{rule.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </motion.section>
  );
});

ProofView.displayName = "ProofView";
