import { NextResponse } from "next/server";
import { buildMissionPack, buildReadinessReport, buildStrictJuryReview } from "@/lib/strategy";

export async function GET() {
  return NextResponse.json(buildStrictJuryReview(buildMissionPack(), buildReadinessReport()));
}
