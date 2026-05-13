import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FileText,
  MessageSquare,
  PencilLine,
  RefreshCw,
  Search,
  Settings,
  Sparkles,
  UsersRound
} from "lucide-react";
import { courses, getCurrentStudent, groups, tasks } from "@/lib/mock-data";

const stages = [
  { id: "materials", label: "材料阅读", icon: <FileText size={13} />, done: true },
  { id: "inquiry", label: "个人探究", icon: <Search size={13} />, done: true },
  { id: "artifact", label: "个人表达", icon: <Sparkles size={13} />, done: true },
  { id: "comprehensibility", label: "可理解性", icon: <CheckCircle2 size={13} />, done: false },
  { id: "peer-understanding", label: "同伴理解", icon: <MessageSquare size={13} />, done: false },
  { id: "feedback", label: "同伴反馈", icon: <PencilLine size={13} />, done: false },
  { id: "revision", label: "个人修正", icon: <RefreshCw size={13} />, done: false },
  { id: "group", label: "会议讨论", icon: <UsersRound size={13} />, done: false, current: true }
];

export default function StudentTasksPage() {
  const student = getCurrentStudent();
  const displayName = student.name.replace(" 同学", "");

  return (
    <div className="student-home">
      <header className="student-home-topbar">
        <Link className="student-home-brand" href="/">
          <div className="student-home-mark">AI</div>
          <span className="student-home-brand-name">协作探究学习</span>
        </Link>
        <div className="student-home-topbar-right">
          <div className="student-home-user-chip">
            <div className="student-home-user-avatar" style={{ background: student.avatarColor }}>
              {displayName[0]}
            </div>
            <span className="student-home-user-name">{displayName} 同学</span>
          </div>
          <button className="icon-rail-button" type="button" title="设置">
            <Settings size={18} />
          </button>
        </div>
      </header>

      <main className="student-home-main">
        <div className="student-home-greeting">
          <div className="eyebrow">学生端 · 2026 春季班</div>
          <h1>欢迎回来，{displayName}</h1>
          <p>你有 {tasks.length} 个进行中的探究任务</p>
        </div>

        <div className="stack">
          {tasks.map((task) => {
            const course = courses.find((c) => c.id === task.courseId);
            const group = groups.find((g) => g.memberIds.includes(student.id));
            const doneCount = stages.filter((s) => s.done).length;
            const progressPct = Math.round((doneCount / stages.length) * 100);

            return (
              <div className="student-task-entry" key={task.id}>
                <div className="student-task-entry-body">
                  <div className="student-task-entry-meta">
                    <span className="badge green">{task.status}</span>
                    {course && <span className="student-task-chip">{course.title}</span>}
                    {group && <span className="student-task-chip">{group.name}</span>}
                    <span className="student-task-chip">截止 {task.dueDate}</span>
                  </div>
                  <h2>{task.title}</h2>
                  <p>{task.description}</p>
                </div>

                <div className="student-task-question">
                  <div className="student-task-question-label">核心探究问题</div>
                  <p>{task.inquiryQuestion}</p>
                </div>

                <div className="student-task-stages">
                  <div className="student-task-stages-label">学习阶段</div>
                  <div className="student-task-stage-row">
                    {stages.map((stage) => (
                      <Link
                        key={stage.id}
                        className={`student-stage-link${stage.done ? " done" : ""}${stage.current ? " current" : ""}`}
                        href={`/student/tasks/${task.id}/${stage.id}`}
                      >
                        {stage.icon}
                        {stage.label}
                      </Link>
                    ))}
                  </div>
                  <div className="student-task-footer">
                    <div className="student-task-progress">
                      <div className="student-task-progress-track">
                        <div className="student-task-progress-fill" style={{ width: `${progressPct}%` }} />
                      </div>
                      <span className="student-task-progress-text">{doneCount}/{stages.length} 阶段</span>
                    </div>
                    <Link className="btn" href={`/student/tasks/${task.id}/dashboard`}>
                      <BookOpen size={16} />
                      <span>任务总览</span>
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
