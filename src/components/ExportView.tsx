import { useState, useRef, useEffect, forwardRef } from "react";
import { BadgeCheck, ClipboardList, Copy, Download, Trophy, CheckCircle2, CloudUpload } from "lucide-react";
import { MissionPack, buildSubmissionMarkdown } from "@/lib/strategy";
import { motion } from "framer-motion";

export const ExportView = forwardRef<HTMLElement, { pack: MissionPack }>(({ pack }, ref) => {
  const [copyState, setCopyState] = useState("Copy pack");
  const [showExportText, setShowExportText] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [publishId, setPublishId] = useState<string | null>(null);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  async function copySubmissionPack() {
    const markdown = buildSubmissionMarkdown(pack);
    try {
      await navigator.clipboard.writeText(markdown);
      setCopyState("Copied");
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
      timeoutRef.current = window.setTimeout(() => setCopyState("Copy pack"), 1400);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = markdown;
      textarea.setAttribute("readonly", "true");
      textarea.style.position = "fixed";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand("copy");
      document.body.removeChild(textarea);
      if (!copied) {
        setShowExportText(true);
      }
      setCopyState(copied ? "Copied" : "Pack shown");
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
      timeoutRef.current = window.setTimeout(() => setCopyState("Copy pack"), 1400);
    }
  }

  function downloadSubmissionPack() {
    const markdown = buildSubmissionMarkdown(pack);
    const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "skillproof-ai-submission-pack.md";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  async function publishToDb() {
    setIsPublishing(true);
    try {
      // Fetch inputs from localStorage if possible (ProofView sets them)
      const inputs = JSON.parse(localStorage.getItem("sp_proof_inputs") || "{}");
      const report = JSON.parse(localStorage.getItem("sp_validation_report") || "null");
      
      const res = await fetch("/api/pack", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          goal: pack.pitch, // or grab goal from context if available
          packData: pack,
          inputs,
          report
        })
      });
      const data = await res.json();
      if (data.success) {
        setPublishId(data.id);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsPublishing(false);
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
          <BadgeCheck size={20} aria-hidden="true" />
          <div>
            <p className="eyebrow">Pitch Pack</p>
            <h2>Devpost-ready narrative</h2>
          </div>
        </div>
        <div className="export-actions" aria-label="Submission export actions">
          <button onClick={copySubmissionPack}>
            <Copy size={17} aria-hidden="true" />
            <span>{copyState}</span>
          </button>
          <button onClick={downloadSubmissionPack}>
            <Download size={17} aria-hidden="true" />
            <span>Download .md</span>
          </button>
          <button onClick={publishToDb} disabled={isPublishing} className="primary-button">
            <CloudUpload size={17} aria-hidden="true" />
            <span>{isPublishing ? "Publishing..." : "Publish to DB"}</span>
          </button>
        </div>
        {publishId && (
          <div style={{ marginTop: '8px', padding: '12px', background: '#16201f', borderRadius: '8px', border: '1px solid #17745d', color: '#4ade80' }}>
            <strong>Published successfully!</strong><br />
            Share URL: <code>/pack/{publishId}</code>
          </div>
        )}
        <p className="pitch-copy">{pack.pitch}</p>
        {showExportText && (
          <textarea
            className="export-textarea"
            value={buildSubmissionMarkdown(pack)}
            readOnly
            rows={9}
            aria-label="Generated submission markdown"
            onFocus={(event) => event.currentTarget.select()}
          />
        )}
        <div className="devpost-fields">
          {pack.devpostFields.map((field) => (
            <article key={field.field}>
              <strong>{field.field}</strong>
              <p>{field.value}</p>
            </article>
          ))}
        </div>
        <div className="section-heading nested-heading">
          <Trophy size={20} aria-hidden="true" />
          <div>
            <p className="eyebrow">Judge Packet</p>
            <h2>Track fit and evidence assets</h2>
          </div>
        </div>
        <div className="track-strategy-list compact-list">
          {pack.trackStrategy.map((item) => (
            <article key={item.track}>
              <strong>{item.track}</strong>
              <p>{item.reason}</p>
              <small>{item.demoProof}</small>
            </article>
          ))}
        </div>
        <div className="asset-map compact-list">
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
        <div className="timeline-list">
          {pack.demoTimeline.map((item) => (
            <div key={item}>{item}</div>
          ))}
        </div>
      </div>

      <div className="workspace-panel">
        <div className="section-heading">
          <ClipboardList size={20} aria-hidden="true" />
          <div>
            <p className="eyebrow">Submission Checklist</p>
            <h2>Artifacts</h2>
          </div>
        </div>
        <ul className="check-list">
          {pack.exportChecklist.map((item) => (
            <li key={item}>
              <CheckCircle2 size={17} aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.section>
  );
});

ExportView.displayName = "ExportView";
