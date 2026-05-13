import { NextResponse } from "next/server";
import { getGroupSummarySuggestions } from "@/lib/services/assist";

export function GET() {
  return NextResponse.json({ data: getGroupSummarySuggestions() });
}
