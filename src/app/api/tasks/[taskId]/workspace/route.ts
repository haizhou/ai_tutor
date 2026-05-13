import { NextResponse } from "next/server";
import {
  contributionLinks,
  disagreements,
  discussionMessages,
  getWorkspaceForTask,
  groupDecisions,
  sharedArtifacts,
  sharedEvidence
} from "@/lib/mock-data";

interface RouteContext {
  params: Promise<{ taskId: string }>;
}

export async function GET(_request: Request, context: RouteContext) {
  const { taskId } = await context.params;
  const workspace = getWorkspaceForTask(taskId);

  if (!workspace) {
    return NextResponse.json({ error: "Workspace not found" }, { status: 404 });
  }

  return NextResponse.json({
    data: {
      workspace,
      messages: discussionMessages.filter((item) => item.workspaceId === workspace.id),
      evidence: sharedEvidence.filter((item) => item.workspaceId === workspace.id),
      disagreements: disagreements.filter((item) => item.workspaceId === workspace.id),
      decisions: groupDecisions.filter((item) => item.workspaceId === workspace.id),
      sharedArtifact: sharedArtifacts.find((item) => item.workspaceId === workspace.id),
      contributionLinks: contributionLinks.filter((item) => item.workspaceId === workspace.id)
    }
  });
}
