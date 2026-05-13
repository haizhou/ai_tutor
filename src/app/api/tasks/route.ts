import { NextResponse } from "next/server";
import { tasks } from "@/lib/mock-data";

export function GET() {
  return NextResponse.json({ data: tasks });
}
