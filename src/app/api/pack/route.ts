import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    // User must be authenticated to save packs in production
    if (!session || !session.user) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { goal, packData, inputs, report } = body;

    // We can assume session.user.email is present since GitHub provides it
    const user = await prisma.user.findUnique({
      where: { email: session.user.email as string },
    });

    if (!user) {
      return NextResponse.json({ success: false, error: "User not found" }, { status: 404 });
    }

    const savedPack = await prisma.proofPack.create({
      data: {
        goal,
        packData: JSON.stringify(packData),
        inputs: JSON.stringify(inputs),
        report: report ? JSON.stringify(report) : null,
        userId: user.id,
      },
    });

    return NextResponse.json({ success: true, id: savedPack.id });
  } catch (error) {
    console.error("Error saving pack:", error);
    return NextResponse.json({ success: false, error: "Failed to save pack" }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');

  if (!id) {
    return NextResponse.json({ error: "Missing ID" }, { status: 400 });
  }

  try {
    const pack = await prisma.proofPack.findUnique({
      where: { id },
    });

    if (!pack) {
      return NextResponse.json({ error: "Pack not found" }, { status: 404 });
    }

    return NextResponse.json({
      id: pack.id,
      goal: pack.goal,
      packData: JSON.parse(pack.packData),
      inputs: JSON.parse(pack.inputs),
      report: pack.report ? JSON.parse(pack.report) : null,
      createdAt: pack.createdAt,
      userId: pack.userId
    });
  } catch (error) {
    console.error("Error loading pack:", error);
    return NextResponse.json({ error: "Failed to load pack" }, { status: 500 });
  }
}
