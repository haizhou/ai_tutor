import Link from "next/link";
import {
  Archive,
  Bot,
  CheckCircle2,
  Circle,
  Clock3,
  FileText,
  FolderOpen,
  Home,
  MessageSquare,
  PencilLine,
  RefreshCw,
  Search,
  Settings,
  Sparkles,
  UserPlus,
  UsersRound
} from "lucide-react";
import { ReactNode } from "react";
import { getTask } from "@/lib/mock-data";
import { getStageState, StageState } from "@/lib/student-progress";
import { TaskStage } from "@/types/domain";
import { BrevityMark } from "@/components/brand/BrevityMark";

const personalStages: Array<{ id: TaskStage; label: string; icon: ReactNode }> = [
  { id: "materials", label: "Read Materials", icon: <FileText size={15} /> },
  { id: "inquiry", label: "Personal Pre-Inquiry", icon: <Search size={15} /> },
  { id: "artifact", label: "Personal Expression", icon: <Sparkles size={15} /> },
  { id: "comprehensibility", label: "Comprehensibility Check", icon: <CheckCircle2 size={15} /> }
];

const groupStages: Array<{ id: TaskStage; label: string; icon: ReactNode }> = [
  { id: "peer-understanding", label: "Peer Understanding", icon: <MessageSquare size={15} /> },
  { id: "feedback", label: "Peer Feedback", icon: <PencilLine size={15} /> },
  { id: "revision", label: "Personal Revision", icon: <RefreshCw size={15} /> },
  { id: "group", label: "Group Discussion", icon: <UsersRound size={15} /> },
  { id: "reflection", label: "Final Reflection", icon: <CheckCircle2 size={15} /> }
];

interface StudentWorkspaceShellProps {
  activeArea?: "home" | "coach" | "community" | "resources";
  activeStage?: TaskStage;
  children: ReactNode;
  taskId: string;
}

export function StudentWorkspaceShell({ activeArea, activeStage, children, taskId }: StudentWorkspaceShellProps) {
  const resolvedArea = activeArea ?? (activeStage ? "coach" : "home");
  const showCoachNav = resolvedArea === "coach";
  const task = getTask(taskId);
  const currentTaskStage = task?.currentStage ?? activeStage ?? "materials";

  function renderStageStatus(state: StageState) {
    if (state === "done") return <CheckCircle2 className="learning-status-icon" size={14} />;
    if (state === "current") return <Clock3 className="learning-status-icon" size={14} />;
    return <Circle className="learning-status-icon" size={14} />;
  }

  return (
    <div className={`student-workspace-shell ${showCoachNav ? "with-secondary-nav" : "compact-nav"}`}>
      <aside className="app-icon-rail" aria-label="Primary workspace">
        <Link className="student-rail-brand" href="/" aria-label="brevity">
          <BrevityMark className="brand-mark-student-rail" />
        </Link>
        <Link className={`icon-rail-button ${resolvedArea === "home" ? "active" : ""}`} href={`/student/tasks/${taskId}/dashboard`} title="Home">
          <Home size={20} />
        </Link>
        <Link className={`icon-rail-button ${resolvedArea === "coach" ? "active" : ""}`} href={`/student/tasks/${taskId}/materials`} title="AI Coach">
          <Bot size={20} />
        </Link>
        <Link className={`icon-rail-button ${resolvedArea === "community" ? "active" : ""}`} href={`/student/tasks/${taskId}/community`} title="Class">
          <UsersRound size={20} />
        </Link>
        <Link className={`icon-rail-button ${resolvedArea === "resources" ? "active" : ""}`} href={`/student/tasks/${taskId}/resources`} title="Resources">
          <Archive size={20} />
        </Link>
        <div className="icon-rail-spacer" />
        <button className="icon-rail-button" title="Settings" type="button">
          <Settings size={20} />
        </button>
      </aside>

      {showCoachNav ? (
        <aside className="learning-sidebar" aria-label="AI coach flow">
          <div className="learning-search">
            <span>Search...</span>
            <kbd>Ctrl K</kbd>
          </div>

          <div className="learning-section">
            <div className="learning-section-title">Personal Inquiry</div>
            {personalStages.map((stage) => {
              const state = getStageState(stage.id, currentTaskStage);

              return (
                <Link
                  className={`learning-link ${activeStage === stage.id ? "active" : ""} ${state}`}
                  href={`/student/tasks/${taskId}/${stage.id}`}
                  key={stage.id}
                >
                  {stage.icon}
                  <span>{stage.label}</span>
                  {renderStageStatus(state)}
                </Link>
              );
            })}
          </div>

          <div className="learning-section">
            <div className="learning-section-title">Group Collaboration</div>
            {groupStages.map((stage) => {
              const state = getStageState(stage.id, currentTaskStage);

              return (
                <Link
                  className={`learning-link ${activeStage === stage.id ? "active" : ""} ${state}`}
                  href={`/student/tasks/${taskId}/${stage.id}`}
                  key={stage.id}
                >
                  {stage.icon}
                  <span>{stage.label}</span>
                  {renderStageStatus(state)}
                </Link>
              );
            })}
          </div>

          <div className="learning-section">
            <div className="learning-section-title">Quick Access</div>
            <Link className="learning-link" href={`/student/tasks/${taskId}/community`}>
              <UserPlus size={15} />
              <span>Class Members</span>
            </Link>
            <Link className="learning-link" href={`/student/tasks/${taskId}/resources`}>
              <FolderOpen size={15} />
              <span>All Resources</span>
            </Link>
          </div>
        </aside>
      ) : null}

      <main className="workspace-main">{children}</main>
    </div>
  );
}
