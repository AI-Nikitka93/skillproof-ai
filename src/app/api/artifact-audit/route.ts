import { NextResponse } from "next/server";
import artifactAuditSnapshot from "@/data/artifact-audit-snapshot.json";

export async function GET() {
  return NextResponse.json(artifactAuditSnapshot);
}
