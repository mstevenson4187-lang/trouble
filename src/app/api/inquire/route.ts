import { NextRequest, NextResponse } from "next/server";
import { appendSubmission } from "@/lib/storage";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const { name, contact, dates, request, ageConfirmed, blackTier } = body;

    if (!name || !contact || !ageConfirmed) {
      return NextResponse.json(
        { error: "name, contact, and age confirmation are required" },
        { status: 400 }
      );
    }

    await appendSubmission("inquiries", {
      name,
      contact,
      dates: dates || "",
      request: request || "",
      black_tier: blackTier || false,
      submitted_at: new Date().toISOString(),
    });

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (err) {
    console.error("[/api/inquire] error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
