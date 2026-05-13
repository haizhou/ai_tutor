import Link from "next/link";
import { ArrowUpRight, Bell, CalendarDays, CheckCircle2, Clock3, Search, SlidersHorizontal, UsersRound } from "lucide-react";
import { StudentWorkspaceShell } from "@/components/layout/StudentWorkspaceShell";
import { getCurrentStudent, getTask } from "@/lib/mock-data";

interface PageProps {
  params: Promise<{ taskId: string }>;
}

const weeklyBars = [42, 58, 36, 62, 48, 72, 54, 66, 40, 60, 34, 50, 58, 68, 44, 38, 62, 52];
const monthLabels = ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"];
const trajectoryBlocks = [
  ["low", "violet"], ["mid", "lime"], ["high", "lime"], ["low", "violet"], ["mid", "lime"], ["high", "lime"],
  ["low", "violet"], ["mid", "lime"], ["mid", "lime"], ["low", "violet"], ["high", "lime"], ["mid", "lime"]
];

export default async function StudentDashboardPage({ params }: PageProps) {
  const { taskId } = await params;
  const task = getTask(taskId)!;
  const student = getCurrentStudent();
  const displayName = student.name.replace(" 同学", "");

  return (
    <StudentWorkspaceShell activeArea="home" taskId={taskId}>
      <div className="student-dashboard analytics-home calm-dashboard">
        <header className="analytics-hero">
          <h1>欢迎回来，{displayName}</h1>
          <div className="analytics-toolbar">
            <Link className="round-icon" href={`/student/tasks/${taskId}/resources`} aria-label="搜索资源"><Search size={18} /></Link>
            <Link className="round-icon" href={`/student/tasks/${taskId}/dashboard`} aria-label="筛选"><SlidersHorizontal size={18} /></Link>
            <Link className="dashboard-date" href={`/student/tasks/${taskId}/materials`}>
              <CalendarDays size={17} />
              <span>本周</span>
            </Link>
            <Link className="round-icon" href={`/student/tasks/${taskId}/community`} aria-label="通知"><Bell size={18} /></Link>
          </div>
        </header>

        <section className="analytics-top-grid calm-top-grid">
          <article className="analytics-card new-learning-card">
            <Link className="card-action" href={`/student/tasks/${taskId}/materials`}><ArrowUpRight size={18} /></Link>
            <h2>本周学习</h2>
            <div className="analytics-big-number">97</div>
            <p>分钟专注 · 比上周多 12%</p>
            <div className="rhythm-chart" aria-hidden="true">
              {weeklyBars.map((height, index) => (
                <span key={index} style={{ height: `${height}%` }} />
              ))}
            </div>
          </article>

          <article className="analytics-card progress-table-card calm-progress-card">
            <div className="between">
              <div>
                <h2>阶段进展</h2>
                <p>4 个阶段正在形成学习证据</p>
              </div>
              <Link className="card-action inline-action" href={`/student/tasks/${taskId}/materials`}><ArrowUpRight size={18} /></Link>
            </div>
            <div className="progress-table">
              {[
                ["材", "材料阅读", "05/12", "3 份材料", "完成"],
                ["表", "个人表达", "05/13", "流程图草稿", "进行中"],
                ["馈", "同伴反馈", "05/14", "2 条反馈", "待完成"],
                ["会", "会议讨论", "05/15", "Alpha 小组", "准备中"]
              ].map(([abbr, name, date, value, status], index) => (
                <div className="progress-row" key={name}>
                  <span className="mini-avatar">{abbr}</span>
                  <strong>{name}</strong>
                  <span>{date}</span>
                  <span>{value}</span>
                  <em className={`status-chip tone-${index}`}>{status}</em>
                </div>
              ))}
            </div>
          </article>

          <article className="analytics-card schedule-card">
            <Link className="card-action" href={`/student/tasks/${taskId}/group`}><ArrowUpRight size={18} /></Link>
            <h2>课程表</h2>
            <div className="schedule-mini-list">
              <div><strong>09:30</strong><span>材料阅读与预探究</span></div>
              <div><strong>13:00</strong><span>同伴理解与反馈</span></div>
              <div><strong>15:20</strong><span>Alpha 小组会议</span></div>
            </div>
          </article>
        </section>

        <section className="analytics-comparison calm-comparison">
          <div className="comparison-copy">
            <h2>学习轨迹对比</h2>
            <p>已完成阶段：12</p>
            <strong>75.000</strong>
            <span>正在接近 100,000 证据目标</span>
            <small>22,000 学习证据点</small>
            <div className="comparison-pills">
              <em>距目标还差 25,000</em>
              <em>目标达成 75%</em>
            </div>
          </div>

          <div className="comparison-chart calm-trajectory-chart">
            <div className="chart-legend">
              <span><i className="lime-dot" />今年</span>
              <span><i className="violet-dot" />去年</span>
            </div>
            <div className="trajectory-blocks" aria-hidden="true">
              {trajectoryBlocks.map(([level, tone], index) => (
                <div className={`trajectory-month ${level}`} key={index}>
                  <span className={tone} />
                  <span className={tone === "lime" ? "lime soft" : "violet soft"} />
                </div>
              ))}
            </div>
            <svg className="advanced-line calm-line" viewBox="0 0 760 260" aria-hidden="true">
              <path d="M22 184 C62 180 54 92 96 86 C138 82 112 184 160 176 C210 166 196 106 240 108 C286 110 250 182 304 176 C362 168 342 46 404 62 C462 78 428 184 486 176 C546 168 528 114 572 120 C614 128 586 188 642 176 C690 162 674 78 724 88 C752 94 726 152 742 166" fill="none" stroke="#111111" strokeWidth="2.2" />
              <line x1="404" y1="42" x2="404" y2="214" stroke="#111111" strokeDasharray="6 8" opacity=".16" />
              <circle cx="404" cy="154" r="6" fill="#111111" />
            </svg>
            <div className="month-row">
              {monthLabels.map((label) => <span key={label}>{label}</span>)}
            </div>
            <div className="floating-score" data-no-translate>+3</div>
          </div>

          <div className="comparison-tools">
            <Link href={`/student/tasks/${taskId}/materials`}><ArrowUpRight size={18} /></Link>
            <Link href={`/student/tasks/${taskId}/group`}><UsersRound size={18} /></Link>
            <Link href={`/student/tasks/${taskId}/resources`}><CheckCircle2 size={18} /></Link>
            <Link href={`/student/tasks/${taskId}/dashboard`}>...</Link>
          </div>
        </section>

        <section className="analytics-project-strip">
          <div>
            <span>当前项目</span>
            <strong>{task.title}</strong>
          </div>
          <div className="project-strip-meta">
            <span><Clock3 size={15} />本周 8.5 小时</span>
            <Link href={`/student/tasks/${taskId}/materials`}>
              继续学习
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </section>
      </div>
    </StudentWorkspaceShell>
  );
}
