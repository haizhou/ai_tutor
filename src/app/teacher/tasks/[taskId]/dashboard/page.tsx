import Link from "next/link";
import {
  ArrowRight,
  Activity,
  Bell,
  CheckCircle2,
  FileText,
  MessageSquareText,
  Network,
  PencilLine,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  UsersRound,
  Zap
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import {
  TeacherEvidenceInsight,
  TeacherEventInsight,
  TeacherLiveAnalytics,
  TeacherMoveInsight,
  TeacherStudentInsight
} from "@/components/teacher/TeacherLiveAnalytics";
import {
  artifactVersions,
  contributionLinks,
  discussionMessages,
  getArtifactVersion,
  getUser,
  groups,
  personalArtifacts,
  personalInquiries,
  sharedEvidence,
  workspaces
} from "@/lib/mock-data";
import { getTeacherDashboard } from "@/lib/services/dashboard";

interface PageProps {
  params: Promise<{ taskId: string }>;
}

const stageNodes = [
  { label: "Materials", icon: <FileText size={15} /> },
  { label: "Inquiry", icon: <Search size={15} /> },
  { label: "Artifact", icon: <PencilLine size={15} /> },
  { label: "Check", icon: <CheckCircle2 size={15} /> },
  { label: "Understand", icon: <MessageSquareText size={15} /> },
  { label: "Feedback", icon: <PencilLine size={15} /> },
  { label: "Revision", icon: <RefreshCw size={15} /> },
  { label: "Group", icon: <UsersRound size={15} /> },
  { label: "Reflect", icon: <Sparkles size={15} /> }
];

const studentProfiles: Record<string, TeacherStudentInsight["metrics"]> = {
  "u-a": { inquiry: 92, expression: 86, understanding: 74, feedback: 72, revision: 88, contribution: 91 },
  "u-b": { inquiry: 84, expression: 78, understanding: 88, feedback: 93, revision: 68, contribution: 82 },
  "u-c": { inquiry: 78, expression: 82, understanding: 70, feedback: 66, revision: 72, contribution: 76 },
  "u-d": { inquiry: 81, expression: 76, understanding: 84, feedback: 79, revision: 64, contribution: 74 }
};

export default async function TeacherDashboardPage({ params }: PageProps) {
  const { taskId } = await params;
  const dashboard = getTeacherDashboard(taskId);
  const task = dashboard.task!;
  const workspace = workspaces.find((item) => item.taskId === taskId)!;
  const group = groups.find((item) => item.id === workspace.groupId)!;
  const groupMessages = discussionMessages.filter((message) => message.workspaceId === workspace.id);
  const moveCounts = groupMessages.reduce<Record<string, number>>((acc, message) => {
    acc[message.moveType] = (acc[message.moveType] ?? 0) + 1;
    return acc;
  }, {});
  const moves: TeacherMoveInsight[] = Object.entries(moveCounts).map(([label, count]) => ({ label, count }));
  const students: TeacherStudentInsight[] = group.memberIds.map((memberId) => {
    const user = getUser(memberId)!;
    const inquiry = personalInquiries.find((item) => item.taskId === taskId && item.studentId === memberId);
    const artifact = personalArtifacts.find((item) => item.taskId === taskId && item.studentId === memberId);
    const currentVersion = artifact ? getArtifactVersion(artifact.currentVersionId) : artifactVersions[0];

    return {
      id: user.id,
      name: user.name,
      color: user.avatarColor,
      position: inquiry?.initialPosition ?? "No position submitted yet.",
      artifactTitle: artifact?.title ?? currentVersion?.changeSummary ?? "Draft not submitted",
      metrics: studentProfiles[user.id] ?? { inquiry: 70, expression: 70, understanding: 70, feedback: 70, revision: 70, contribution: 70 }
    };
  });
  const events: TeacherEventInsight[] = dashboard.episodes.map((episode) => ({
    id: episode.id,
    type: episode.type,
    title: episode.title,
    detail: episode.description,
    actor: episode.studentId ? getUser(episode.studentId)?.name ?? group.name : group.name,
    time: episode.createdAt.slice(0, 16).replace("T", " ")
  }));
  const evidence: TeacherEvidenceInsight[] = sharedEvidence
    .filter((item) => item.workspaceId === workspace.id)
    .map((item) => ({
      id: item.id,
      title: item.title,
      status: item.verificationStatus,
      claim: item.relatedClaim,
      owner: getUser(item.addedById)?.name ?? "Group"
    }));
  const totalMoves = moves.reduce((sum, item) => sum + item.count, 0);

  return (
    <AppShell mode="teacher">
      <div className="teacher-console">
        <section className="teacher-future-cockpit">
          <div className="teacher-future-bg" aria-hidden="true" />
          <div className="teacher-future-copy">
            <div className="teacher-future-status">
              <span />
              Live classroom intelligence
            </div>
            <h1>{task.title}</h1>
            <p>{task.inquiryQuestion}</p>
            <div className="teacher-future-command">
              <div>
                <span>AI Command</span>
                <strong>Operationalize the group's governance rules before final writing.</strong>
              </div>
              <Link href={`/teacher/tasks/${taskId}/groups/group-alpha`}>
                Open Evidence Layer
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>

          <div className="teacher-holo-core" aria-label="Live learning system visualization">
            <div className="teacher-holo-rings">
              <span className="ring ring-one" />
              <span className="ring ring-two" />
              <span className="ring ring-three" />
              <span className="scan" />
              <span className="teacher-orbit-particle particle-one" />
              <span className="teacher-orbit-particle particle-two" />
              <span className="teacher-orbit-particle particle-three" />
              <div className="teacher-holo-center">
                <strong>84</strong>
                <span>Learning Pulse</span>
              </div>
              {students.map((student, index) => (
                <button
                  className={`teacher-holo-node node-${index + 1}`}
                  key={student.id}
                  style={{ borderColor: student.color, color: student.color }}
                  type="button"
                >
                  <span>{student.name[0]}</span>
                  <strong>{student.metrics.contribution}</strong>
                </button>
              ))}
            </div>
            <svg className="teacher-holo-links" viewBox="0 0 420 420" aria-hidden="true">
              <line x1="210" y1="210" x2="210" y2="35" />
              <line x1="210" y1="210" x2="366" y2="178" />
              <line x1="210" y1="210" x2="316" y2="350" />
              <line x1="210" y1="210" x2="70" y2="314" />
            </svg>
            <div className="teacher-holo-footer">
              <span><Activity size={15} />{totalMoves} discussion moves</span>
              <span><ShieldCheck size={15} />{evidence.length} verified evidence cards</span>
              <span><Zap size={15} />{dashboard.episodes.length} learning episodes</span>
            </div>
            <div className="teacher-signal-wave" aria-hidden="true">
              {[42, 64, 38, 80, 54, 92, 48, 74, 62, 88, 46, 70].map((height, index) => (
                <i key={`${height}-${index}`} style={{ height: `${height}%` }} />
              ))}
            </div>
          </div>

          <aside className="teacher-future-side">
            <div className="teacher-future-card alert">
              <span>Priority Intervention</span>
              <strong>Define access, retention, and appeal rules</strong>
              <p>The group has a strong conditional position, but the governance mechanism is still abstract.</p>
            </div>
            <div className="teacher-future-card">
              <span>Stage Vector</span>
              <div className="teacher-future-stage-strip">
                {stageNodes.map((stage, index) => (
                  <i className={index < 7 ? "done" : index === 7 ? "current" : ""} key={stage.label} title={stage.label} />
                ))}
              </div>
              <p>Current phase: group synthesis and shared output construction.</p>
            </div>
            <div className="teacher-future-card compact-metrics">
              <div><strong>{students.length}</strong><span>Students</span></div>
              <div><strong>{evidence.length}</strong><span>Evidence</span></div>
              <div><strong>{contributionLinks.length}</strong><span>Links</span></div>
            </div>
            <div className="teacher-telemetry-card">
              <span>Signal Telemetry</span>
              <div>
                <strong>Reasoning</strong>
                <i style={{ width: "86%" }} />
              </div>
              <div>
                <strong>Evidence</strong>
                <i style={{ width: "78%" }} />
              </div>
              <div>
                <strong>Revision</strong>
                <i style={{ width: "72%" }} />
              </div>
            </div>
          </aside>
        </section>

        <section className="teacher-alert-command" aria-label="Priority intervention alert">
          <div className="teacher-alert-icon">
            <Bell size={22} />
          </div>
          <div className="teacher-alert-copy">
            <span>Priority Alert</span>
            <strong>Governance rules are still abstract.</strong>
            <p>Before the group finalizes its recommendation, ask them to define who can access data, how long records are retained, and how students can appeal.</p>
          </div>
          <Link className="teacher-alert-action" href={`/teacher/tasks/${taskId}/groups/group-alpha`}>
            Open Group Workspace
            <ArrowRight size={17} />
          </Link>
        </section>

        <TeacherLiveAnalytics
          contributionLinks={contributionLinks.filter((item) => item.workspaceId === workspace.id).length}
          events={events}
          evidence={evidence}
          moves={moves}
          students={students}
          taskId={taskId}
        />

        <section className="teacher-insight-panels">
          <article className="teacher-panel teacher-evidence-priority">
            <div className="teacher-panel-header">
              <div>
                <div className="teacher-eyebrow">Evidence Priorities</div>
                <h3>What the group needs before submitting</h3>
              </div>
              <Network size={18} color="#2f6fed" />
            </div>
            <div className="teacher-priority-list">
              {[
                ["Access rule", "Who can inspect or export student surveillance records?", 82],
                ["Retention limit", "How long can the school store event data?", 74],
                ["Appeal path", "What can a student do after a false alert?", 61]
              ].map(([title, detail, score]) => (
                <div className="teacher-priority-item" key={title}>
                  <div>
                    <strong>{title}</strong>
                    <span>{detail}</span>
                  </div>
                  <i style={{ "--priority": `${score}%` } as React.CSSProperties} />
                  <em>{score}%</em>
                </div>
              ))}
            </div>
          </article>

          <article className="teacher-panel teacher-readiness-panel">
            <div className="teacher-panel-header">
              <div>
                <div className="teacher-eyebrow">Group Readiness</div>
                <h3>Submission risk map</h3>
              </div>
              <Sparkles size={18} color="#21a985" />
            </div>
            <div className="teacher-readiness-grid">
              {[
                ["Claim alignment", "Strong", 88],
                ["Evidence grounding", "Medium", 72],
                ["Policy specificity", "Weak", 46],
                ["Revision uptake", "Strong", 84]
              ].map(([label, status, value]) => (
                <div className="teacher-readiness-cell" key={label}>
                  <span>{label}</span>
                  <strong>{status}</strong>
                  <i style={{ height: `${value}%` }} />
                </div>
              ))}
            </div>
          </article>
        </section>
      </div>
    </AppShell>
  );
}
