import { NextResponse } from "next/server";
import { getPeerUnderstandingPrompts } from "@/lib/services/assist";

export function GET() {
  return NextResponse.json({ data: getPeerUnderstandingPrompts() });
}
