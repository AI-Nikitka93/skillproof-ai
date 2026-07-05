import { create } from "zustand";
import { persist } from "zustand/middleware";
import { MissionPack, defaultGoal, buildMissionPack, defaultProofInputs, ProofValidationReport } from "@/lib/strategy";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: number;
}

interface AppState {
  goal: string;
  setGoal: (val: string) => void;
  pack: MissionPack;
  setPack: (val: MissionPack) => void;
  activePanel: "mission" | "proof" | "strategy" | "export";
  setActivePanel: (val: "mission" | "proof" | "strategy" | "export") => void;
  proofInputs: Record<string, string>;
  setProofInput: (id: string, value: string) => void;
  validationReport: ProofValidationReport | null;
  setValidationReport: (report: ProofValidationReport | null) => void;
  chatHistory: ChatMessage[];
  addMessage: (msg: Omit<ChatMessage, "id" | "timestamp">) => void;
  clearChat: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      goal: defaultGoal,
      setGoal: (goal) => set({ goal }),
      pack: buildMissionPack(defaultGoal),
      setPack: (pack) => set({ pack }),
      activePanel: "mission",
      setActivePanel: (activePanel) => set({ activePanel }),
      proofInputs: defaultProofInputs,
      setProofInput: (id, value) =>
        set((state) => ({ proofInputs: { ...state.proofInputs, [id]: value } })),
      validationReport: null,
      setValidationReport: (validationReport) => set({ validationReport }),
      chatHistory: [],
      addMessage: (msg) =>
        set((state) => ({
          chatHistory: [
            ...state.chatHistory,
            { ...msg, id: crypto.randomUUID(), timestamp: Date.now() },
          ],
        })),
      clearChat: () => set({ chatHistory: [] }),
    }),
    { name: "skillproof-store" }
  )
);
