import { Play, ShieldCheck } from "lucide-react";
import { MissionPack } from "@/lib/strategy";
import { motion } from "framer-motion";
import { forwardRef } from "react";

export const MissionView = forwardRef<HTMLElement, { pack: MissionPack }>(({ pack }, ref) => {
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
          <Play size={20} aria-hidden="true" />
          <div>
            <p className="eyebrow">Mission Plan</p>
            <h2>{pack.title}</h2>
          </div>
        </div>
        <div className="milestone-list">
          {pack.milestones.map((milestone, index) => (
            <article className="milestone-card" key={milestone.title}>
              <div className="step-index">{String(index + 1).padStart(2, "0")}</div>
              <div>
                <h3>{milestone.title}</h3>
                <p className="muted">{milestone.owner}</p>
                <p>{milestone.deliverable}</p>
                <small>{milestone.proof}</small>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="workspace-panel">
        <div className="section-heading">
          <ShieldCheck size={20} aria-hidden="true" />
          <div>
            <p className="eyebrow">Agent Guardrails</p>
            <h2>Specialist roles</h2>
          </div>
        </div>
        <div className="agent-list">
          {pack.agents.map((agent) => (
            <article key={agent.agent}>
              <h3>{agent.agent}</h3>
              <p>{agent.output}</p>
              <small>{agent.guardrail}</small>
            </article>
          ))}
        </div>
      </div>
    </motion.section>
  );
});

MissionView.displayName = "MissionView";
