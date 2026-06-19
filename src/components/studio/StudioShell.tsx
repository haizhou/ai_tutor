import Link from "next/link";
import {
  Bot,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Eye,
  Lightbulb,
  MessageSquare,
  PencilLine,
  RefreshCw,
  Search,
  Sparkles,
  UsersRound
} from "lucide-react";
import { ReactNode } from "react";
import { StudentWorkspaceShell } from "@/components/layout/StudentWorkspaceShell";
import { InquiryTask, TaskStage } from "@/types/domain";

interface StudioShellProps {
  task: InquiryTask;
  stage: TaskStage;
  children: ReactNode;
  context: ReactNode;
}

const stagePersonas: Record<
  TaskStage,
  {
    stageName: string;
    name: string;
    role: string;
    line: string;
    icon: ReactNode;
  }
> = {
  overview: {
    stageName: "Learning Overview",
    name: "Navigator",
    role: "Path Planning Coach",
    line: "Helps you see today's position, goal, and next step.",
    icon: <Bot size={22} />
  },
  materials: {
    stageName: "Read Materials",
    name: "Luma",
    role: "Materials Guide",
    line: "Helps you connect evidence, positions, and source context.",
    icon: <BookOpen size={22} />
  },
  inquiry: {
    stageName: "Personal Pre-Inquiry",
    name: "Quinn",
    role: "Questioning Coach",
    line: "Keeps asking about boundaries, assumptions, and uncertainties.",
    icon: <Search size={22} />
  },
  artifact: {
    stageName: "Personal Expression",
    name: "Muse",
    role: "Expression Coach",
    line: "Turns your thinking into an artifact other people can understand.",
    icon: <Sparkles size={22} />
  },
  comprehensibility: {
    stageName: "Comprehensibility Check",
    name: "Clarity",
    role: "Reader Perspective Coach",
    line: "Checks what might still be unclear from a peer reader's perspective.",
    icon: <Eye size={22} />
  },
  "peer-understanding": {
    stageName: "Peer Understanding",
    name: "Echo",
    role: "Shared Reading Coach",
    line: "Helps you understand someone else before evaluating or responding.",
    icon: <MessageSquare size={22} />
  },
  feedback: {
    stageName: "Peer Feedback",
    name: "Forge",
    role: "Feedback Coach",
    line: "Shapes first reactions into specific, kind, actionable feedback.",
    icon: <PencilLine size={22} />
  },
  revision: {
    stageName: "Personal Revision",
    name: "Nova",
    role: "Revision Coach",
    line: "Helps you decide which feedback to absorb and how to revise clearly.",
    icon: <RefreshCw size={22} />
  },
  group: {
    stageName: "Group Collaboration",
    name: "Orbit",
    role: "Collaboration Coach",
    line: "Keeps attention on viewpoint integration, disagreement work, and shared output quality.",
    icon: <UsersRound size={22} />
  },
  reflection: {
    stageName: "Final Reflection",
    name: "Sage",
    role: "Reflection Coach",
    line: "Helps you see how your viewpoint changed and where AI actually helped.",
    icon: <Lightbulb size={22} />
  }
};

export function StudioShell({ task, stage, children, context }: StudioShellProps) {
  const persona = stagePersonas[stage];

  return (
    <StudentWorkspaceShell activeStage={stage} taskId={task.id}>
      <div className={`studio persona-${stage}`}>
        <header className="studio-topbar">
          <div className="studio-title">
            <div className="studio-mark" aria-hidden="true">
              {persona.icon}
            </div>
            <div>
              <div className="eyebrow">AI Learning Studio</div>
              <h1>{persona.stageName}</h1>
              <p>{persona.name} / {persona.role}</p>
            </div>
          </div>

          <div className="studio-persona-card">
            <div className="studio-persona-avatar" aria-hidden="true">
              {persona.icon}
            </div>
            <div>
              <strong>{persona.name}</strong>
              <span>{persona.line}</span>
            </div>
          </div>

          <div className="studio-actions">
            <span className="badge violet">Current Project</span>
            <span className="badge">
              <CalendarDays size={15} />
              {task.dueDate}
            </span>
            <Link className="btn secondary" href="/student/tasks">
              <CheckCircle2 size={16} />
              <span>Task List</span>
            </Link>
          </div>
        </header>

        <main className="studio-grid no-rail">
          <section className="studio-center">{children}</section>
          <aside className="studio-context">{context}</aside>
        </main>
      </div>
    </StudentWorkspaceShell>
  );
}

export function CoachTurn({ children, student = false }: { children: ReactNode; student?: boolean }) {
  return (
    <div className={`coach-turn ${student ? "student" : ""}`}>
      {!student ? (
        <div className="coach-avatar">
          <Bot size={18} />
        </div>
      ) : null}
      <div className="coach-bubble">{children}</div>
      {student ? <div className="coach-avatar">You</div> : null}
    </div>
  );
}

interface StudioChoiceProps {
  icon: ReactNode;
  title: string;
  desc: string;
  selected?: boolean;
}

export function StudioChoice({ icon, title, desc, selected }: StudioChoiceProps) {
  return (
    <button className={`studio-choice ${selected ? "selected" : ""}`} type="button">
      <span className="studio-choice-title">
        {icon}
        {title}
      </span>
      <p>{desc}</p>
    </button>
  );
}
