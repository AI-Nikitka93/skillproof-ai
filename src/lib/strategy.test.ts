import { describe, it, expect } from "vitest";
import { evaluateProofCoverage, validateProofPack, EvidenceNode } from "./strategy";

describe("evaluateProofCoverage", () => {
  const dummyEvidence: EvidenceNode[] = [
    {
      id: "evidence1",
      label: "Evidence 1",
      status: "ready",
      detail: "Detail 1",
      validatorRule: "Rule 1",
      proofSignals: ["signal1", "signal2"],
      minimumSignalMatches: 1,
    },
    {
      id: "evidence2",
      label: "Evidence 2",
      status: "needs-proof",
      detail: "Detail 2",
      validatorRule: "Rule 2",
      proofSignals: ["signal3"],
      minimumSignalMatches: 1,
    },
  ];

  it("calculates 100% coverage when all proofs are >= 24 chars", () => {
    const proofInputs = {
      evidence1: "This is a sufficiently long proof string to pass.",
      evidence2: "Another sufficiently long proof string to pass validation.",
    };
    const coverage = evaluateProofCoverage(dummyEvidence, proofInputs);
    expect(coverage.completed).toBe(2);
    expect(coverage.total).toBe(2);
    expect(coverage.score).toBe(100);
    expect(coverage.blockerCount).toBe(0);
  });

  it("calculates partial coverage and identifies blockers", () => {
    const proofInputs = {
      evidence1: "This is a sufficiently long proof string to pass.",
      evidence2: "Too short", // Less than 24 characters
    };
    const coverage = evaluateProofCoverage(dummyEvidence, proofInputs);
    expect(coverage.completed).toBe(1);
    expect(coverage.total).toBe(2);
    expect(coverage.score).toBe(50);
    // evidence2 is "needs-proof" and length < 24, so it's a blocker
    expect(coverage.blockerCount).toBe(1);
  });

  it("does not count 'ready' status as a blocker even if proof is short", () => {
    const proofInputs = {
      evidence1: "short", // < 24 chars, but status is "ready"
      evidence2: "short", // < 24 chars, status is "needs-proof"
    };
    const coverage = evaluateProofCoverage(dummyEvidence, proofInputs);
    expect(coverage.completed).toBe(0);
    expect(coverage.total).toBe(2);
    expect(coverage.score).toBe(0);
    // Only evidence2 is a blocker because evidence1 is 'ready'
    expect(coverage.blockerCount).toBe(1);
  });

  it("handles empty or missing proof inputs", () => {
    const proofInputs = {};
    const coverage = evaluateProofCoverage(dummyEvidence, proofInputs);
    expect(coverage.completed).toBe(0);
    expect(coverage.total).toBe(2);
    expect(coverage.score).toBe(0);
    expect(coverage.blockerCount).toBe(1);
  });
});

describe("validateProofPack", () => {
  const dummyEvidence: EvidenceNode[] = [
    {
      id: "node1",
      label: "Node 1",
      status: "ready",
      detail: "Detail",
      validatorRule: "Rule",
      proofSignals: ["apple", "banana"],
      minimumSignalMatches: 1,
    },
    {
      id: "node2",
      label: "Node 2",
      status: "needs-proof",
      detail: "Detail",
      validatorRule: "Rule",
      proofSignals: ["cherry", "date", "elderberry"],
      minimumSignalMatches: 2,
    },
  ];

  it("returns submission-ready when all nodes pass", () => {
    const proofInputs = {
      node1: "I have an apple which is definitely long enough.", // Length >= 24, contains "apple" (1 >= 1)
      node2: "I have cherry and date which is long enough to pass.", // Length >= 24, contains "cherry", "date" (2 >= 2)
    };
    const report = validateProofPack(dummyEvidence, proofInputs);
    
    expect(report.status).toBe("submission-ready");
    expect(report.items[0].status).toBe("pass");
    expect(report.items[0].matchedSignals).toContain("apple");
    expect(report.items[1].status).toBe("pass");
    expect(report.items[1].matchedSignals).toEqual(expect.arrayContaining(["cherry", "date"]));
    expect(report.integrityScore).toBe(100);
    expect(report.nextActions).toEqual([
      "Before Devpost submission, attach public GitHub, reviewed video, screenshots, and team eligibility details."
    ]);
  });

  it("returns needs-review when a node is missing signals but has sufficient length", () => {
    const proofInputs = {
      node1: "I have an apple which is definitely long enough.", 
      node2: "I only have cherry which is long enough to pass but missing the other.", // Length >= 24, contains "cherry" (1 < 2)
    };
    const report = validateProofPack(dummyEvidence, proofInputs);
    
    expect(report.status).toBe("needs-review");
    expect(report.items[0].status).toBe("pass");
    expect(report.items[1].status).toBe("warn");
    expect(report.items[1].missingSignals).toContain("date");
    expect(report.integrityScore).toBeLessThan(100);
    expect(report.nextActions).toContain(
      "Replace vague proof notes with file paths, commands, screenshots, or clear decisions."
    );
  });

  it("returns blocked when a node has insufficient proof length (fails)", () => {
    const proofInputs = {
      node1: "Too short", // Length < 24, status "ready" -> "warn"
      node2: "Too short", // Length < 24, status "needs-proof" -> "fail"
    };
    const report = validateProofPack(dummyEvidence, proofInputs);
    
    expect(report.status).toBe("blocked");
    expect(report.items[0].status).toBe("warn"); // Because status was "ready"
    expect(report.items[1].status).toBe("fail"); // Because status was not "ready"
    expect(report.integrityScore).toBe(0); // Max(0, score)
    expect(report.nextActions).toContain(
      "Fill every failed proof node before recording the final demo."
    );
  });
});
