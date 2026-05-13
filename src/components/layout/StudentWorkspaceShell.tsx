import Link from "next/link";
import {
  Archive,
  Bot,
  CheckCircle2,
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
import { TaskStage } from "@/types/domain";

const personalStages: Array<{ id: TaskStage; label: string; icon: ReactNode }> = [
  { id: "materials", label: "材料阅读", icon: <FileText size={15} /> },
  { id: "inquiry", label: "个人预探究", icon: <Search size={15} /> },
  { id: "artifact", label: "个人表达", icon: <Sparkles size={15} /> },
  { id: "comprehensibility", label: "可理解性检查", icon: <CheckCircle2 size={15} /> }
];

const groupStages: Array<{ id: TaskStage; label: string; icon: ReactNode }> = [
  { id: "peer-understanding", label: "同伴理解", icon: <MessageSquare size={15} /> },
  { id: "feedback", label: "同伴反馈", icon: <PencilLine size={15} /> },
  { id: "revision", label: "个人修正", icon: <RefreshCw size={15} /> },
  { id: "group", label: "会议讨论", icon: <UsersRound size={15} /> },
  { id: "reflection", label: "最终反思", icon: <CheckCircle2 size={15} /> }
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

  return (
    <div className={`student-workspace-shell ${showCoachNav ? "with-secondary-nav" : "compact-nav"}`}>
      <aside className="app-icon-rail" aria-label="主空间">
        <Link className={`icon-rail-button ${resolvedArea === "home" ? "active" : ""}`} href={`/student/tasks/${taskId}/dashboard`} title="首页">
          <Home size={20} />
        </Link>
        <Link className={`icon-rail-button ${resolvedArea === "coach" ? "active" : ""}`} href={`/student/tasks/${taskId}/materials`} title="AI 助教">
          <Bot size={20} />
        </Link>
        <Link className={`icon-rail-button ${resolvedArea === "community" ? "active" : ""}`} href={`/student/tasks/${taskId}/community`} title="班级">
          <UsersRound size={20} />
        </Link>
        <Link className={`icon-rail-button ${resolvedArea === "resources" ? "active" : ""}`} href={`/student/tasks/${taskId}/resources`} title="资源库">
          <Archive size={20} />
        </Link>
        <div className="icon-rail-spacer" />
        <button className="icon-rail-button" title="设置" type="button">
          <Settings size={20} />
        </button>
      </aside>

      {showCoachNav ? (
        <aside className="learning-sidebar" aria-label="AI 助教流程">
          <div className="learning-search">
            <span>Search...</span>
            <kbd>⌘K</kbd>
          </div>

          <div className="learning-section">
            <div className="learning-section-title">个人探究</div>
            {personalStages.map((stage) => (
              <Link
                className={`learning-link ${activeStage === stage.id ? "active" : ""}`}
                href={`/student/tasks/${taskId}/${stage.id}`}
                key={stage.id}
              >
                {stage.icon}
                <span>{stage.label}</span>
              </Link>
            ))}
          </div>

          <div className="learning-section">
            <div className="learning-section-title">小组协作</div>
            {groupStages.map((stage) => (
              <Link
                className={`learning-link ${activeStage === stage.id ? "active" : ""}`}
                href={`/student/tasks/${taskId}/${stage.id}`}
                key={stage.id}
              >
                {stage.icon}
                <span>{stage.label}</span>
              </Link>
            ))}
          </div>

          <div className="learning-section">
            <div className="learning-section-title">快速入口</div>
            <Link className="learning-link" href={`/student/tasks/${taskId}/community`}>
              <UserPlus size={15} />
              <span>班级成员</span>
            </Link>
            <Link className="learning-link" href={`/student/tasks/${taskId}/resources`}>
              <FolderOpen size={15} />
              <span>全部资源</span>
            </Link>
          </div>
        </aside>
      ) : null}

      <main className="workspace-main">{children}</main>
    </div>
  );
}
