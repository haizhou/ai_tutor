import Link from "next/link";
import { ArrowRight, Bell, ChartNoAxesCombined } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { getTeacherDashboard } from "@/lib/services/dashboard";

interface PageProps {
  params: Promise<{ taskId: string }>;
}

export default async function TeacherDashboardPage({ params }: PageProps) {
  const { taskId } = await params;
  const dashboard = getTeacherDashboard(taskId);
  const task = dashboard.task!;

  return (
    <AppShell mode="teacher">
      <div className="topbar">
        <div>
          <div className="eyebrow">教师 Dashboard</div>
          <h1>{task.title}</h1>
          <p>{task.inquiryQuestion}</p>
        </div>
        <Link className="btn" href={`/teacher/tasks/${taskId}/groups/group-alpha`}>
          <span>查看小组过程</span>
          <ArrowRight size={17} />
        </Link>
      </div>

      <section className="three-grid">
        {dashboard.metrics.map((metric) => {
          const ratio = metric.total ? Math.round((metric.value / metric.total) * 100) : 0;

          return (
            <div className="card metric" key={metric.label}>
              <div className="between">
                <span className="eyebrow">{metric.label}</span>
                <ChartNoAxesCombined size={18} color="#2867b2" />
              </div>
              <div className="metric-value">
                {metric.value}/{metric.total}
              </div>
              <div className="progress" aria-label={`${metric.label} ${ratio}%`}>
                <span style={{ width: `${Math.min(ratio, 100)}%` }} />
              </div>
            </div>
          );
        })}
      </section>

      <div className="page-grid" style={{ marginTop: 18 }}>
        <section className="panel">
          <div className="panel-header">
            <h2>Evidence Episodes</h2>
            <span className="badge violet">{dashboard.episodes.length} 条</span>
          </div>
          <div className="panel-body list">
            {dashboard.episodes.map((episode) => (
              <div className="list-item" key={episode.id}>
                <div className="between">
                  <span className="badge">{episode.type}</span>
                  <span className="muted">{episode.createdAt.slice(0, 10)}</span>
                </div>
                <h3>{episode.title}</h3>
                <p>{episode.description}</p>
              </div>
            ))}
          </div>
        </section>

        <aside className="stack">
          <div className="coach-card">
            <div className="panel-header">
              <h3>AI 过程解释助教</h3>
              <span className="badge">Teacher Support</span>
            </div>
            <div className="panel-body stack">
              <div className="coach-message">
                我不会替教师评分，只把学生的观点变化、反馈影响、证据使用和小组分歧整理成可检查的教学线索。
              </div>
              <div className="coach-nudge">
                当前最值得介入的是：让小组把“访问权限”和“申诉机制”写得更具体。
              </div>
              <div className="coach-actions">
                <span className="coach-chip">生成课堂追问</span>
                <span className="coach-chip">推荐补充材料</span>
                <span className="coach-chip">标记高价值事件</span>
              </div>
            </div>
          </div>

          <div className="panel">
            <div className="panel-header">
              <h3>需要关注</h3>
              <Bell size={18} color="#9a6312" />
            </div>
            <div className="panel-body list">
              {dashboard.attentionItems.map((item) => (
                <div className="list-item" key={item}>
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </AppShell>
  );
}
