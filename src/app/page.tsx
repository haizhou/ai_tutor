import Link from "next/link";
import { ArrowRight, BookOpen, GraduationCap, LayoutDashboard, Sparkles, Users } from "lucide-react";
import { groups, taskMaterials, tasks, users } from "@/lib/mock-data";

export default function HomePage() {
  const task = tasks[0];
  const activeStudents = users.filter((u) => u.role === "STUDENT").length;

  return (
    <div className="lp-page">
      <nav className="lp-nav">
        <div className="lp-nav-inner">
          <div className="lp-logo">
            <div className="lp-logo-mark">AI</div>
            <div>
              <div className="lp-logo-name">协作探究学习</div>
              <div className="lp-logo-sub">AI 支架式学习系统</div>
            </div>
          </div>
          <div className="lp-nav-links">
            <Link className="btn secondary" href="/student/tasks">
              <GraduationCap size={16} />
              <span>学生端</span>
            </Link>
            <Link className="btn" href="/teacher/tasks">
              <LayoutDashboard size={16} />
              <span>教师端</span>
            </Link>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero */}
        <section className="lp-hero">
          <div className="lp-hero-inner">
            <div className="lp-hero-pill">
              <Sparkles size={13} />
              <span>探究 · 协作 · 表达</span>
            </div>
            <h1>
              让每一个学生的
              <br />
              学习过程可见
            </h1>
            <p className="lp-hero-sub">
              AI 支架辅助个人探究与小组协作，教师实时看到学习轨迹——
              <br />
              不只是最终作品，而是完整的思考演变过程。
            </p>
            <div className="lp-cta-row">
              <Link className="lp-btn-primary" href="/student/tasks">
                进入学生端
                <ArrowRight size={18} />
              </Link>
              <Link className="lp-btn-ghost" href="/teacher/tasks">
                教师看板
                <LayoutDashboard size={18} />
              </Link>
            </div>
          </div>
        </section>

        {/* Stats strip */}
        <div className="lp-stats">
          <div className="lp-stats-inner">
            <div className="lp-stat">
              <div className="lp-stat-num">{tasks.length}</div>
              <div className="lp-stat-label">活跃探究任务</div>
            </div>
            <div className="lp-stat">
              <div className="lp-stat-num">{activeStudents}</div>
              <div className="lp-stat-label">参与学生</div>
            </div>
            <div className="lp-stat">
              <div className="lp-stat-num">{groups.length}</div>
              <div className="lp-stat-label">协作小组</div>
            </div>
            <div className="lp-stat">
              <div className="lp-stat-num">5</div>
              <div className="lp-stat-label">学习阶段</div>
            </div>
            <div className="lp-stat">
              <div className="lp-stat-num">{taskMaterials.length}</div>
              <div className="lp-stat-label">参考材料</div>
            </div>
          </div>
        </div>

        {/* Features */}
        <section className="lp-features">
          <div className="lp-section-head">
            <div className="lp-eyebrow">核心功能</div>
            <h2 className="lp-section-title">从个人思考到集体智慧</h2>
            <p className="lp-section-sub">三个协同的学习空间，让每一步探究都留下可追溯的轨迹。</p>
          </div>
          <div className="lp-features-grid">
            <Link className="lp-feature-card" href="/student/tasks">
              <div className="lp-feature-icon fi-blue">
                <BookOpen size={22} color="#5d8fe8" />
              </div>
              <h3>个人预探究</h3>
              <p>AI 支架引导学生独立形成初始立场、识别不确定性、连接证据——在小组讨论之前先建立自己的论点框架。</p>
            </Link>
            <Link className="lp-feature-card" href="/student/tasks">
              <div className="lp-feature-icon fi-green">
                <Users size={22} color="#22c55e" />
              </div>
              <h3>小组协作工作台</h3>
              <p>交换理解、挑战观点、整合分歧。支持"挑战""证据""连接"等结构化对话动作，让协作质量可见可追。</p>
            </Link>
            <Link className="lp-feature-card" href="/teacher/tasks">
              <div className="lp-feature-icon fi-gold">
                <LayoutDashboard size={22} color="#d3a72e" />
              </div>
              <h3>教师实时看板</h3>
              <p>可视化每位学生的观点演变、证据使用与关键转变，为精准教学干预和形成性反馈提供依据。</p>
            </Link>
          </div>
        </section>

        {/* Process steps */}
        <section className="lp-process">
          <div className="lp-section-head" style={{ marginBottom: 0 }}>
            <div className="lp-eyebrow">学习流程</div>
            <h2 className="lp-section-title">五步走完一次完整探究</h2>
          </div>
          <div className="lp-steps">
            {[
              { num: "01", title: "阅读材料", desc: "建立背景知识，标注关键信息", active: false },
              { num: "02", title: "个人预探究", desc: "表达初始立场，识别不确定性", active: true },
              { num: "03", title: "同伴理解", desc: "理解他人论点，找到差异点", active: false },
              { num: "04", title: "小组协作", desc: "整合分歧，形成共同方案", active: false },
              { num: "05", title: "产出报告", desc: "提交治理建议，反思成长", active: false }
            ].map((step) => (
              <div className="lp-step" key={step.num}>
                <div className={`lp-step-circle${step.active ? " active" : ""}`}>{step.num}</div>
                <div className="lp-step-title">{step.title}</div>
                <div className="lp-step-desc">{step.desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Task spotlight */}
        <section className="lp-spotlight">
          <div className="lp-spotlight-inner">
            <div>
              <div className="lp-spotlight-label">当前活跃任务</div>
              <h2>{task.title}</h2>
              <p>{task.description}</p>
              <div className="lp-spotlight-chips">
                <span className="lp-spotlight-chip">截止 {task.dueDate}</span>
                <span className="lp-spotlight-chip">{activeStudents} 名学生</span>
                <span className="lp-spotlight-chip">Alpha 小组</span>
                <span className="lp-spotlight-chip">ACTIVE</span>
              </div>
            </div>
            <div className="lp-spotlight-actions">
              <Link className="lp-spotlight-btn white" href="/student/tasks">
                进入学生探究
                <ArrowRight size={16} />
              </Link>
              <Link className="lp-spotlight-btn outline" href="/teacher/tasks">
                查看教师看板
                <LayoutDashboard size={16} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="lp-footer">
        <div className="lp-footer-inner">
          <span className="lp-footer-copy">AI 支架式协作探究学习系统 · 原型演示</span>
          <div className="lp-footer-links">
            <Link href="/student/tasks">学生端</Link>
            <Link href="/teacher/tasks">教师端</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
