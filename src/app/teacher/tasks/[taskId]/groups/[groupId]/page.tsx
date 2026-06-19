import { TeacherGroupObservationClient } from "@/components/teacher/TeacherGroupObservationClient";
import {
  contributionLinks,
  disagreements,
  discussionMessages,
  getTask,
  getUser,
  groupDecisions,
  groups,
  sharedArtifacts,
  sharedEvidence,
  workspaces
} from "@/lib/mock-data";

interface PageProps {
  params: Promise<{ taskId: string; groupId: string }>;
}

export default async function TeacherGroupPage({ params }: PageProps) {
  const { taskId, groupId } = await params;
  const task = getTask(taskId)!;
  const group = groups.find((item) => item.id === groupId)!;
  const workspace = workspaces.find((item) => item.taskId === taskId && item.groupId === groupId)!;
  const sharedArtifact = sharedArtifacts.find((item) => item.workspaceId === workspace.id)!;
  const groupMessages = discussionMessages.filter((message) => message.workspaceId === workspace.id);
  const groupEvidence = sharedEvidence.filter((item) => item.workspaceId === workspace.id);
  const groupDisagreements = disagreements.filter((item) => item.workspaceId === workspace.id);
  const decisions = groupDecisions.filter((item) => item.workspaceId === workspace.id);
  const links = contributionLinks.filter((item) => item.workspaceId === workspace.id);
  const members = group.memberIds.map((memberId) => getUser(memberId)!);

  return (
    <TeacherGroupObservationClient
      task={{ id: task.id, title: task.title }}
      group={{ id: group.id, name: group.name }}
      workspace={{ sharedQuestion: workspace.sharedQuestion, status: workspace.status }}
      sharedArtifact={{ title: sharedArtifact.title, content: sharedArtifact.content }}
      members={members.map((member, index) => ({
        id: member.id,
        name: member.name,
        avatarColor: member.avatarColor,
        position:
          index === 0
            ? "Limited use with governance"
            : index === 1
              ? "Privacy and appeal rights"
              : index === 2
                ? "Accuracy conditions"
                : "Student pressure risk"
      }))}
      messages={groupMessages.map((message) => ({
        id: message.id,
        authorName: getUser(message.authorId)?.name ?? "Student",
        content: message.content,
        moveType: message.moveType
      }))}
      evidence={groupEvidence.map((item) => ({
        id: item.id,
        title: item.title,
        verificationStatus: item.verificationStatus
      }))}
      decisions={decisions.map((decision) => ({
        id: decision.id,
        title: decision.title,
        rationale: decision.rationale
      }))}
      disagreements={groupDisagreements.map((item) => ({
        id: item.id,
        status: item.status,
        title: item.title
      }))}
      counts={{
        messages: groupMessages.length,
        evidence: groupEvidence.length,
        links: links.length
      }}
    />
  );
}
