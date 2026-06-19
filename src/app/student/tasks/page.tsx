import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, FileText, MessageSquare, PencilLine, RefreshCw, Search, Settings, Sparkles, UsersRound } from "lucide-react";
import { ReactNode } from "react";
import { courses, getCurrentStudent, groups, tasks } from "@/lib/mock-data";
import { getStageState, getStudentStageProgress, studentStageFlow } from "@/lib/student-progress";
import { TaskStage } from "@/types/domain";
import { BrevityMark } from "@/components/brand/BrevityMark";

const stageIcons: Record<TaskStage, ReactNode> = {
  overview: <BookOpen size={13} />,
  materials: <FileText size={13} />,
  inquiry: <Search size={13} />,
  artifact: <Sparkles size={13} />,
  comprehensibility: <CheckCircle2 size={13} />,
  "peer-understanding": <MessageSquare size={13} />,
  feedback: <PencilLine size={13} />,
  revision: <RefreshCw size={13} />,
  group: <UsersRound size={13} />,
  reflection: <CheckCircle2 size={13} />
};

export default function StudentTasksPage() {
  const student = getCurrentStudent();
  const displayName = student.name;

  return (
    <div className="student-home">
      <header className="student-home-topbar">
        <Link className="student-home-brand" href="/">
          <BrevityMark className="brand-mark-student" />
          <span className="student-home-brand-name">brevity</span>
        </Link>
        <div className="student-home-topbar-right">
          <div className="student-home-user-chip">
            <div className="student-home-user-avatar" style={{ background: student.avatarColor }}>{displayName[0]}</div>
            <span className="student-home-user-name">{displayName}</span>
          </div>
          <button className="icon-rail-button" type="button" title="Settings"><Settings size={18} /></button>
        </div>
      </header>

      <main className="student-home-main">
        <div className="student-home-greeting">
          <div className="eyebrow">Student Portal / Spring 2026 Cohort</div>
          <h1>Welcome back, {displayName}</h1>
          <p>You have {tasks.length} active inquiry task.</p>
        </div>

        <div className="stack">
          {tasks.map((task) => {
            const course = courses.find((c) => c.id === task.courseId);
            const group = groups.find((g) => g.memberIds.includes(student.id));
            const progress = getStudentStageProgress(task.currentStage);

            return (
              <div className="student-task-entry" key={task.id}>
                <div className="student-task-entry-body">
                  <div className="student-task-entry-meta">
                    <span className="badge green">{task.status}</span>
                    {course && <span className="student-task-chip">{course.title}</span>}
                    {group && <span className="student-task-chip">{group.name}</span>}
                    <span className="student-task-chip">Due {task.dueDate}</span>
                  </div>
                  <h2>{task.title}</h2>
                  <p>{task.description}</p>
                </div>

                <div className="student-task-question">
                  <div className="student-task-question-label">Core Inquiry Question</div>
                  <p>{task.inquiryQuestion}</p>
                </div>

                <div className="student-task-stages">
                  <div className="student-task-stages-label">Learning Stages</div>
                  <div className="student-task-stage-row">
                    {studentStageFlow.map((stage) => {
                      const state = getStageState(stage.id, task.currentStage);
                      return (
                        <Link key={stage.id} className={`student-stage-link ${state}`} href={`/student/tasks/${task.id}/${stage.href}`}>
                          {stageIcons[stage.id]}
                          {stage.shortLabel}
                        </Link>
                      );
                    })}
                  </div>
                  <div className="student-task-footer">
                    <div className="student-task-progress">
                      <div className="student-task-progress-track"><div className="student-task-progress-fill" style={{ width: `${progress.progressPct}%` }} /></div>
                      <span className="student-task-progress-text">{progress.completedCount}/{progress.totalCount} stages / Current: {progress.current.shortLabel}</span>
                    </div>
                    <Link className="btn" href={`/student/tasks/${task.id}/dashboard`}>
                      <BookOpen size={16} />
                      <span>Task Overview</span>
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
