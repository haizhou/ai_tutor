import { NextResponse } from "next/server";
import { getTask, taskMaterials } from "@/lib/mock-data";

interface RouteContext {
  params: Promise<{ taskId: string }>;
}

export async function GET(_request: Request, context: RouteContext) {
  const { taskId } = await context.params;
  const task = getTask(taskId);

  if (!task) {
    return NextResponse.json({ error: "Task not found" }, { status: 404 });
  }

  return NextResponse.json({
    data: {
      task,
      materials: taskMaterials.filter((material) => material.taskId === taskId)
    }
  });
}
