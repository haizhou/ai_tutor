import { AssistPrompt, AssistSuggestion } from "@/types/domain";
import { TaskStage } from "@/types/domain";

export interface StageCoach {
  role: string;
  message: string;
  nudges: string[];
  actions: string[];
}

const stageCoaches: Record<TaskStage, StageCoach> = {
  overview: {
    role: "探究环境助教",
    message: "我会陪你走完整个探究流程，但不会替你给最终答案。先确认任务问题、材料范围和最终产出。",
    nudges: ["把任务理解成一个需要协商的问题，而不是一道选择题。"],
    actions: ["识别任务边界", "查看材料", "标记疑问"]
  },
  materials: {
    role: "材料阅读助教",
    message: "阅读时我会帮你区分事实、观点和证据。先记录材料如何影响你的判断。",
    nudges: ["不要只摘结论，记下这条材料支持或挑战了哪个观点。"],
    actions: ["提取关键证据", "标记待验证", "连接个人观点"]
  },
  inquiry: {
    role: "个人预探究助教",
    message: "我会通过追问帮助你形成自己的初始 thinking state，而不是直接生成答案。",
    nudges: ["如果你的观点已经很确定，试着写出最可能推翻它的反例。"],
    actions: ["追问假设", "暴露不确定", "扩展 stakeholder"]
  },
  artifact: {
    role: "表达助教",
    message: "我会帮你把脑子里的想法变成别人可以理解的作品。重点是表达你的 reasoning，不是包装答案。",
    nudges: ["如果同伴只能看一个部分，哪个图、例子或段落最能代表你的想法？"],
    actions: ["梳理结构", "补齐跳步", "转换表达形式"]
  },
  comprehensibility: {
    role: "可理解性检查助教",
    message: "我会站在同伴视角检查：他们能不能理解你的观点、证据和不确定点。",
    nudges: ["把容易被误解的地方提前说出来，会让后面的反馈更有质量。"],
    actions: ["检查背景", "检查证据连接", "建议补充材料"]
  },
  "peer-understanding": {
    role: "同伴理解助教",
    message: "我会帮助你先进入同伴的思路，再提出问题。这里的目标是理解，不是马上评判。",
    nudges: ["先复述对方观点，再写你没理解的地方。"],
    actions: ["生成阅读路径", "定位关键材料", "提出澄清问题"]
  },
  feedback: {
    role: "反馈助教",
    message: "我会把笼统反馈推进成可行动反馈：指出价值、证据缺口、观点连接和修正建议。",
    nudges: ["把“很好”改成“好在哪里、为什么、还能怎么更清楚”。"],
    actions: ["提升反馈质量", "区分反馈类型", "避免替人下判断"]
  },
  revision: {
    role: "修正助教",
    message: "我会帮助你说明为什么修改。修正理由本身就是重要学习证据。",
    nudges: ["每次修改都尽量连接到一条反馈、一个证据或一次观点变化。"],
    actions: ["追踪来源", "说明理由", "记录观点变化"]
  },
  group: {
    role: "讨论助教",
    message: "我会帮助小组看见观点关系、证据缺口和未解决分歧，但最终决定必须由小组做出。",
    nudges: ["不要急着统一立场，先把分歧变成可讨论的问题。"],
    actions: ["整理观点地图", "显化分歧", "提醒证据验证"]
  },
  reflection: {
    role: "反思助教",
    message: "我会帮助你回看观点如何变化、谁影响了你、哪些问题仍未解决。",
    nudges: ["好的反思不是总结结果，而是解释你的理解如何发生变化。"],
    actions: ["回看轨迹", "连接证据", "生成下一步计划"]
  }
};

export function getStageCoach(stage: TaskStage): StageCoach {
  return stageCoaches[stage];
}

export function getInquiryPrompts(): AssistPrompt[] {
  return [
    { id: "p1", label: "观点", prompt: "你目前倾向什么观点？为什么？" },
    { id: "p2", label: "不确定", prompt: "哪一点你还没有把握？" },
    { id: "p3", label: "证据", prompt: "你的判断依赖了哪些材料或证据？" },
    { id: "p4", label: "反驳", prompt: "如果有人不同意你，可能会从哪里反驳？" }
  ];
}

export function getComprehensibilitySuggestions(): AssistSuggestion[] {
  return [
    {
      id: "c1",
      title: "补足背景",
      detail: "检查同伴是否需要先了解术语、案例或场景，才能理解你的观点。"
    },
    {
      id: "c2",
      title: "连接证据",
      detail: "说明证据如何支持你的结论，避免只把材料堆在作品旁边。"
    },
    {
      id: "c3",
      title: "暴露不确定点",
      detail: "把仍然不确定的地方写出来，它会成为小组讨论的入口。"
    }
  ];
}

export function getPeerUnderstandingPrompts(): AssistPrompt[] {
  return [
    { id: "u1", label: "先复述", prompt: "先用自己的话复述作者的核心观点。" },
    { id: "u2", label: "找依据", prompt: "指出作者最依赖的证据或材料。" },
    { id: "u3", label: "留问题", prompt: "记录你还没有理解的地方，而不是马上评价。" }
  ];
}

export function getFeedbackPrompts(): AssistPrompt[] {
  return [
    { id: "f1", label: "具体价值", prompt: "你从对方作品中学到了什么具体想法？" },
    { id: "f2", label: "证据建议", prompt: "哪一处需要更多材料、数据或案例支持？" },
    { id: "f3", label: "观点连接", prompt: "对方观点和你的观点有什么连接或冲突？" }
  ];
}

export function getGroupSummarySuggestions(): AssistSuggestion[] {
  return [
    {
      id: "g1",
      title: "当前共同问题",
      detail: "小组已经把问题从是否部署，推进到什么条件下可以使用。"
    },
    {
      id: "g2",
      title: "主要分歧",
      detail: "安全收益、隐私边界和学生知情权是当前最关键的协商点。"
    },
    {
      id: "g3",
      title: "下一步",
      detail: "建议把数据访问权限和申诉机制写入共同产出。"
    }
  ];
}
