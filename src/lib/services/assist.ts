import { AssistPrompt, AssistSuggestion, TaskStage } from "@/types/domain";

export interface StageCoach {
  role: string;
  message: string;
  nudges: string[];
  actions: string[];
}

const stageCoaches: Record<TaskStage, StageCoach> = {
  overview: {
    role: "Inquiry Environment Coach",
    message:
      "I will help you move through the inquiry process, but I will not give the final answer for you. Start by clarifying the task question, the material scope, and the final product.",
    nudges: ["Treat the task as a negotiated inquiry problem, not as a simple multiple-choice question."],
    actions: ["Identify task boundaries", "Review materials", "Mark questions"]
  },
  materials: {
    role: "Materials Reading Coach",
    message:
      "While you read, I will help you distinguish facts, claims, and evidence. Record how each source affects your judgment.",
    nudges: ["Do not only copy conclusions. Note which viewpoint each source supports or challenges."],
    actions: ["Extract key evidence", "Mark items to verify", "Connect to your viewpoint"]
  },
  inquiry: {
    role: "Personal Pre-Inquiry Coach",
    message:
      "I will use questions to help you form your own initial thinking state instead of generating an answer directly.",
    nudges: ["If your view already feels certain, write the strongest counterexample that could challenge it."],
    actions: ["Question assumptions", "Surface uncertainty", "Expand stakeholders"]
  },
  artifact: {
    role: "Expression Coach",
    message:
      "I will help you turn what is in your head into an artifact someone else can understand. The goal is to express your reasoning, not package a final answer.",
    nudges: ["If a peer could see only one part, which diagram, example, or paragraph would best represent your thinking?"],
    actions: ["Organize structure", "Fill logic gaps", "Change expression format"]
  },
  comprehensibility: {
    role: "Comprehensibility Check Coach",
    message:
      "I will check from a peer's perspective whether they can understand your viewpoint, evidence, and uncertainty.",
    nudges: ["Name likely misunderstandings early so later feedback becomes more useful."],
    actions: ["Check background", "Check evidence links", "Suggest added materials"]
  },
  "peer-understanding": {
    role: "Peer Understanding Coach",
    message:
      "I will help you enter a peer's line of thinking before asking questions. The goal here is understanding, not immediate judgment.",
    nudges: ["Restate the author's view first, then write what you still do not understand."],
    actions: ["Generate reading path", "Locate key materials", "Ask clarifying questions"]
  },
  feedback: {
    role: "Feedback Coach",
    message:
      "I will help turn rough reactions into actionable feedback by naming value, evidence gaps, viewpoint connections, and revision suggestions.",
    nudges: ["Turn 'good job' into what is strong, why it is strong, and how it could be clearer."],
    actions: ["Improve feedback quality", "Separate feedback types", "Avoid judging for someone else"]
  },
  revision: {
    role: "Revision Coach",
    message:
      "I will help you explain why you revised. The reason for a revision is itself important learning evidence.",
    nudges: ["Connect each change to feedback, evidence, or a viewpoint shift whenever possible."],
    actions: ["Trace sources", "Explain reasons", "Record viewpoint change"]
  },
  group: {
    role: "Discussion Coach",
    message:
      "I will help the group notice viewpoint relationships, evidence gaps, and unresolved disagreements, but final decisions must come from the group.",
    nudges: ["Do not rush to unify the position. First turn disagreement into discussable questions."],
    actions: ["Map viewpoints", "Make disagreement visible", "Prompt evidence verification"]
  },
  reflection: {
    role: "Reflection Coach",
    message:
      "I will help you review how your viewpoint changed, who influenced you, and which questions remain unresolved.",
    nudges: ["Strong reflection explains how your understanding changed, not only what result you reached."],
    actions: ["Review trajectory", "Connect evidence", "Generate next steps"]
  }
};

export function getStageCoach(stage: TaskStage): StageCoach {
  return stageCoaches[stage];
}

export function getInquiryPrompts(): AssistPrompt[] {
  return [
    { id: "p1", label: "Viewpoint", prompt: "What view do you currently lean toward, and why?" },
    { id: "p2", label: "Uncertainty", prompt: "Which part are you still unsure about?" },
    { id: "p3", label: "Evidence", prompt: "Which materials or evidence does your judgment rely on?" },
    { id: "p4", label: "Counterargument", prompt: "If someone disagreed with you, where might they challenge your reasoning?" }
  ];
}

export function getComprehensibilitySuggestions(): AssistSuggestion[] {
  return [
    {
      id: "c1",
      title: "Add Background",
      detail: "Check whether peers need a term, case, or scenario explained before they can understand your viewpoint."
    },
    {
      id: "c2",
      title: "Connect Evidence",
      detail: "Explain how the evidence supports your conclusion instead of simply placing sources next to the artifact."
    },
    {
      id: "c3",
      title: "Show Uncertainty",
      detail: "Write down what is still uncertain. It can become an entry point for group discussion."
    }
  ];
}

export function getPeerUnderstandingPrompts(): AssistPrompt[] {
  return [
    { id: "u1", label: "Restate First", prompt: "Restate the author's core viewpoint in your own words." },
    { id: "u2", label: "Find Evidence", prompt: "Identify the evidence or material the author relies on most." },
    { id: "u3", label: "Leave Questions", prompt: "Record what you still do not understand before evaluating the work." }
  ];
}

export function getFeedbackPrompts(): AssistPrompt[] {
  return [
    { id: "f1", label: "Specific Value", prompt: "What specific idea did you learn from the other person's artifact?" },
    { id: "f2", label: "Evidence Suggestion", prompt: "Where would more material, data, or examples make the argument stronger?" },
    { id: "f3", label: "Viewpoint Connection", prompt: "How does their viewpoint connect or conflict with yours?" }
  ];
}

export function getGroupSummarySuggestions(): AssistSuggestion[] {
  return [
    {
      id: "g1",
      title: "Current Shared Question",
      detail: "The group has moved from whether to deploy surveillance toward the conditions under which it could be used."
    },
    {
      id: "g2",
      title: "Main Disagreement",
      detail: "Safety benefits, privacy boundaries, and students' right to know are the current negotiation points."
    },
    {
      id: "g3",
      title: "Next Step",
      detail: "Add data access permissions and an appeal process to the shared output."
    }
  ];
}
