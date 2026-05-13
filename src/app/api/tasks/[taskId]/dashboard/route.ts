import { NextResponse } from "next/server";
import { getTeacherDashboard } from "@/lib/services/dashboard";

interface RouteContext {
  params: Promise<{ taskId: string }>;
}

export async function GET(_request: Request, context: RouteContext) {
  const { taskId } = await context.params;
  return NextResponse.json({ data: getTeacherDashboard(taskId) });
}
