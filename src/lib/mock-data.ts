import {
  ArtifactVersion,
  ClassGroup,
  ComprehensibilityCheck,
  ContributionLink,
  Course,
  Disagreement,
  EvidenceEpisode,
  GroupDecision,
  GroupDiscussionMessage,
  GroupWorkspace,
  InquiryTask,
  LearningGroup,
  PeerFeedback,
  PeerUnderstanding,
  PersonalArtifact,
  PersonalInquiry,
  Revision,
  SharedArtifact,
  SharedEvidence,
  TaskMaterial,
  User
} from "@/types/domain";

export const users: User[] = [
  { id: "u-teacher", name: "林老师", email: "lin@example.edu", role: "TEACHER", avatarColor: "#f97316" },
  { id: "u-a", name: "A 同学", email: "a@example.edu", role: "STUDENT", avatarColor: "#22c55e" },
  { id: "u-b", name: "B 同学", email: "b@example.edu", role: "STUDENT", avatarColor: "#6366f1" },
  { id: "u-c", name: "C 同学", email: "c@example.edu", role: "STUDENT", avatarColor: "#0ea5e9" },
  { id: "u-d", name: "D 同学", email: "d@example.edu", role: "STUDENT", avatarColor: "#eab308" }
];

export const courses: Course[] = [
  {
    id: "course-ai-ethics",
    title: "AI 与社会探究",
    description: "围绕 AI 技术、伦理、治理和社会影响进行协作探究。",
    teacherId: "u-teacher"
  }
];

export const classes: ClassGroup[] = [
  { id: "class-2026", courseId: "course-ai-ethics", name: "2026 春季班", term: "Spring 2026" }
];

export const groups: LearningGroup[] = [
  { id: "group-alpha", classId: "class-2026", name: "Alpha 小组", memberIds: ["u-a", "u-b", "u-c", "u-d"] }
];

export const tasks: InquiryTask[] = [
  {
    id: "task-surveillance",
    courseId: "course-ai-ethics",
    classId: "class-2026",
    title: "AI 校园监控是否应该进入学校？",
    description:
      "学生需要围绕安全、隐私、技术准确率、数据治理和学生权利展开协作探究，并形成有条件的治理建议。",
    inquiryQuestion: "学校是否应该部署 AI 校园监控系统？如果可以，边界和治理条件是什么？",
    finalOutputRequirement: "小组提交一份治理建议报告，说明观点整合、证据使用、风险限制和未解决问题。",
    currentStage: "group",
    dueDate: "2026-05-30",
    status: "ACTIVE"
  }
];

export const taskMaterials: TaskMaterial[] = [
  {
    id: "mat-policy",
    taskId: "task-surveillance",
    title: "校园数据治理政策节选",
    type: "ARTICLE",
    description: "介绍学校采集、保存和访问学生数据时应遵守的透明度与最小化原则。"
  },
  {
    id: "mat-case",
    taskId: "task-surveillance",
    title: "某地区校园安防系统案例",
    type: "CASE",
    description: "描述 AI 摄像头用于识别危险行为后的争议，包括误判、申诉和家长沟通。"
  },
  {
    id: "mat-data",
    taskId: "task-surveillance",
    title: "视觉识别准确率数据表",
    type: "DATA",
    description: "包含不同光照、遮挡和人群密度下识别准确率变化。"
  }
];

export const personalInquiries: PersonalInquiry[] = [
  {
    id: "inq-a",
    taskId: "task-surveillance",
    studentId: "u-a",
    initialPosition: "我倾向于支持有限场景使用 AI 监控，因为它可能提高校园安全响应速度。",
    reasoning: "如果系统只用于危险行为识别，并且有人类复核，安全收益可能大于风险。",
    uncertainties: ["数据保存多久才合理？", "误判责任由谁承担？"],
    assumptions: ["系统准确率足够高", "学校会公开使用规则"],
    stakeholders: ["学生", "教师", "家长", "学校管理者"],
    evidenceRefs: ["mat-case", "mat-data"]
  },
  {
    id: "inq-b",
    taskId: "task-surveillance",
    studentId: "u-b",
    initialPosition: "我反对全面部署，因为校园监控会改变学生对学校空间的信任感。",
    reasoning: "安全不能只看效率，数据被谁看见、保存多久、是否可申诉都影响学生权利。",
    uncertainties: ["学生是否能拒绝被监控？"],
    assumptions: ["监控会扩大管理权力"],
    stakeholders: ["学生", "家长", "第三方供应商"],
    evidenceRefs: ["mat-policy"]
  },
  {
    id: "inq-c",
    taskId: "task-surveillance",
    studentId: "u-c",
    initialPosition: "我认为技术可行性需要和治理条件分开讨论。",
    reasoning: "即使模型在部分场景有效，也不代表教育上应该无条件使用。",
    uncertainties: ["准确率阈值应该怎么设定？"],
    assumptions: ["不同场景的风险不同"],
    stakeholders: ["技术供应商", "学校管理者", "学生"],
    evidenceRefs: ["mat-data"]
  },
  {
    id: "inq-d",
    taskId: "task-surveillance",
    studentId: "u-d",
    initialPosition: "我担心 AI 监控会让学生长期处在被观察的压力中。",
    reasoning: "校园应该是学习和成长空间，不应该让学生觉得所有行为都会被算法记录。",
    uncertainties: ["心理压力有没有可量化证据？"],
    assumptions: ["被观察感会影响学生行为"],
    stakeholders: ["学生", "心理辅导老师", "教师"],
    evidenceRefs: ["mat-case"]
  }
];

export const personalArtifacts: PersonalArtifact[] = [
  {
    id: "art-a",
    taskId: "task-surveillance",
    studentId: "u-a",
    title: "有限场景 AI 监控治理流程图",
    currentVersionId: "ver-a-2",
    status: "PUBLISHED",
    materialIds: ["mat-case", "mat-data"]
  },
  {
    id: "art-b",
    taskId: "task-surveillance",
    studentId: "u-b",
    title: "隐私风险与学生权利说明",
    currentVersionId: "ver-b-1",
    status: "PUBLISHED",
    materialIds: ["mat-policy"]
  },
  {
    id: "art-c",
    taskId: "task-surveillance",
    studentId: "u-c",
    title: "准确率数据对治理边界的影响",
    currentVersionId: "ver-c-1",
    status: "PUBLISHED",
    materialIds: ["mat-data"]
  },
  {
    id: "art-d",
    taskId: "task-surveillance",
    studentId: "u-d",
    title: "被观察感与校园关系",
    currentVersionId: "ver-d-1",
    status: "PUBLISHED",
    materialIds: ["mat-case"]
  }
];

export const artifactVersions: ArtifactVersion[] = [
  {
    id: "ver-a-1",
    artifactId: "art-a",
    versionNumber: 1,
    contentType: "MARKDOWN",
    content: "我认为 AI 监控可以提高校园安全，尤其是在发现危险行为时。",
    changeSummary: "初始表达，只强调安全收益。",
    createdAt: "2026-05-12T09:00:00Z"
  },
  {
    id: "ver-a-2",
    artifactId: "art-a",
    versionNumber: 2,
    contentType: "MARKDOWN",
    content:
      "我支持有限场景使用 AI 监控，但必须满足透明告知、人工复核、数据最小化和保存期限要求。技术准确率不足时不应自动触发处罚。",
    changeSummary: "根据同伴反馈补充了隐私和治理条件。",
    createdAt: "2026-05-12T11:00:00Z"
  },
  {
    id: "ver-b-1",
    artifactId: "art-b",
    versionNumber: 1,
    contentType: "MARKDOWN",
    content: "AI 监控的核心风险是权力边界模糊。学生需要知情权、申诉权和数据删除机制。",
    changeSummary: "初始隐私风险分析。",
    createdAt: "2026-05-12T09:30:00Z"
  },
  {
    id: "ver-c-1",
    artifactId: "art-c",
    versionNumber: 1,
    contentType: "MARKDOWN",
    content: "准确率受环境影响很大，因此治理方案不能把模型输出当成最终判断。",
    changeSummary: "初始技术分析。",
    createdAt: "2026-05-12T09:35:00Z"
  },
  {
    id: "ver-d-1",
    artifactId: "art-d",
    versionNumber: 1,
    contentType: "MARKDOWN",
    content: "长期被监控可能改变学生行为，让学生从学习者变成被持续评估的对象。",
    changeSummary: "初始伦理视角。",
    createdAt: "2026-05-12T09:45:00Z"
  }
];

export const comprehensibilityChecks: ComprehensibilityCheck[] = [
  {
    id: "check-a",
    artifactVersionId: "ver-a-2",
    studentId: "u-a",
    coreIdeaClear: true,
    backgroundEnough: true,
    evidenceLinked: true,
    uncertaintyVisible: true,
    materialsLinked: true,
    possibleMisunderstanding: "同伴可能以为我是支持全面监控，所以我补充了有限场景和治理条件。",
    additionalMaterialNeeded: "需要补充数据保存期限的政策依据。"
  }
];

export const peerUnderstandings: PeerUnderstanding[] = [
  {
    id: "under-b-a",
    taskId: "task-surveillance",
    artifactId: "art-a",
    authorId: "u-a",
    reviewerId: "u-b",
    understoodCoreIdea: "A 不是支持全面监控，而是支持在有限场景下使用。",
    understoodUncertainty: "A 不确定数据保存多久和误判责任。",
    understoodEvidence: "A 用案例和准确率数据说明系统有安全收益，但也有条件限制。",
    unclearParts: "还不清楚谁可以访问监控数据。",
    discussionPotential: "可以把这个点放进小组治理机制。"
  }
];

export const peerFeedback: PeerFeedback[] = [
  {
    id: "fb-b-a",
    taskId: "task-surveillance",
    artifactId: "art-a",
    authorId: "u-a",
    reviewerId: "u-b",
    type: "EVIDENCE",
    content: "你的安全逻辑比较清楚，但隐私治理还需要具体规则，比如数据保存期限和访问权限。"
  },
  {
    id: "fb-d-a",
    taskId: "task-surveillance",
    artifactId: "art-a",
    authorId: "u-a",
    reviewerId: "u-d",
    type: "CONNECTION",
    content: "你的有限场景方案可以和我关于学生知情权的部分连接起来。"
  }
];

export const revisions: Revision[] = [
  {
    id: "rev-a",
    artifactId: "art-a",
    fromVersionId: "ver-a-1",
    toVersionId: "ver-a-2",
    studentId: "u-a",
    reasonType: "PEER_FEEDBACK",
    rationale: "B 指出隐私治理规则不够具体，所以我加入透明告知、人工复核和数据保存期限。",
    viewpointChanged: true
  }
];

export const workspaces: GroupWorkspace[] = [
  {
    id: "ws-alpha",
    taskId: "task-surveillance",
    groupId: "group-alpha",
    sharedQuestion: "在什么条件下，AI 校园监控可以被允许使用？",
    status: "BUILDING"
  }
];

export const discussionMessages: GroupDiscussionMessage[] = [
  {
    id: "msg-1",
    workspaceId: "ws-alpha",
    authorId: "u-b",
    moveType: "CHALLENGE",
    content: "如果学生不知道数据保存多久，这个系统就不能算透明。",
    createdAt: "2026-05-12T12:00:00Z"
  },
  {
    id: "msg-2",
    workspaceId: "ws-alpha",
    authorId: "u-c",
    moveType: "EVIDENCE",
    content: "准确率数据表显示拥挤场景下误判会增加，所以不能自动处罚。",
    createdAt: "2026-05-12T12:10:00Z"
  },
  {
    id: "msg-3",
    workspaceId: "ws-alpha",
    authorId: "u-d",
    moveType: "CONNECT",
    content: "我们可以把知情权和申诉机制作为使用条件，而不是简单说支持或反对。",
    createdAt: "2026-05-12T12:18:00Z"
  }
];

export const sharedEvidence: SharedEvidence[] = [
  {
    id: "ev-policy",
    workspaceId: "ws-alpha",
    title: "数据最小化原则",
    description: "采集的数据应限制在完成明确目的所需范围内。",
    addedById: "u-b",
    verificationStatus: "VERIFIED",
    relatedClaim: "学校不能无限制保存学生监控数据。"
  },
  {
    id: "ev-accuracy",
    workspaceId: "ws-alpha",
    title: "拥挤场景识别准确率下降",
    description: "数据表显示人群密度增加会降低识别稳定性。",
    addedById: "u-c",
    verificationStatus: "USED",
    relatedClaim: "模型输出不能直接作为处罚依据。"
  }
];

export const disagreements: Disagreement[] = [
  {
    id: "dis-safe-privacy",
    workspaceId: "ws-alpha",
    title: "安全收益是否足以支持部署？",
    description: "A 更重视安全响应，B 和 D 更担心隐私与被观察感。小组正在转向条件化方案。",
    status: "INTEGRATED",
    createdById: "u-b"
  }
];

export const groupDecisions: GroupDecision[] = [
  {
    id: "decision-1",
    workspaceId: "ws-alpha",
    title: "采用条件化立场",
    rationale: "小组不再二选一，而是提出限定场景、透明告知、人工复核、申诉机制和保存期限。",
    createdById: "u-d"
  }
];

export const sharedArtifacts: SharedArtifact[] = [
  {
    id: "shared-alpha",
    workspaceId: "ws-alpha",
    title: "AI 校园监控治理建议报告",
    status: "DRAFT",
    content:
      "## 小组立场\n\nAI 校园监控不应被全面部署。只有在限定场景、透明告知、数据最小化、人工复核、保存期限和申诉机制明确的情况下，才可以作为安全辅助工具使用。\n\n## 仍待解决\n\n谁有权访问监控数据，以及学生如何有效申诉。"
  }
];

export const contributionLinks: ContributionLink[] = [
  {
    id: "link-a",
    workspaceId: "ws-alpha",
    contributorId: "u-a",
    sourceType: "PERSONAL_ARTIFACT",
    sourceId: "art-a",
    description: "有限场景使用的框架进入小组最终立场。"
  },
  {
    id: "link-b",
    workspaceId: "ws-alpha",
    contributorId: "u-b",
    sourceType: "EVIDENCE",
    sourceId: "ev-policy",
    description: "数据最小化原则进入治理条件。"
  }
];

export const evidenceEpisodes: EvidenceEpisode[] = [
  {
    id: "ep-rev-a",
    taskId: "task-surveillance",
    groupId: "group-alpha",
    studentId: "u-a",
    type: "REVISION_FROM_FEEDBACK",
    title: "A 根据同伴反馈补充治理条件",
    description: "A 从只强调安全收益，修正为支持有限场景并加入透明告知、人工复核和保存期限。",
    sourceType: "Revision",
    sourceId: "rev-a",
    createdAt: "2026-05-12T11:05:00Z"
  },
  {
    id: "ep-integrated",
    taskId: "task-surveillance",
    groupId: "group-alpha",
    type: "DISAGREEMENT_INTEGRATED",
    title: "小组将支持/反对分歧转化为条件化治理方案",
    description: "围绕安全与隐私的分歧没有被简单投票解决，而是进入最终方案的边界条件。",
    sourceType: "Disagreement",
    sourceId: "dis-safe-privacy",
    createdAt: "2026-05-12T12:25:00Z"
  }
];

export function getCurrentStudent() {
  return users.find((user) => user.id === "u-a")!;
}

export function getCurrentTeacher() {
  return users.find((user) => user.id === "u-teacher")!;
}

export function getTask(taskId: string) {
  return tasks.find((task) => task.id === taskId);
}

export function getUser(userId: string) {
  return users.find((user) => user.id === userId);
}

export function getGroupForStudent(studentId: string) {
  return groups.find((group) => group.memberIds.includes(studentId));
}

export function getWorkspaceForTask(taskId: string) {
  return workspaces.find((workspace) => workspace.taskId === taskId);
}

export function getArtifactVersion(versionId: string) {
  return artifactVersions.find((version) => version.id === versionId);
}
