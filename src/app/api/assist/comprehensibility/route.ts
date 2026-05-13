import { NextResponse } from "next/server";
import { getComprehensibilitySuggestions } from "@/lib/services/assist";

export function GET() {
  return NextResponse.json({ data: getComprehensibilitySuggestions() });
}
