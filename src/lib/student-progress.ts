import { TaskStage } from "@/types/domain";

export interface StudentStageMeta {
  id: TaskStage;
  label: string;
  shortLabel: string;
  description: string;
  href: string;
}

export type StageState = "done" | "current" | "upcoming";

export const studentStageFlow: StudentStageMeta[] = [
  {
    id: "materials",
    label: "Read Materials",
    shortLabel: "Materials",
    description: "Read the materials and record evidence, questions, and how each source affects your judgment.",
    href: "materials"
  },
  {
    id: "inquiry",
    label: "Personal Pre-Inquiry",
    shortLabel: "Pre-Inquiry",
    description: "Form an initial viewpoint, identify uncertainties, name assumptions, and connect evidence.",
    href: "inquiry"
  },
  {
    id: "artifact",
    label: "Personal Expression",
    shortLabel: "Expression",
    description: "Turn your thinking into an artifact that peers can understand.",
    href: "artifact"
  },
  {
    id: "comprehensibility",
    label: "Comprehensibility Check",
    shortLabel: "Clarity",
    description: "Check whether background, evidence, and uncertainties are clear from a peer reader's perspective.",
    href: "comprehensibility"
  },
  {
    id: "peer-understanding",
    label: "Peer Understanding",
    shortLabel: "Understand",
    description: "Restate a peer's viewpoint before asking clarifying questions.",
    href: "peer-understanding"
  },
  {
    id: "feedback",
    label: "Peer Feedback",
    shortLabel: "Feedback",
    description: "Submit specific, respectful, actionable structured feedback.",
    href: "feedback"
  },
  {
    id: "revision",
    label: "Personal Revision",
    shortLabel: "Revision",
    description: "Update your artifact using feedback and evidence, then explain why you changed it.",
    href: "revision"
  },
  {
    id: "group",
    label: "Group Collaboration",
    shortLabel: "Collaborate",
    description: "Integrate viewpoints, work through disagreements, and develop a shared product.",
    href: "group"
  },
  {
    id: "reflection",
    label: "Final Reflection",
    shortLabel: "Reflect",
    description: "Review how your viewpoint changed, where contributions came from, and what remains unresolved.",
    href: "reflection"
  }
];

export function getStudentStageProgress(currentStage: TaskStage) {
  const currentIndex = Math.max(
    studentStageFlow.findIndex((stage) => stage.id === currentStage),
    0
  );
  const completedCount = currentIndex;
  const totalCount = studentStageFlow.length;
  const progressPct = Math.round((completedCount / totalCount) * 100);
  const current = studentStageFlow[currentIndex] ?? studentStageFlow[0];
  const next = studentStageFlow[currentIndex + 1];

  return {
    completedCount,
    current,
    currentIndex,
    next,
    progressPct,
    totalCount
  };
}

export function getStageState(stageId: TaskStage, currentStage: TaskStage): StageState {
  const stageIndex = studentStageFlow.findIndex((stage) => stage.id === stageId);
  const currentIndex = studentStageFlow.findIndex((stage) => stage.id === currentStage);

  if (stageIndex < currentIndex) return "done";
  if (stageIndex === currentIndex) return "current";
  return "upcoming";
}
