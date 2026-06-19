import {
  evidenceEpisodes,
  groups,
  peerFeedback,
  peerUnderstandings,
  personalArtifacts,
  personalInquiries,
  revisions,
  sharedEvidence,
  tasks,
  workspaces
} from "@/lib/mock-data";

export function getTeacherDashboard(taskId: string) {
  const task = tasks.find((item) => item.id === taskId);
  const workspace = workspaces.find((item) => item.taskId === taskId);
  const group = workspace ? groups.find((item) => item.id === workspace.groupId) : undefined;
  const memberCount = group?.memberIds.length ?? 0;

  return {
    task,
    memberCount,
    metrics: [
      { label: "Personal Pre-Inquiry", value: personalInquiries.filter((item) => item.taskId === taskId).length, total: memberCount },
      { label: "Personal Artifacts", value: personalArtifacts.filter((item) => item.taskId === taskId).length, total: memberCount },
      { label: "Understanding Records", value: peerUnderstandings.filter((item) => item.taskId === taskId).length, total: memberCount * 3 },
      { label: "Peer Feedback", value: peerFeedback.filter((item) => item.taskId === taskId).length, total: memberCount * 3 },
      { label: "Personal Revisions", value: revisions.length, total: memberCount },
      { label: "Shared Evidence", value: sharedEvidence.length, total: 6 }
    ],
    episodes: evidenceEpisodes.filter((item) => item.taskId === taskId),
    attentionItems: [
      "Alpha Group has moved toward a conditional proposal. Ask them to add clear access-permission rules.",
      "Peer understanding records are still limited. Remind members to understand before giving feedback.",
      "The shared output still needs a clear list of unresolved questions."
    ]
  };
}
