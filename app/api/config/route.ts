import { NextRequest, NextResponse } from "next/server";
import { readConfig, writeConfig } from "@/lib/articles";

export async function GET() {
  return NextResponse.json(readConfig());
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  writeConfig(body);
  return NextResponse.json({ ok: true });
}
