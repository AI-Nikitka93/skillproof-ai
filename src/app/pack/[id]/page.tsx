import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import Link from "next/link";
import { BrainCircuit, ChevronLeft, ShieldCheck, Trophy, Layers, GitBranch, FileText, Calendar } from "lucide-react";
import { MissionPack, ProofValidationReport } from "@/lib/strategy";

export const metadata = {
  title: "ProofPack - SkillProof AI",
};

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function PackPage({ params }: PageProps) {
  const { id } = await params;

  const pack = await prisma.proofPack.findUnique({
    where: { id },
  });

  if (!pack) {
    notFound();
  }

  const packData = JSON.parse(pack.packData) as MissionPack;
  const inputs = JSON.parse(pack.inputs) as Record<string, string>;
  const report = pack.report ? (JSON.parse(pack.report) as ProofValidationReport) : null;

  return (
    <main className="app-shell" style={{ paddingBottom: "6rem" }}>
      <section className="topbar">
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <Link href="/dashboard" className="primary-button" style={{ margin: 0, minHeight: "36px", padding: "0 12px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}>
            <ChevronLeft size={16} />
            <span>Dashboard</span>
          </Link>
          <div>
            <p className="eyebrow">Saved Portfolio Pack</p>
            <h1>{packData.title || "SkillProof Pack"}</h1>
          </div>
        </div>
        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          <div className="deadline-pill">
            <ShieldCheck size={18} aria-hidden="true" />
            <span>{report ? `Integrity: ${report.integrityScore}/100` : "Verification Pending"}</span>
          </div>
        </div>
      </section>

      <section className="command-grid" style={{ marginBottom: "2rem" }}>
        <div className="workspace-panel intake-panel">
          <div className="section-heading">
            <Trophy size={20} aria-hidden="true" />
            <div>
              <p className="eyebrow">Goal Proven</p>
              <h2>Mastery Target</h2>
            </div>
          </div>
          <div style={{ fontSize: "1.1rem", lineHeight: "1.6", color: "#f0f4f2", background: "rgba(255,255,255,0.03)", padding: "16px", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.05)" }}>
            {pack.goal}
          </div>
          <div style={{ marginTop: "16px", display: "flex", alignItems: "center", gap: "8px", color: "#9ca3af", fontSize: "0.875rem" }}>
            <Calendar size={16} />
            <span>Generated on {new Date(pack.createdAt).toLocaleDateString()}</span>
          </div>
        </div>

        <div className="workspace-panel score-panel">
          <div className="section-heading">
            <Layers size={20} aria-hidden="true" />
            <div>
              <p className="eyebrow">Hackathon Pitch</p>
              <h2>Track Fit & Focus</h2>
            </div>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "16px" }}>
            {packData.trackFit.map((track) => (
              <span key={track} style={{ background: "rgba(33, 209, 159, 0.15)", color: "#21d19f", border: "1px solid rgba(33, 209, 159, 0.25)", padding: "4px 12px", borderRadius: "9999px", fontSize: "0.875rem", fontWeight: "500" }}>
                {track}
              </span>
            ))}
          </div>
          <p style={{ color: "#9ca3af", lineHeight: "1.5", fontSize: "0.95rem" }}>
            {packData.thesis}
          </p>
        </div>
      </section>

      <section className="command-grid" style={{ gridTemplateColumns: "2fr 1fr", gap: "24px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          
          {/* Milestones Card */}
          <div className="workspace-panel">
            <div className="section-heading">
              <BrainCircuit size={20} />
              <div>
                <p className="eyebrow">Project Blueprint</p>
                <h2>Milestones & Proof Requirements</h2>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {packData.milestones.map((m, idx) => (
                <div key={idx} className="milestone-card" style={{ padding: "16px", background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: "8px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                    <strong style={{ color: "#21d19f" }}>{m.title}</strong>
                    <span style={{ fontSize: "0.85rem", color: "#9ca3af" }}>Owner: {m.owner}</span>
                  </div>
                  <p style={{ fontSize: "0.9rem", color: "#d1d5db", margin: "4px 0" }}><strong>Deliverable:</strong> {m.deliverable}</p>
                  <p style={{ fontSize: "0.85rem", color: "#9ca3af", margin: "4px 0" }}><strong>Verification Check:</strong> {m.proof}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Evidence Attachments Panel */}
          <div className="workspace-panel">
            <div className="section-heading">
              <GitBranch size={20} />
              <div>
                <p className="eyebrow">Submitted Evidence</p>
                <h2>Proof Lab Submissions</h2>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {packData.evidence.map((node) => {
                const userProof = inputs[node.id] || "";
                return (
                  <div key={node.id} style={{ borderBottom: "1px solid rgba(255,255,255,0.05)", paddingBottom: "16px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                      <strong>{node.label}</strong>
                      <span style={{
                        fontSize: "0.75rem",
                        padding: "2px 8px",
                        borderRadius: "4px",
                        fontWeight: "600",
                        background: userProof ? "rgba(33, 209, 159, 0.1)" : "rgba(239, 68, 68, 0.1)",
                        color: userProof ? "#21d19f" : "#ef4444"
                      }}>
                        {userProof ? "Submitted" : "Missing"}
                      </span>
                    </div>
                    <p style={{ fontSize: "0.85rem", color: "#9ca3af", marginBottom: "8px" }}>{node.detail}</p>
                    <div style={{
                      fontFamily: "monospace",
                      fontSize: "0.9rem",
                      background: "rgba(0,0,0,0.2)",
                      padding: "12px",
                      borderRadius: "6px",
                      border: "1px solid rgba(255,255,255,0.03)",
                      color: userProof ? "#f0f4f2" : "#9ca3af",
                      whiteSpace: "pre-wrap"
                    }}>
                      {userProof || "No evidence text provided for this validation node."}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Validation Report Panel */}
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div className="workspace-panel">
            <div className="section-heading">
              <ShieldCheck size={20} />
              <div>
                <p className="eyebrow">Auditor Verdict</p>
                <h2>Validation Report</h2>
              </div>
            </div>

            {report ? (
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ textAlign: "center", padding: "16px 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  <div style={{ fontSize: "3rem", fontWeight: "700", color: report.status === "submission-ready" ? "#21d19f" : report.status === "needs-review" ? "#f59e0b" : "#ef4444" }}>
                    {report.integrityScore}%
                  </div>
                  <p className="eyebrow" style={{ marginTop: "4px" }}>Verification Score</p>
                  <span style={{
                    fontSize: "0.85rem",
                    padding: "4px 12px",
                    borderRadius: "9999px",
                    fontWeight: "600",
                    background: report.status === "submission-ready" ? "rgba(33, 209, 159, 0.15)" : report.status === "needs-review" ? "rgba(245, 158, 11, 0.15)" : "rgba(239, 68, 68, 0.15)",
                    color: report.status === "submission-ready" ? "#21d19f" : report.status === "needs-review" ? "#f59e0b" : "#ef4444"
                  }}>
                    {report.status.toUpperCase().replace("-", " ")}
                  </span>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <p className="eyebrow">Audit Findings</p>
                  {report.items.map((item) => (
                    <div key={item.id} style={{ fontSize: "0.85rem", background: "rgba(255,255,255,0.01)", padding: "8px 12px", borderRadius: "6px", borderLeft: `3px solid ${item.status === "pass" ? "#21d19f" : item.status === "warn" ? "#f59e0b" : "#ef4444"}` }}>
                      <strong style={{ color: "#f3f4f6" }}>{item.label}</strong>
                      <p style={{ color: "#9ca3af", margin: "2px 0 0 0" }}>{item.finding}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div style={{ textAlign: "center", padding: "24px 0", color: "#9ca3af" }}>
                No active validation report is attached to this pack.
              </div>
            )}
          </div>

          {/* Devpost Fields Summary */}
          <div className="workspace-panel">
            <div className="section-heading">
              <FileText size={20} />
              <div>
                <p className="eyebrow">Narrative</p>
                <h2>Devpost Fields</h2>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxHeight: "400px", overflowY: "auto" }}>
              {packData.devpostFields.map((f, idx) => (
                <div key={idx} style={{ padding: "10px", background: "rgba(255,255,255,0.01)", borderRadius: "6px", border: "1px solid rgba(255,255,255,0.03)" }}>
                  <strong style={{ fontSize: "0.85rem", color: "#21d19f" }}>{f.field}</strong>
                  <p style={{ fontSize: "0.85rem", color: "#d1d5db", margin: "4px 0 0 0", lineClamp: 3, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                    {f.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}
