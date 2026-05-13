import Link from "next/link";
import { ArrowRight, BookOpen, Calendar, Plus, Users } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { courses, groups, tasks, users } from "@/lib/mock-data";

export default function TeacherTasksPage() {
  const activeStudents = users.filter((u) => u.role === "STUDENT").length;

  return (
    <AppShell mode="teacher">
      <div className="tasks-welcome" style={{ background: "linear-gradient(135deg, #111827 0%, #1a3a4f 100%)" }}>
        <div className="tasks-welcome-text">
          <div className="tasks-welcome-eyebrow">教师端 · 2026 春季班</div>
          <h1>探究任务管理</h1>
          <p>创建任务、查看进度，把过程数据转化为可用的教学反馈</p>
        </div>
        <div className="tasks-stats-row">
          <div className="tasks-stat">
            <div className="tasks-stat-num">{tasks.length}</div>
            <div className="tasks-stat-label">进行中任务</div>
          </div>
          <div className="tasks-stat">
            <div className="tasks-stat-num">{activeStudents}</div>
            <div className="tasks-stat-label">参与学生</div>
          </div>
          <div className="tasks-stat">
            <div className="tasks-stat-num">{groups.length}</div>
            <div className="tasks-stat-label">协作小组</div>
          </div>
        </div>
      </div>

      <div className="topbar" style={{ marginBottom: 20 }}>
        <div>
          <h2 style={{ margin: 0 }}>所有任务</h2>
        </div>
        <button className="btn" type="button">
          <Plus size={17} />
          <span>新建任务</span>
        </button>
      </div>

      <div className="stack">
        {tasks.map((task) => {
          const course = courses.find((item) => item.id === task.courseId);
          const group = groups.find((g) => g.classId === task.classId);

          return (
            <article className="task-card-v2" key={task.id}>
              <div className="task-card-band" style={{ background: "linear-gradient(90deg, #d3a72e, #f97316)" }} />
              <div className="task-card-v2-body">
                <div>
                  <div className="task-card-v2-meta">
                    <span className="badge green">{task.status}</span>
                    {course && (
                      <span className="task-meta-chip">
                        <BookOpen size={12} />
                        {course.title}
                      </span>
                    )}
                    {group && (
                      <span className="task-meta-chip">
                        <Users size={12} />
                        {activeStudents} 名学生
                      </span>
                    )}
                    <span className="task-meta-chip">
                      <Calendar size={12} />
                      截止 {task.dueDate}
                    </span>
                  </div>
                  <h2>{task.title}</h2>
                </div>

                <div className="task-card-inquiry">
                  <strong>核心探究问题</strong>
                  <p>{task.inquiryQuestion}</p>
                </div>

                <div className="task-card-footer">
                  <div className="task-progress-bar">
                    <div className="task-progress-label">当前阶段：{task.currentStage === "group" ? "小组协作" : task.currentStage}</div>
                    <div className="task-progress-track">
                      <div
                        className="task-progress-fill"
                        style={{ width: "60%", background: "linear-gradient(90deg, #d3a72e, #f97316)" }}
                      />
                    </div>
                  </div>
                  <div className="row">
                    <Link className="btn secondary" href={`/teacher/tasks/${task.id}/groups/group-alpha`}>
                      <span>小组过程</span>
                    </Link>
                    <Link className="btn" href={`/teacher/tasks/${task.id}/dashboard`}>
                      <span>查看看板</span>
                      <ArrowRight size={17} />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </AppShell>
  );
}
