import { NextResponse } from "next/server";
import { getInquiryPrompts } from "@/lib/services/assist";

export function GET() {
  return NextResponse.json({ data: getInquiryPrompts() });
}
