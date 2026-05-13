import { NextResponse } from "next/server";
import { getFeedbackPrompts } from "@/lib/services/assist";

export function GET() {
  return NextResponse.json({ data: getFeedbackPrompts() });
}
