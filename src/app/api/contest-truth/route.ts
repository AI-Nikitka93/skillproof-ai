import { NextResponse } from "next/server";
import { contestCriteriaWeightTotal, contestTruth } from "@/lib/contestTruth";

export async function GET() {
  return NextResponse.json({
    ...contestTruth,
    verification: {
      criteriaWeightTotal: contestCriteriaWeightTotal,
      localUse: "This contract drives the SkillProof AI rule gates, readiness API, and pre-submit audit."
    }
  });
}
