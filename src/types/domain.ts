export type UserRole = "STUDENT" | "TEACHER" | "ADMIN";

export type TaskStage =
  | "overview"
  | "materials"
  | "inquiry"
  | "artifact"
  | "comprehensibility"
  | "peer-understanding"
  | "feedback"
  | "revision"
  | "group"
  | "reflection";

export type FeedbackType =
  | "VALUE"
  | "CLARIFICATION"
  | "EVIDENCE"
  | "DISAGREEMENT"
  | "CONNECTION"
  | "REVISION";

export type DiscussionMove =
  | "CLAIM"
  | "EVIDENCE"
  | "CLARIFY"
  | "CHALLENGE"
  | "CONNECT"
  | "DISAGREEMENT"
  | "DECISION"
  | "UNRESOLVED";

export type EvidenceStatus = "PENDING" | "VERIFIED" | "CONTESTED" | "USED";

export type DisagreementStatus =
  | "NEW"
  | "DISCUSSING"
  | "TEMP_RESOLVED"
  | "KEPT_OPEN"
  | "INTEGRATED";

export type EpisodeType =
  | "VIEWPOINT_SHIFT"
  | "REVISION_FROM_FEEDBACK"
  | "EVIDENCE_ADDED"
  | "DISAGREEMENT_CREATED"
  | "DISAGREEMENT_INTEGRATED"
  | "CONTRIBUTION_LINKED"
  | "UNVERIFIED_AI_CLAIM";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarColor: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  teacherId: string;
}

export interface ClassGroup {
  id: string;
  courseId: string;
  name: string;
  term: string;
}

export interface LearningGroup {
  id: string;
  classId: string;
  name: string;
  memberIds: string[];
}

export interface InquiryTask {
  id: string;
  courseId: string;
  classId: string;
  title: string;
  description: string;
  inquiryQuestion: string;
  finalOutputRequirement: string;
  currentStage: TaskStage;
  dueDate: string;
  status: "DRAFT" | "ACTIVE" | "ARCHIVED";
}

export interface TaskMaterial {
  id: string;
  taskId: string;
  title: string;
  type: "ARTICLE" | "DATA" | "CASE" | "VIDEO" | "LINK";
  description: string;
  url?: string;
}

export interface PersonalInquiry {
  id: string;
  taskId: string;
  studentId: string;
  initialPosition: string;
  reasoning: string;
  uncertainties: string[];
  assumptions: string[];
  stakeholders: string[];
  evidenceRefs: string[];
}

export interface ArtifactVersion {
  id: string;
  artifactId: string;
  versionNumber: number;
  contentType: "MARKDOWN" | "FILE" | "LINK";
  content: string;
  changeSummary: string;
  createdAt: string;
}

export interface PersonalArtifact {
  id: string;
  taskId: string;
  studentId: string;
  title: string;
  currentVersionId: string;
  status: "DRAFT" | "PUBLISHED";
  materialIds: string[];
}

export interface ComprehensibilityCheck {
  id: string;
  artifactVersionId: string;
  studentId: string;
  coreIdeaClear: boolean;
  backgroundEnough: boolean;
  evidenceLinked: boolean;
  uncertaintyVisible: boolean;
  materialsLinked: boolean;
  possibleMisunderstanding: string;
  additionalMaterialNeeded: string;
}

export interface PeerUnderstanding {
  id: string;
  taskId: string;
  artifactId: string;
  authorId: string;
  reviewerId: string;
  understoodCoreIdea: string;
  understoodUncertainty: string;
  understoodEvidence: string;
  unclearParts: string;
  discussionPotential: string;
}

export interface PeerFeedback {
  id: string;
  taskId: string;
  artifactId: string;
  authorId: string;
  reviewerId: string;
  type: FeedbackType;
  content: string;
}

export interface Revision {
  id: string;
  artifactId: string;
  fromVersionId: string;
  toVersionId: string;
  studentId: string;
  reasonType: string;
  rationale: string;
  viewpointChanged: boolean;
}

export interface GroupWorkspace {
  id: string;
  taskId: string;
  groupId: string;
  sharedQuestion: string;
  status: "ALIGNING" | "DISCUSSING" | "BUILDING" | "SUBMITTED";
}

export interface GroupDiscussionMessage {
  id: string;
  workspaceId: string;
  authorId: string;
  moveType: DiscussionMove;
  content: string;
  createdAt: string;
}

export interface SharedEvidence {
  id: string;
  workspaceId: string;
  title: string;
  sourceUrl?: string;
  description: string;
  addedById: string;
  verificationStatus: EvidenceStatus;
  relatedClaim: string;
}

export interface Disagreement {
  id: string;
  workspaceId: string;
  title: string;
  description: string;
  status: DisagreementStatus;
  createdById: string;
}

export interface GroupDecision {
  id: string;
  workspaceId: string;
  title: string;
  rationale: string;
  createdById: string;
}

export interface SharedArtifact {
  id: string;
  workspaceId: string;
  title: string;
  content: string;
  status: "DRAFT" | "READY";
}

export interface ContributionLink {
  id: string;
  workspaceId: string;
  contributorId: string;
  sourceType: "PERSONAL_ARTIFACT" | "PEER_FEEDBACK" | "DISCUSSION" | "EVIDENCE";
  sourceId: string;
  description: string;
}

export interface EvidenceEpisode {
  id: string;
  taskId: string;
  groupId?: string;
  studentId?: string;
  type: EpisodeType;
  title: string;
  description: string;
  sourceType: string;
  sourceId: string;
  createdAt: string;
}

export interface AssistPrompt {
  id: string;
  label: string;
  prompt: string;
}

export interface AssistSuggestion {
  id: string;
  title: string;
  detail: string;
}
