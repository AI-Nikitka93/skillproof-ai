import { NextResponse } from "next/server";
import { buildReadinessReport } from "@/lib/strategy";

export async function GET() {
  return NextResponse.json(buildReadinessReport());
}
