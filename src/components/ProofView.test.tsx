import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { ProofView } from "./ProofView";
import { buildMissionPack, defaultGoal } from "../lib/strategy";

// Mock framer-motion to avoid animation issues in tests
vi.mock("framer-motion", () => ({
  motion: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    section: ({ children, ...props }: any) => <section {...props}>{children}</section>,
  },
}));

describe("ProofView Component", () => {
  it("renders the initial proof lab coverage", () => {
    const pack = buildMissionPack(defaultGoal);
    render(<ProofView pack={pack} goal={defaultGoal} />);

    // Check if the "Proof Lab" heading is visible
    expect(screen.getByText("Proof Lab")).toBeDefined();
    expect(screen.getByText(/evidence readiness/i)).toBeDefined();
  });

  it("renders the evidence grid correctly", () => {
    const pack = buildMissionPack(defaultGoal);
    render(<ProofView pack={pack} goal={defaultGoal} />);

    // Expect to see the labels of the evidence items
    pack.evidence.forEach((node) => {
      expect(screen.getAllByText(node.label).length).toBeGreaterThan(0);
    });
  });
});
