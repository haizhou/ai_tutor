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
      { label: "个人预探究", value: personalInquiries.filter((item) => item.taskId === taskId).length, total: memberCount },
      { label: "个人作品", value: personalArtifacts.filter((item) => item.taskId === taskId).length, total: memberCount },
      { label: "理解记录", value: peerUnderstandings.filter((item) => item.taskId === taskId).length, total: memberCount * 3 },
      { label: "同伴反馈", value: peerFeedback.filter((item) => item.taskId === taskId).length, total: memberCount * 3 },
      { label: "个人修正", value: revisions.length, total: memberCount },
      { label: "共享证据", value: sharedEvidence.length, total: 6 }
    ],
    episodes: evidenceEpisodes.filter((item) => item.taskId === taskId),
    attentionItems: [
      "Alpha 小组已经转向条件化方案，可以要求他们补充访问权限规则。",
      "当前同伴理解记录偏少，需要提醒成员先理解再反馈。",
      "小组共同产出仍缺少未解决问题的清晰列表。"
    ]
  };
}
