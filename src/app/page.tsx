"use client";

import { BrainCircuit, FileText, Gauge, GitBranch, Layers, Loader2, ShieldCheck, Sparkles, Target, MessageSquare } from "lucide-react";
import { useMemo, useState, useEffect } from "react";
import { buildMissionPack, MissionPack, totalTargetScore } from "@/lib/strategy";
// import { contestDeadlineLabel } from "@/lib/contestTruth";
import { AnimatePresence, motion } from "framer-motion";
import { useAppStore } from "@/store/useAppStore";

import { MissionView } from "@/components/MissionView";
import { ProofView } from "@/components/ProofView";
import { StrategyView } from "@/components/StrategyView";
import { ExportView } from "@/components/ExportView";
import { MentorChat } from "@/components/MentorChat";



export default function Home() {
  const { goal, setGoal, pack, setPack, activePanel, setActivePanel } = useAppStore();
  const [isLoading, setIsLoading] = useState(false);
  const [isMentorOpen, setIsMentorOpen] = useState(false);
  
  const [isMounted, setIsMounted] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setIsMounted(true), []);

  const totalScore = useMemo(() => totalTargetScore(pack.criteria), [pack.criteria]);

  if (!isMounted) return null;

  async function generateMission() {
    setIsLoading(true);
    try {
      const response = await fetch("/api/mission", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ goal })
      });
      const nextPack = (await response.json()) as MissionPack;
      setPack(nextPack);
    } catch {
      setPack(buildMissionPack(goal));
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <motion.main 
      className="app-shell"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <motion.section 
        className="topbar" 
        aria-label="Hackathon status"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
      >
        <div>
          <p className="eyebrow">Evidence-Based Learning</p>
          <h1>SkillProof AI</h1>
        </div>
        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          <div className="deadline-pill">
            <ShieldCheck size={18} aria-hidden="true" />
            <span>Verified Output</span>
          </div>
          <button 
            className="primary-button" 
            style={{ margin: 0, minHeight: "36px", padding: "0 16px" }}
            onClick={() => setIsMentorOpen(!isMentorOpen)}
          >
            <MessageSquare size={18} />
            <span>AI Mentor</span>
          </button>
        </div>
      </motion.section>

      <motion.section 
        className="command-grid"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <div className="workspace-panel intake-panel">
          <div className="section-heading">
            <Target size={20} aria-hidden="true" />
            <div>
              <p className="eyebrow">Mission Intake</p>
              <h2>Goal to proof workflow</h2>
            </div>
          </div>
          <textarea
            value={goal}
            onChange={(event) => setGoal(event.target.value)}
            rows={6}
            aria-label="Learner goal"
          />
          <button className="primary-button" onClick={generateMission} disabled={isLoading}>
            {isLoading ? <Loader2 className="spin" size={18} /> : <Sparkles size={18} />}
            <span>{isLoading ? "Generating" : "Generate mission"}</span>
          </button>
          <div className="mode-strip">
            <ShieldCheck size={18} aria-hidden="true" />
            <span>{pack.generatedBy === "model" ? "Model-assisted" : "Deterministic demo mode"}</span>
          </div>
        </div>

        <div className="workspace-panel score-panel">
          <div className="section-heading">
            <Gauge size={20} aria-hidden="true" />
            <div>
              <p className="eyebrow">Judge Lens</p>
              <h2>{totalScore}/100 target fit</h2>
            </div>
          </div>
          <div className="criteria-list">
            {pack.criteria.map((item) => (
              <div className="criteria-row" key={item.label}>
                <div>
                  <strong>{item.label}</strong>
                  <span>{item.rationale}</span>
                </div>
                <meter max={item.weight} value={item.target} aria-label={`${item.label} score`} />
                <b>{item.target}/{item.weight}</b>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section 
        className="strategy-band"
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        <div>
          <p className="eyebrow">Product Thesis</p>
          <h2>{pack.oneLiner}</h2>
          <p>{pack.thesis}</p>
        </div>
        <div className="track-list" aria-label="Track fit">
          {pack.trackFit.map((track) => (
            <span key={track}>{track}</span>
          ))}
        </div>
      </motion.section>

      <motion.nav 
        className="panel-tabs" 
        aria-label="Workspace tabs"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        <button className={activePanel === "mission" ? "active" : ""} onClick={() => setActivePanel("mission")}>
          <BrainCircuit size={18} />
          <span>Mission</span>
        </button>
        <button className={activePanel === "proof" ? "active" : ""} onClick={() => setActivePanel("proof")}>
          <GitBranch size={18} />
          <span>Proof Lab</span>
        </button>
        <button className={activePanel === "strategy" ? "active" : ""} onClick={() => setActivePanel("strategy")}>
          <Layers size={18} />
          <span>Strategy</span>
        </button>
        <button className={activePanel === "export" ? "active" : ""} onClick={() => setActivePanel("export")}>
          <FileText size={18} />
          <span>Export</span>
        </button>
      </motion.nav>

      <AnimatePresence mode="wait">
        {activePanel === "mission" ? <MissionView key="mission" pack={pack} />
        : activePanel === "proof" ? <ProofView key="proof" pack={pack} goal={goal} />
        : activePanel === "strategy" ? <StrategyView key="strategy" pack={pack} />
        : <ExportView key="export" pack={pack} />}
      </AnimatePresence>

      <AnimatePresence>
        {isMentorOpen && <MentorChat onClose={() => setIsMentorOpen(false)} context={{ activePanel }} />}
      </AnimatePresence>
    </motion.main>
  );
}
