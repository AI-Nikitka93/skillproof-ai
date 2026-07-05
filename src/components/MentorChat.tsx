import { motion } from "framer-motion";
import { Send, X, BrainCircuit, Loader2 } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useAppStore } from "@/store/useAppStore";

export function MentorChat({ onClose, context }: { onClose: () => void, context: { activePanel: string } }) {
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { chatHistory, addMessage, goal, pack, proofInputs } = useAppStore();
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory, isLoading]);

  async function sendMessage() {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    addMessage({ role: "user", content: userMessage });
    setIsLoading(true);

    try {
      // We pass the current context so the AI knows what the user is doing.
      const payload = {
        message: userMessage,
        history: chatHistory,
        context: {
          activePanel: context.activePanel,
          goal,
          pack,
          proofInputs
        }
      };

      const res = await fetch("/api/mentor-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      
      if (data.reply) {
        addMessage({ role: "assistant", content: data.reply });
      } else {
        addMessage({ role: "system", content: "Error: No response from mentor." });
      }
    } catch (error) {
      console.error(error);
      addMessage({ role: "system", content: "Error connecting to AI Mentor." });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <motion.aside 
      className="mentor-drawer"
      initial={{ x: "100%", opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: "100%", opacity: 0 }}
      transition={{ type: "spring", damping: 25, stiffness: 200 }}
    >
      <div className="mentor-header">
        <div className="section-heading" style={{ marginBottom: 0 }}>
          <BrainCircuit size={20} />
          <div><p className="eyebrow">Interactive</p><h2>AI Tutor</h2></div>
        </div>
        <button className="icon-btn" onClick={onClose}><X size={20} /></button>
      </div>

      <div className="mentor-messages">
         {chatHistory.length === 0 && (
           <div className="chat-bubble ai">
             Hello! I am your SkillProof AI Evidence Auditor. I see you are currently looking at the <strong>{context.activePanel}</strong> tab. I will not write code for you, but I will review your proof and challenge your architecture. What do you need help with?
           </div>
         )}
         {chatHistory.map((msg) => (
           <div key={msg.id} className={`chat-bubble ${msg.role}`}>
             {msg.content}
           </div>
         ))}
         {isLoading && (
           <div className="chat-bubble ai" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
             <Loader2 size={16} className="spin" /> <span>Analyzing...</span>
           </div>
         )}
         <div ref={endOfMessagesRef} />
      </div>

      <div className="mentor-input">
        <textarea 
          placeholder="Ask a question or submit task proof..." 
          value={input} 
          onChange={(e) => setInput(e.target.value)} 
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              sendMessage();
            }
          }}
          rows={3}
        />
        <button className="primary-button" onClick={sendMessage} disabled={isLoading || !input.trim()}>
          {isLoading ? <Loader2 size={18} className="spin" /> : <Send size={18} />}
          <span>Send</span>
        </button>
      </div>
    </motion.aside>
  );
}
