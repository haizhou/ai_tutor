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
  { id: "u-teacher", name: "Ms. Lin", email: "lin@example.edu", role: "TEACHER", avatarColor: "#f97316" },
  { id: "u-a", name: "Alex", email: "a@example.edu", role: "STUDENT", avatarColor: "#22c55e" },
  { id: "u-b", name: "Blair", email: "b@example.edu", role: "STUDENT", avatarColor: "#6366f1" },
  { id: "u-c", name: "Casey", email: "c@example.edu", role: "STUDENT", avatarColor: "#0ea5e9" },
  { id: "u-d", name: "Drew", email: "d@example.edu", role: "STUDENT", avatarColor: "#eab308" }
];

export const courses: Course[] = [
  {
    id: "course-ai-ethics",
    title: "AI and Society Inquiry",
    description: "A collaborative inquiry course about AI technology, ethics, governance, and social impact.",
    teacherId: "u-teacher"
  }
];

export const classes: ClassGroup[] = [
  { id: "class-2026", courseId: "course-ai-ethics", name: "Spring 2026 Cohort", term: "Spring 2026" }
];

export const groups: LearningGroup[] = [
  { id: "group-alpha", classId: "class-2026", name: "Alpha Group", memberIds: ["u-a", "u-b", "u-c", "u-d"] }
];

export const tasks: InquiryTask[] = [
  {
    id: "task-surveillance",
    courseId: "course-ai-ethics",
    classId: "class-2026",
    title: "Should AI Campus Surveillance Be Used in Schools?",
    description:
      "Students investigate safety, privacy, technical accuracy, data governance, and student rights, then build a conditional governance recommendation together.",
    inquiryQuestion:
      "Should schools deploy AI campus surveillance systems? If they can, what boundaries and governance conditions are necessary?",
    finalOutputRequirement:
      "Each group submits a governance recommendation report explaining how viewpoints were integrated, how evidence was used, what risks remain, and which questions are still unresolved.",
    currentStage: "group",
    dueDate: "2026-05-30",
    status: "ACTIVE"
  }
];

export const taskMaterials: TaskMaterial[] = [
  {
    id: "mat-policy",
    taskId: "task-surveillance",
    title: "Campus Data Governance Policy Excerpt",
    type: "ARTICLE",
    description: "Introduces transparency and data minimization principles for collecting, storing, and accessing student data."
  },
  {
    id: "mat-case",
    taskId: "task-surveillance",
    title: "District Campus Safety System Case",
    type: "CASE",
    description:
      "Describes a disputed use of AI cameras to identify risky behavior, including false positives, appeals, and parent communication."
  },
  {
    id: "mat-data",
    taskId: "task-surveillance",
    title: "Visual Recognition Accuracy Data Table",
    type: "DATA",
    description: "Shows how recognition accuracy changes under different lighting, occlusion, and crowd-density conditions."
  }
];

export const personalInquiries: PersonalInquiry[] = [
  {
    id: "inq-a",
    taskId: "task-surveillance",
    studentId: "u-a",
    initialPosition:
      "I lean toward allowing limited AI surveillance in specific safety scenarios because it may improve the speed of campus safety responses.",
    reasoning:
      "If the system is used only to identify immediate risk and every alert receives human review, the safety benefit may outweigh the risks.",
    uncertainties: ["How long should data be stored?", "Who is responsible when the system makes a false alert?"],
    assumptions: ["The system is accurate enough", "The school will publish clear usage rules"],
    stakeholders: ["Students", "Teachers", "Parents", "School administrators"],
    evidenceRefs: ["mat-case", "mat-data"]
  },
  {
    id: "inq-b",
    taskId: "task-surveillance",
    studentId: "u-b",
    initialPosition:
      "I oppose broad deployment because campus surveillance could change students' sense of trust in school spaces.",
    reasoning:
      "Safety should not be judged only by efficiency. Who sees the data, how long it is kept, and whether students can appeal all affect student rights.",
    uncertainties: ["Can students refuse to be monitored?"],
    assumptions: ["Surveillance expands administrative power"],
    stakeholders: ["Students", "Parents", "Third-party vendors"],
    evidenceRefs: ["mat-policy"]
  },
  {
    id: "inq-c",
    taskId: "task-surveillance",
    studentId: "u-c",
    initialPosition: "I think technical feasibility and governance conditions need to be discussed separately.",
    reasoning:
      "Even if the model works in some situations, that does not mean it should be used without limits in education.",
    uncertainties: ["What accuracy threshold should be required?"],
    assumptions: ["Different settings create different risks"],
    stakeholders: ["Technology vendors", "School administrators", "Students"],
    evidenceRefs: ["mat-data"]
  },
  {
    id: "inq-d",
    taskId: "task-surveillance",
    studentId: "u-d",
    initialPosition:
      "I worry that AI surveillance will place students under long-term pressure to feel constantly observed.",
    reasoning:
      "School should be a space for learning and growth, not a place where every action feels recorded and evaluated by an algorithm.",
    uncertainties: ["Is there measurable evidence about psychological pressure?"],
    assumptions: ["Feeling observed changes student behavior"],
    stakeholders: ["Students", "School counselors", "Teachers"],
    evidenceRefs: ["mat-case"]
  }
];

export const personalArtifacts: PersonalArtifact[] = [
  {
    id: "art-a",
    taskId: "task-surveillance",
    studentId: "u-a",
    title: "Limited-Use AI Surveillance Governance Flow",
    currentVersionId: "ver-a-2",
    status: "PUBLISHED",
    materialIds: ["mat-case", "mat-data"]
  },
  {
    id: "art-b",
    taskId: "task-surveillance",
    studentId: "u-b",
    title: "Privacy Risks and Student Rights Brief",
    currentVersionId: "ver-b-1",
    status: "PUBLISHED",
    materialIds: ["mat-policy"]
  },
  {
    id: "art-c",
    taskId: "task-surveillance",
    studentId: "u-c",
    title: "How Accuracy Data Shapes Governance Boundaries",
    currentVersionId: "ver-c-1",
    status: "PUBLISHED",
    materialIds: ["mat-data"]
  },
  {
    id: "art-d",
    taskId: "task-surveillance",
    studentId: "u-d",
    title: "Being Observed and School Relationships",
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
    content: "I think AI surveillance can improve campus safety, especially when it helps detect risky behavior quickly.",
    changeSummary: "Initial expression focused mostly on safety benefits.",
    createdAt: "2026-05-12T09:00:00Z"
  },
  {
    id: "ver-a-2",
    artifactId: "art-a",
    versionNumber: 2,
    contentType: "MARKDOWN",
    content:
      "I support limited AI surveillance only if the school provides transparent notice, human review, data minimization, and clear retention limits. Low-confidence model output should never trigger automatic punishment.",
    changeSummary: "Added privacy and governance conditions after peer feedback.",
    createdAt: "2026-05-12T11:00:00Z"
  },
  {
    id: "ver-b-1",
    artifactId: "art-b",
    versionNumber: 1,
    contentType: "MARKDOWN",
    content:
      "The central risk of AI surveillance is blurry power boundaries. Students need notice, appeal rights, and a clear mechanism for deleting data.",
    changeSummary: "Initial analysis of privacy risks.",
    createdAt: "2026-05-12T09:30:00Z"
  },
  {
    id: "ver-c-1",
    artifactId: "art-c",
    versionNumber: 1,
    contentType: "MARKDOWN",
    content:
      "Accuracy is strongly affected by the environment, so governance cannot treat model output as final judgment.",
    changeSummary: "Initial technical analysis.",
    createdAt: "2026-05-12T09:35:00Z"
  },
  {
    id: "ver-d-1",
    artifactId: "art-d",
    versionNumber: 1,
    contentType: "MARKDOWN",
    content:
      "Long-term monitoring may change student behavior and turn learners into objects of continuous evaluation.",
    changeSummary: "Initial ethical perspective.",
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
    possibleMisunderstanding:
      "Peers might think I support broad surveillance, so I added limits, scenarios, and governance conditions.",
    additionalMaterialNeeded: "I still need stronger policy evidence about data retention limits."
  }
];

export const peerUnderstandings: PeerUnderstanding[] = [
  {
    id: "under-b-a",
    taskId: "task-surveillance",
    artifactId: "art-a",
    authorId: "u-a",
    reviewerId: "u-b",
    understoodCoreIdea: "Alex is not supporting blanket surveillance, but limited use in specific scenarios.",
    understoodUncertainty: "Alex is unsure about retention periods and responsibility for false alerts.",
    understoodEvidence:
      "Alex uses the case and accuracy data to argue there may be safety benefits, but only under strict limits.",
    unclearParts: "It is still unclear who can access the surveillance data.",
    discussionPotential: "The group can turn this point into a governance mechanism."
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
    content:
      "Your safety logic is clear, but the privacy governance rules need more detail, such as retention limits and access permissions."
  },
  {
    id: "fb-d-a",
    taskId: "task-surveillance",
    artifactId: "art-a",
    authorId: "u-a",
    reviewerId: "u-d",
    type: "CONNECTION",
    content: "Your limited-use proposal connects well with my point about students' right to know when they are being monitored."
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
    rationale:
      "Blair pointed out that privacy governance was not specific enough, so I added transparent notice, human review, and retention limits.",
    viewpointChanged: true
  }
];

export const workspaces: GroupWorkspace[] = [
  {
    id: "ws-alpha",
    taskId: "task-surveillance",
    groupId: "group-alpha",
    sharedQuestion: "Under what conditions, if any, should AI campus surveillance be allowed?",
    status: "BUILDING"
  }
];

export const discussionMessages: GroupDiscussionMessage[] = [
  {
    id: "msg-1",
    workspaceId: "ws-alpha",
    authorId: "u-b",
    moveType: "CHALLENGE",
    content: "If students do not know how long the data is stored, the system cannot be considered transparent.",
    createdAt: "2026-05-12T12:00:00Z"
  },
  {
    id: "msg-2",
    workspaceId: "ws-alpha",
    authorId: "u-c",
    moveType: "EVIDENCE",
    content:
      "The accuracy table shows more false alerts in crowded conditions, so model output should not automatically trigger punishment.",
    createdAt: "2026-05-12T12:10:00Z"
  },
  {
    id: "msg-3",
    workspaceId: "ws-alpha",
    authorId: "u-d",
    moveType: "CONNECT",
    content:
      "We can make notice and appeals part of the usage conditions instead of saying only yes or no.",
    createdAt: "2026-05-12T12:18:00Z"
  }
];

export const sharedEvidence: SharedEvidence[] = [
  {
    id: "ev-policy",
    workspaceId: "ws-alpha",
    title: "Data Minimization Principle",
    description: "Collected data should be limited to what is necessary for a clearly defined purpose.",
    addedById: "u-b",
    verificationStatus: "VERIFIED",
    relatedClaim: "Schools should not store student surveillance data indefinitely."
  },
  {
    id: "ev-accuracy",
    workspaceId: "ws-alpha",
    title: "Accuracy Drops in Crowded Conditions",
    description: "The data table shows that higher crowd density reduces recognition stability.",
    addedById: "u-c",
    verificationStatus: "USED",
    relatedClaim: "Model output should not be used directly as the basis for punishment."
  }
];

export const disagreements: Disagreement[] = [
  {
    id: "dis-safe-privacy",
    workspaceId: "ws-alpha",
    title: "Are safety benefits strong enough to justify deployment?",
    description:
      "Alex focuses on safety response, while Blair and Drew are more concerned about privacy and the feeling of being watched. The group is moving toward a conditional proposal.",
    status: "INTEGRATED",
    createdById: "u-b"
  }
];

export const groupDecisions: GroupDecision[] = [
  {
    id: "decision-1",
    workspaceId: "ws-alpha",
    title: "Adopt a Conditional Position",
    rationale:
      "The group will not frame the answer as a simple yes or no. The recommendation will require limited scenarios, transparent notice, human review, appeals, and retention limits.",
    createdById: "u-d"
  }
];

export const sharedArtifacts: SharedArtifact[] = [
  {
    id: "shared-alpha",
    workspaceId: "ws-alpha",
    title: "AI Campus Surveillance Governance Recommendation",
    status: "DRAFT",
    content:
      "## Group Position\n\nAI campus surveillance should not be deployed broadly. It may be used only as a safety support tool when the school defines limited scenarios, transparent notice, data minimization, human review, retention limits, and an appeal process.\n\n## Still Unresolved\n\nWho has permission to access surveillance data, and how can students appeal effectively?"
  }
];

export const contributionLinks: ContributionLink[] = [
  {
    id: "link-a",
    workspaceId: "ws-alpha",
    contributorId: "u-a",
    sourceType: "PERSONAL_ARTIFACT",
    sourceId: "art-a",
    description: "The limited-use framework from Alex's artifact became part of the group position."
  },
  {
    id: "link-b",
    workspaceId: "ws-alpha",
    contributorId: "u-b",
    sourceType: "EVIDENCE",
    sourceId: "ev-policy",
    description: "The data minimization principle became one of the governance conditions."
  }
];

export const evidenceEpisodes: EvidenceEpisode[] = [
  {
    id: "ep-rev-a",
    taskId: "task-surveillance",
    groupId: "group-alpha",
    studentId: "u-a",
    type: "REVISION_FROM_FEEDBACK",
    title: "Alex added governance conditions after peer feedback",
    description:
      "Alex revised an argument that only emphasized safety benefits into a limited-use position with transparent notice, human review, and retention limits.",
    sourceType: "Revision",
    sourceId: "rev-a",
    createdAt: "2026-05-12T11:05:00Z"
  },
  {
    id: "ep-integrated",
    taskId: "task-surveillance",
    groupId: "group-alpha",
    type: "DISAGREEMENT_INTEGRATED",
    title: "The group turned a support-versus-oppose disagreement into a conditional governance plan",
    description:
      "The safety-versus-privacy disagreement was not resolved by a simple vote. It became a set of boundary conditions in the final proposal.",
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
