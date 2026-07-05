import { Layers, HelpCircle, BadgeCheck } from "lucide-react";
import { MissionPack } from "@/lib/strategy";
import { motion } from "framer-motion";
import { forwardRef } from "react";

export const StrategyView = forwardRef<HTMLElement, { pack: MissionPack }>(({ pack }, ref) => {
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
          <Layers size={20} aria-hidden="true" />
          <div>
            <p className="eyebrow">Build Strategy</p>
            <h2>Architecture and advantage</h2>
          </div>
        </div>
        <div className="architecture-list">
          {pack.architecture.map((layer) => (
            <article key={layer.layer}>
              <strong>{layer.layer}</strong>
              <span>{layer.stack}</span>
              <p>{layer.reason}</p>
            </article>
          ))}
        </div>
        <div className="section-heading nested-heading">
          <HelpCircle size={20} aria-hidden="true" />
          <div>
            <p className="eyebrow">Judge Q&A</p>
            <h2>Hard questions</h2>
          </div>
        </div>
        <div className="qa-list">
          {pack.judgeQuestions.map((item) => (
            <article key={item.question}>
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="workspace-panel">
        <div className="section-heading">
          <BadgeCheck size={20} aria-hidden="true" />
          <div>
            <p className="eyebrow">Business Model</p>
            <h2>Path after demo</h2>
          </div>
        </div>
        <div className="business-list">
          {pack.businessModel.map((item) => (
            <article key={item.segment}>
              <h3>{item.segment}</h3>
              <p>{item.offer}</p>
              <small>{item.monetization}</small>
            </article>
          ))}
        </div>
      </div>
    </motion.section>
  );
});

StrategyView.displayName = "StrategyView";
