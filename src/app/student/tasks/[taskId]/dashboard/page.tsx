import Link from "next/link";
import {
  ArrowUpRight,
  Bell,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FileText,
  MessageSquareText,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Target,
  UsersRound
} from "lucide-react";
import { StudentWorkspaceShell } from "@/components/layout/StudentWorkspaceShell";
import { getCurrentStudent, getTask } from "@/lib/mock-data";

interface PageProps {
  params: Promise<{ taskId: string }>;
}

const weeklyBars = [42, 58, 36, 62, 48, 72, 54, 66, 40, 60, 34, 50, 58, 68, 44, 38, 62, 52];
const monthLabels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const trajectoryBlocks = [
  ["low", "violet"], ["mid", "lime"], ["high", "lime"], ["low", "violet"], ["mid", "lime"], ["high", "lime"],
  ["low", "violet"], ["mid", "lime"], ["mid", "lime"], ["low", "violet"], ["high", "lime"], ["mid", "lime"]
];

export default async function StudentDashboardPage({ params }: PageProps) {
  const { taskId } = await params;
  const task = getTask(taskId)!;
  const student = getCurrentStudent();
  const displayName = student.name;

  return (
    <StudentWorkspaceShell activeArea="home" taskId={taskId}>
      <div className="student-dashboard analytics-home calm-dashboard">
        <header className="analytics-hero">
          <div className="student-dashboard-hero-copy">
            <h1>Welcome back, {displayName}</h1>
            <p>Peer feedback is open. Strengthen your claim with one verified source before the Alpha Group meeting.</p>
          </div>
          <div className="analytics-toolbar">
            <Link className="round-icon" href={`/student/tasks/${taskId}/resources`} aria-label="Search resources"><Search size={18} /></Link>
            <Link className="round-icon" href={`/student/tasks/${taskId}/dashboard`} aria-label="Filter"><SlidersHorizontal size={18} /></Link>
            <Link className="dashboard-date" href={`/student/tasks/${taskId}/materials`}>
              <CalendarDays size={17} />
              <span>This Week</span>
            </Link>
            <Link className="round-icon" href={`/student/tasks/${taskId}/community`} aria-label="Notifications"><Bell size={18} /></Link>
          </div>
        </header>

        <section className="analytics-top-grid calm-top-grid">
          <article className="analytics-card new-learning-card">
            <Link className="card-action" href={`/student/tasks/${taskId}/materials`}><ArrowUpRight size={18} /></Link>
            <h2>Weekly Learning</h2>
            <div className="analytics-big-number">97</div>
            <p>focused minutes / 12% more than last week</p>
            <div className="student-metric-row">
              <span><Sparkles size={14} />5 day streak</span>
              <span><FileText size={14} />3 notes linked</span>
            </div>
            <div className="rhythm-chart" aria-hidden="true">
              {weeklyBars.map((height, index) => (
                <span key={index} style={{ height: `${height}%` }} />
              ))}
            </div>
          </article>

          <article className="analytics-card progress-table-card calm-progress-card">
            <div className="between">
              <div>
                <h2>Stage Progress</h2>
                <p>4 stages are producing learning evidence</p>
              </div>
              <Link className="card-action inline-action" href={`/student/tasks/${taskId}/materials`}><ArrowUpRight size={18} /></Link>
            </div>
            <div className="student-stage-summary-strip">
              <span><CheckCircle2 size={14} />Current: Peer Feedback</span>
              <span><Target size={14} />Next: Group Discussion</span>
              <span><ShieldCheck size={14} />Evidence: 2/3 linked</span>
            </div>
            <div className="progress-table">
              {[
                ["M", "Material Reading", "05/12", "3 materials", "Done"],
                ["E", "Personal Expression", "05/13", "Flowchart draft", "In Progress"],
                ["F", "Peer Feedback", "05/14", "2 feedback items", "Pending"],
                ["G", "Group Discussion", "05/15", "Alpha Group", "Preparing"]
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
            <h2>Schedule</h2>
            <div className="schedule-mini-list">
              <div><strong>09:30</strong><span>Material reading and pre-inquiry <small>Source review</small></span></div>
              <div><strong>13:00</strong><span>Peer understanding and feedback <small>Reply to Blair</small></span></div>
              <div><strong>15:20</strong><span>Alpha group meeting <small>Bring appeal rule</small></span></div>
            </div>
          </article>
        </section>

        <section className="analytics-comparison calm-comparison">
          <div className="comparison-copy">
            <h2>Evidence Trajectory</h2>
            <p>Completed stages: 12</p>
            <strong>75,000</strong>
            <span>approaching the 100,000 evidence target</span>
            <small>22,000 learning evidence points</small>
            <div className="comparison-pills">
              <em>25,000 left to target</em>
              <em>Revision lift +12%</em>
            </div>
          </div>

          <div className="comparison-chart calm-trajectory-chart">
            <div className="chart-legend">
              <span><i className="lime-dot" />This year</span>
              <span><i className="violet-dot" />Last year</span>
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

        <section className="student-insight-grid" aria-label="Personal learning guidance">
          <article className="student-insight-card action">
            <div>
              <span className="student-insight-icon"><Target size={18} /></span>
              <small>Next best move</small>
            </div>
            <h2>Attach one source before group synthesis.</h2>
            <p>Your claim is clear, but it needs a cited rule about access, retention, or appeals.</p>
            <Link href={`/student/tasks/${taskId}/resources`}>
              Open evidence library
              <ArrowUpRight size={16} />
            </Link>
          </article>

          <article className="student-insight-card group">
            <div>
              <span className="student-insight-icon"><MessageSquareText size={18} /></span>
              <small>Group signal</small>
            </div>
            <h2>Blair is waiting for your restatement.</h2>
            <p>Restate Blair's privacy concern before adding your governance condition.</p>
            <div className="student-peer-stack" aria-hidden="true">
              <span>A</span>
              <span>B</span>
              <span>C</span>
              <span>D</span>
            </div>
          </article>

          <article className="student-insight-card evidence">
            <div>
              <span className="student-insight-icon"><BookOpen size={18} /></span>
              <small>Evidence trail</small>
            </div>
            <ul>
              <li><CheckCircle2 size={15} />Policy excerpt used in claim</li>
              <li><FileText size={15} />Accuracy table needs context</li>
              <li><ShieldCheck size={15} />Appeal rule still missing</li>
            </ul>
          </article>
        </section>

        <section className="analytics-project-strip">
          <div>
            <span>Current Project</span>
            <strong>{task.title}</strong>
          </div>
          <div className="project-strip-meta">
            <span><Clock3 size={15} />8.5 hours this week</span>
            <Link href={`/student/tasks/${taskId}/materials`}>
              Continue Learning
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </section>
      </div>
    </StudentWorkspaceShell>
  );
}
