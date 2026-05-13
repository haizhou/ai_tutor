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
    stageName: "学习概览",
    name: "Navigator",
    role: "路径规划助教",
    line: "帮你看清今天的位置、目标和下一步。",
    icon: <Bot size={22} />
  },
  materials: {
    stageName: "材料阅读",
    name: "Luma",
    role: "材料导读助教",
    line: "带你抓住证据、立场和材料之间的关系。",
    icon: <BookOpen size={22} />
  },
  inquiry: {
    stageName: "个人预探究",
    name: "Quinn",
    role: "追问助教",
    line: "不断追问边界、假设和不确定点。",
    icon: <Search size={22} />
  },
  artifact: {
    stageName: "个人表达",
    name: "Muse",
    role: "表达助教",
    line: "把你的思考整理成别人看得懂的作品。",
    icon: <Sparkles size={22} />
  },
  comprehensibility: {
    stageName: "可理解性检查",
    name: "Clarity",
    role: "读者视角助教",
    line: "站在同伴视角检查哪里还不够清楚。",
    icon: <Eye size={22} />
  },
  "peer-understanding": {
    stageName: "同伴理解",
    name: "Echo",
    role: "共读助教",
    line: "先帮你读懂别人，再进入评价和反馈。",
    icon: <MessageSquare size={22} />
  },
  feedback: {
    stageName: "同伴反馈",
    name: "Forge",
    role: "反馈助教",
    line: "把直觉反馈打磨成具体、友好、可行动的建议。",
    icon: <PencilLine size={22} />
  },
  revision: {
    stageName: "个人修正",
    name: "Nova",
    role: "修订助教",
    line: "帮你判断哪些反馈值得吸收，怎样改得更清楚。",
    icon: <RefreshCw size={22} />
  },
  group: {
    stageName: "小组协作",
    name: "Orbit",
    role: "协作助教",
    line: "关注观点整合、分歧处理和共同产出质量。",
    icon: <UsersRound size={22} />
  },
  reflection: {
    stageName: "最终反思",
    name: "Sage",
    role: "反思助教",
    line: "带你回看观点如何变化，以及 AI 在哪里真正帮到了你。",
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
              <div className="eyebrow">AI 学习工作室</div>
              <h1>{persona.stageName}</h1>
              <p>{persona.name} · {persona.role}</p>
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
            <span className="badge violet">当前项目</span>
            <span className="badge">
              <CalendarDays size={15} />
              {task.dueDate}
            </span>
            <Link className="btn secondary" href="/student/tasks">
              <CheckCircle2 size={16} />
              <span>任务列表</span>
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
      {student ? <div className="coach-avatar">你</div> : null}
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
