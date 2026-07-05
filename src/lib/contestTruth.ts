import contestTruthJson from "@/data/contest-truth.json";

export type ContestTruth = typeof contestTruthJson;

export const contestTruth: ContestTruth = contestTruthJson;

export const contestCriteriaWeightTotal = contestTruth.judgingCriteria.reduce(
  (sum, item) => sum + item.weight,
  0
);

export const contestDeadlineLabel = "Jul 5, 2026 · 14:30 GMT+3";
