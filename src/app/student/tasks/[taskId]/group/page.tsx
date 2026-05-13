import { GroupWorkspaceClient } from "@/components/group/GroupWorkspaceClient";
import { StudentWorkspaceShell } from "@/components/layout/StudentWorkspaceShell";
import {
  disagreements,
  discussionMessages,
  getCurrentStudent,
  getGroupForStudent,
  getUser,
  getWorkspaceForTask,
  personalInquiries,
  sharedArtifacts,
  sharedEvidence
} from "@/lib/mock-data";

interface PageProps {
  params: Promise<{ taskId: string }>;
}

export default async function GroupWorkspacePage({ params }: PageProps) {
  const { taskId } = await params;
  const student = getCurrentStudent();
  const group = getGroupForStudent(student.id)!;
  const workspace = getWorkspaceForTask(taskId)!;
  const sharedArtifact = sharedArtifacts.find((item) => item.workspaceId === workspace.id)!;

  const members = group.memberIds.map((memberId) => {
    const inquiry = personalInquiries.find((item) => item.studentId === memberId);
    return {
      id: memberId,
      name: getUser(memberId)?.name ?? "成员",
      position: inquiry?.initialPosition ?? "尚未提交观点",
      uncertainty: inquiry?.uncertainties.join("；") ?? "暂无"
    };
  });

  const evidence = sharedEvidence
    .filter((item) => item.workspaceId === workspace.id)
    .map((item) => ({
      id: item.id,
      title: item.title,
      claim: item.relatedClaim,
      status: item.verificationStatus
    }));

  const disagreementItems = disagreements
    .filter((item) => item.workspaceId === workspace.id)
    .map((item) => ({
      id: item.id,
      title: item.title,
      description: item.description,
      status: item.status
    }));

  const messages = discussionMessages
    .filter((item) => item.workspaceId === workspace.id)
    .map((item) => ({
      id: item.id,
      author: getUser(item.authorId)?.name ?? "成员",
      type: item.moveType,
      content: item.content
    }));

  return (
    <StudentWorkspaceShell activeStage="group" taskId={taskId}>
      <GroupWorkspaceClient
        disagreements={disagreementItems}
        evidence={evidence}
        initialMessages={messages}
        initialOutput={sharedArtifact.content}
        members={members}
        sharedQuestion={workspace.sharedQuestion}
        taskId={taskId}
      />
    </StudentWorkspaceShell>
  );
}
