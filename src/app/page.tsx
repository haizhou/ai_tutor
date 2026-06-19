import Link from "next/link";
import {
  Activity,
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle2,
  FileText,
  GraduationCap,
  MessageSquareText,
  Network,
  PenLine,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  UsersRound
} from "lucide-react";
import { BrevityMark } from "@/components/brand/BrevityMark";

const challengeCards = [
  {
    icon: <UsersRound size={19} />,
    title: "Keep groups on the same page",
    text: "Every student sees the shared question, current position, evidence, and unresolved disagreements."
  },
  {
    icon: <MessageSquareText size={19} />,
    title: "Make discussion visible",
    text: "Conversation moves are organized into claims, evidence, challenges, and synthesis."
  },
  {
    icon: <CheckCircle2 size={19} />,
    title: "Help teachers intervene faster",
    text: "Priority alerts highlight where a group needs a prompt, not just another dashboard number."
  }
];

const featureCards = [
  {
    icon: <Brain size={21} />,
    title: "AI scaffolds the process",
    text: "Prompts help learners clarify claims, surface assumptions, and connect sources without replacing their thinking."
  },
  {
    icon: <BookOpen size={21} />,
    title: "Evidence stays attached",
    text: "Materials, claims, feedback, and revision notes stay linked, so group writing has a visible reasoning trail."
  },
  {
    icon: <RefreshCw size={21} />,
    title: "Revision becomes collaborative",
    text: "Students can see how peer understanding and disagreement changed the final group recommendation."
  }
];

const dashboardSignals = [
  ["Discussion moves", "32"],
  ["Evidence cards", "18"],
  ["Revision links", "11"],
  ["Teacher alerts", "4"]
];

export default function HomePage() {
  return (
    <div className="home-revamp">
      <nav className="home-revamp-nav">
        <Link className="home-revamp-brand" href="/">
          <BrevityMark className="brand-mark-nav" />
          <span>
            <strong>brevity</strong>
            <small>collaborative inquiry</small>
          </span>
        </Link>
        <div className="home-revamp-links">
          <a href="#solutions">Solutions</a>
          <a href="#workspace">Workspace</a>
          <a href="#features">Features</a>
          <Link href="/teacher/tasks/task-surveillance/dashboard">Teacher View</Link>
          <Link className="home-revamp-nav-cta" href="/student/tasks">
            Get demo
            <ArrowRight size={16} />
          </Link>
        </div>
      </nav>

      <main>
        <section className="home-revamp-hero">
          <div className="home-revamp-float note">
            <span>Evidence note</span>
            <p>Attach one source before the group finalizes its claim.</p>
          </div>
          <div className="home-revamp-float alert">
            <Sparkles size={18} />
            <strong>Teacher alert</strong>
            <p>Governance rules are still abstract.</p>
          </div>
          <div className="home-revamp-float chat">
            <MessageSquareText size={18} />
            <p>“Can we make notice and appeals part of the condition?”</p>
          </div>
          <div className="home-revamp-float group">
            <UsersRound size={18} />
            <strong>Alpha Group</strong>
            <span>4 students live</span>
          </div>

          <div className="home-revamp-copy">
            <BrevityMark className="brand-mark-hero" />
            <h1>Discuss, build, and revise together.</h1>
            <p>
              brevity helps students turn group discussion into evidence-based writing while teachers see the learning process unfold in real time.
            </p>
            <div className="home-revamp-actions">
              <Link className="home-revamp-primary" href="/student/tasks">
                Open student workspace
                <GraduationCap size={18} />
              </Link>
              <Link className="home-revamp-secondary" href="/teacher/tasks/task-surveillance/dashboard">
                View teacher dashboard
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>

        <section className="home-revamp-section home-revamp-solutions" id="solutions">
          <div className="home-revamp-pill">Solutions</div>
          <div className="home-revamp-centered-head">
            <h2>Solve the hardest parts of collaborative inquiry.</h2>
          </div>
          <div className="home-revamp-challenge-grid">
            {challengeCards.map((card) => (
              <article className="home-revamp-challenge" key={card.title}>
                {card.icon}
                <p>{card.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="home-revamp-showcase" id="workspace" aria-label="Collaborative inquiry workspace preview">
          <div className="home-revamp-pill">Workspace</div>
          <div className="home-revamp-centered-head">
            <h2>Watch a group turn dialogue into a shared recommendation.</h2>
            <p>Students build the argument together while teachers see claims, evidence, and intervention moments.</p>
          </div>
          <div className="home-revamp-showcase-shell">
            <div className="home-revamp-window">
              <aside className="home-revamp-rail">
                <strong>brevity</strong>
                {["Home", "My Tasks", "Group Room", "Evidence", "Revision"].map((item, index) => (
                  <span className={index === 2 ? "active" : ""} key={item}>{item}</span>
                ))}
              </aside>
              <section className="home-revamp-board">
                <div className="home-revamp-board-head">
                  <div>
                    <span>Group Workspace</span>
                    <h3>Should AI campus surveillance be used in schools?</h3>
                  </div>
                  <div className="home-revamp-avatars">
                    <i>A</i><i>B</i><i>C</i><i>D</i>
                  </div>
                </div>
                <div className="home-revamp-discussion">
                  <article>
                    <span>Claim</span>
                    <p>Limited use may be acceptable only with transparent rules.</p>
                  </article>
                  <article>
                    <span>Challenge</span>
                    <p>Who can access data, and how can students appeal?</p>
                  </article>
                  <article>
                    <span>Synthesis</span>
                    <p>Human review, retention limits, and appeal rights become conditions.</p>
                  </article>
                </div>
              </section>
              <aside className="home-revamp-panel">
                <span className="home-revamp-panel-title">Teacher Signals</span>
                {dashboardSignals.map(([label, value]) => (
                  <div className="home-revamp-signal" key={label}>
                    <span>{label}</span>
                    <strong>{value}</strong>
                  </div>
                ))}
              </aside>
            </div>
            <div className="home-revamp-floating-card evidence">
              <BookOpen size={18} />
              <strong>Evidence linked</strong>
            </div>
            <div className="home-revamp-floating-card check">
              <CheckCircle2 size={24} />
            </div>
          </div>
        </section>

        <div className="home-revamp-gallery">
          <section className="home-revamp-product-story teacher-intel" aria-label="Teacher intelligence visualization">
            <div className="home-revamp-story-copy">
              <div className="home-revamp-pill">Teacher Intelligence</div>
              <h2>See learning before the final answer.</h2>
              <p>Radar profiles, contribution signals, discussion pulse, and priority alerts help teachers decide where to intervene.</p>
            </div>
            <div className="home-revamp-visual-card dark">
              <div className="home-revamp-radar">
                <span className="radar-ring one" />
                <span className="radar-ring two" />
                <span className="radar-ring three" />
                <span className="radar-scan" />
                <strong>84</strong>
                <small>Learning pulse</small>
                {["91", "82", "76", "74"].map((score, index) => (
                  <i className={`radar-node node-${index + 1}`} key={score}>{score}</i>
                ))}
              </div>
              <aside className="home-revamp-intel-panel">
                <span>Priority Alert</span>
                <strong>Define access, retention, and appeal rules.</strong>
                <p>The group has a strong conditional position, but the governance mechanism is still abstract.</p>
                <div className="home-revamp-pulse-label"><Activity size={15} /> Live discussion pulse</div>
                <div className="home-revamp-mini-bars">
                  <b style={{ width: "86%" }} />
                  <b style={{ width: "72%" }} />
                  <b style={{ width: "64%" }} />
                </div>
              </aside>
            </div>
          </section>

          <section className="home-revamp-product-story class-map" aria-label="Whole class view visualization">
            <div className="home-revamp-story-copy">
              <div className="home-revamp-pill">Whole-Class Map</div>
              <h2>Map every learner's role.</h2>
              <p>Student cards and readiness signals reveal who is driving, connecting, questioning, or waiting.</p>
            </div>
            <div className="home-revamp-visual-card light">
              <div className="home-revamp-class-grid">
                {[
                  ["Alex", "Claim builder", "91"],
                  ["Blair", "Rights focus", "82"],
                  ["Casey", "Evidence check", "76"],
                  ["Drew", "Risk lens", "74"],
                  ["Group A", "Synthesis active", "84"],
                  ["Group B", "Needs prompt", "68"]
                ].map(([name, role, score], index) => (
                  <article className={`home-revamp-student-tile tile-${index + 1}`} key={name}>
                    <span>{name[0]}</span>
                    <div>
                      <strong>{name}</strong>
                      <small>{role}</small>
                    </div>
                    <em>{score}</em>
                  </article>
                ))}
                <div className="home-revamp-class-center">
                  <UsersRound size={22} />
                  <strong>Classroom participation map</strong>
                </div>
              </div>
            </div>
          </section>
        </div>

        <section className="home-revamp-product-story resource-library" aria-label="Resource library visualization">
          <div className="home-revamp-story-copy">
            <div className="home-revamp-pill">Resource Library</div>
            <h2>Keep sources connected to every claim.</h2>
            <p>Articles, cases, and data tables become evidence cards that students can attach to group writing and revision notes.</p>
          </div>
          <div className="home-revamp-visual-card library">
            <div className="home-revamp-resource-stack">
              {[
                ["Policy excerpt", "Transparency and data minimization", "Used in claim"],
                ["District case", "False alert and appeal process", "Needs discussion"],
                ["Accuracy table", "Crowded conditions reduce reliability", "Verified"]
              ].map(([title, text, tag], index) => (
                <article className={`home-revamp-resource-card resource-${index + 1}`} key={title}>
                  <FileText size={18} />
                  <div>
                    <strong>{title}</strong>
                    <p>{text}</p>
                  </div>
                  <span>{tag}</span>
                </article>
              ))}
            </div>
            <div className="home-revamp-source-claim">
              <Network size={21} />
              <strong>Claim connection</strong>
              <p>Low-confidence model output should never trigger automatic punishment.</p>
              <button type="button"><ShieldCheck size={16} /> Evidence verified</button>
            </div>
          </div>
        </section>

        <section className="home-revamp-flow-band" aria-label="Collaborative learning flow">
          {[
            ["01", "Personal viewpoint", "Each student starts with a position, uncertainty, and source trail.", <PenLine size={18} />],
            ["02", "Peer understanding", "Group members restate ideas before challenging or extending them.", <MessageSquareText size={18} />],
            ["03", "Evidence synthesis", "Claims are connected to materials and visible contribution links.", <BookOpen size={18} />],
            ["04", "Teacher intervention", "Alerts highlight where a prompt can move learning forward.", <Sparkles size={18} />]
          ].map(([step, title, text, icon]) => (
            <article className="home-revamp-flow-card" key={title as string}>
              <span>{step}</span>
              <div>{icon}</div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </section>

        <section className="home-revamp-section home-revamp-insight" id="features">
          <div className="home-revamp-pill">Features</div>
          <div className="home-revamp-centered-head">
            <h2>Keep every idea, source, and revision in one place.</h2>
            <p>Built for group discussion, inquiry writing, and teacher process observation.</p>
          </div>
          <div className="home-revamp-feature-grid">
            {featureCards.map((feature) => (
              <article className="home-revamp-feature" key={feature.title}>
                <div>{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="home-revamp-cta">
          <div>
            <span>Live prototype</span>
            <h2>Explore the student group room and teacher observation dashboard.</h2>
          </div>
          <div className="home-revamp-actions">
            <Link className="home-revamp-primary light" href="/student/tasks">
              <FileText size={18} />
              Student Workspace
            </Link>
            <Link className="home-revamp-secondary dark" href="/teacher/tasks">
              Teacher Portal
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}

/*
Legacy homepage draft retained for reference.
const platformStages = [
  ["01", "阅读材料", "把关键材料、观点和疑问收拢到写作前的思考区。"],
  ["02", "形成初稿", "AI 只提供结构化追问，帮助学生表达自己的判断。"],
  ["03", "同伴理解", "先复述作者意图，再进入反馈，减少浅层评价。"],
  ["04", "修订留痕", "记录改了什么、为什么改、来自哪条证据或反馈。"]
];

const writingSignals = [
  ["Reasoning", "观点形成过程"],
  ["Evidence", "证据使用轨迹"],
  ["Revision", "修订理由"],
  ["Collaboration", "同伴贡献"]
];

const featureCards = [
  {
    icon: <Brain size={22} />,
    title: "AI 支架，不代写答案",
    text: "用追问、检查清单和结构化提示帮助学生把想法写清楚，保留作者主体性。"
  },
  {
    icon: <MessageSquareText size={22} />,
    title: "同伴反馈前先理解",
    text: "把 peer review 从普通评论区变成理解、澄清、证据挑战和修订建议的学习活动。"
  },
  {
    icon: <RefreshCw size={22} />,
    title: "写作过程可追踪",
    text: "每一次版本变化都连接到反馈、证据和讨论，教师看到的是学习证据。"
  }
];

export default function HomePage() {
  return (
    <div className="aiw-page">
      <nav className="aiw-nav">
        <Link className="aiw-brand" href="/">
          <span className="aiw-brand-mark">AI</span>
          <span>
            <strong>AI Writing Learning Platform</strong>
            <small>Collaborative inquiry writing</small>
          </span>
        </Link>
        <div className="aiw-nav-actions">
          <Link className="aiw-nav-link" href="/student/tasks">Student</Link>
          <Link className="aiw-nav-link" href="/teacher/tasks/task-surveillance/dashboard">Teacher</Link>
          <Link className="aiw-nav-button" href="/student/tasks">
            Open Workspace
            <ArrowRight size={16} />
          </Link>
        </div>
      </nav>

      <main>
        <section className="aiw-hero">
          <div className="aiw-hero-visual" aria-hidden="true">
            <div className="aiw-product-frame">
              <div className="aiw-product-sidebar">
                {["Read", "Think", "Draft", "Review", "Revise"].map((item, index) => (
                  <span className={index === 2 ? "active" : ""} key={item}>{item}</span>
                ))}
              </div>
              <div className="aiw-product-canvas">
                <div className="aiw-doc-toolbar">
                  <span>Draft v2</span>
                  <strong>Evidence linked</strong>
                </div>
                <div className="aiw-doc-line wide" />
                <div className="aiw-doc-line" />
                <div className="aiw-doc-note">
                  <Sparkles size={16} />
                  <span>Try clarifying how this evidence supports your claim.</span>
                </div>
                <div className="aiw-revision-card">
                  <div>
                    <small>Revision source</small>
                    <strong>Peer feedback + policy evidence</strong>
                  </div>
                  <CheckCircle2 size={18} />
                </div>
              </div>
              <div className="aiw-product-panel">
                <span className="aiw-mini-title">Teacher view</span>
                {writingSignals.map(([label, value]) => (
                  <div className="aiw-signal" key={label}>
                    <span>{label}</span>
                    <strong>{value}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="aiw-hero-content">
            <div className="aiw-pill">
              <PenLine size={14} />
              <span>AI-scaffolded writing learning</span>
            </div>
            <h1>让写作学习过程被看见，而不是只看见最后一篇文章。</h1>
            <p>
              面向课堂的 AI 写作学习平台：学生完成阅读、观点形成、表达、同伴理解、反馈和修订；教师看到推理、证据、协作和版本变化。
            </p>
            <div className="aiw-hero-actions">
              <Link className="aiw-primary" href="/student/tasks">
                进入学生端
                <GraduationCap size={18} />
              </Link>
              <Link className="aiw-secondary" href="/teacher/tasks/task-surveillance/dashboard">
                查看教师看板
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>

        <section className="aiw-metrics" aria-label="Platform focus">
          {[
            ["10", "Learning stages"],
            ["4", "Process signals"],
            ["1", "Shared group output"],
            ["0", "Answer outsourcing"]
          ].map(([value, label]) => (
            <div className="aiw-metric" key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </section>

        <section className="aiw-section" id="flow">
          <div className="aiw-section-head">
            <span>Learning Flow</span>
            <h2>从个人思考到共同写作</h2>
          </div>
          <div className="aiw-stage-grid">
            {platformStages.map(([num, title, text]) => (
              <article className="aiw-stage-card" key={num}>
                <strong>{num}</strong>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="aiw-section aiw-feature-band">
          <div className="aiw-section-head">
            <span>Core Design</span>
            <h2>简洁界面承载完整学习闭环</h2>
          </div>
          <div className="aiw-feature-grid">
            {featureCards.map((feature) => (
              <article className="aiw-feature-card" key={feature.title}>
                <div className="aiw-feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="aiw-cta">
          <div>
            <span>Prototype ready</span>
            <h2>打开工作台，查看完整学生与教师流程。</h2>
          </div>
          <div className="aiw-cta-actions">
            <Link className="aiw-primary" href="/student/tasks">
              <BookOpen size={18} />
              Student Workspace
            </Link>
            <Link className="aiw-secondary dark" href="/teacher/tasks">
              <UsersRound size={18} />
              Teacher Portal
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}

/*
Legacy KG presentation retained as a reference snapshot.
const nodeGroups = [
  {
    title: "Core Procurement Nodes",
    items: [
      ["Contract", "280,991"],
      ["Award", "233,183"],
      ["Buyer", "26,785"],
      ["Supplier", "219,022"],
      ["Party", "245,807"]
    ]
  },
  {
    title: "Classification and Geography",
    items: [
      ["CPVCode", "7,665"],
      ["Location", "9,102"]
    ]
  },
  {
    title: "Framework and Evidence Layer",
    items: [
      ["Framework", "245"],
      ["Lot", "390"],
      ["Document", "468,625"],
      ["PlanningMilestone", "7,117"],
      ["PlanningBudget", "2,795"]
    ]
  }
];

const relationships = [
  "Buyer -> Contract: publishedContract",
  "Contract -> Award: hasAward",
  "Award -> Supplier: awardedTo",
  "Contract -> CPVCode: hasCPV, hasAdditionalCPV",
  "Contract -> Framework: underFramework",
  "Contract -> Lot: underLot",
  "Framework -> Lot: hasLot",
  "Contract -> Document: hasDocument",
  "Contract / Framework -> Evidence: hasTextEvidence",
  "Contract -> Location: locatedIn",
  "Contract -> PlanningMilestone: hasPlanningMilestone"
];

const qaExamples = [
  ["Supplier lookup", "Factoid", "Who was the supplier that won the contract \"NW 094 M56 J11 Vissim Model\"?", "WSP UK Limited"],
  ["Set retrieval", "Set", "Which organizations won contracts from Herefordshire Council in 2026?", "IESE Innovation Ltd; Fivium Ltd; PHEW Design Ltd"],
  ["Boolean negative", "Boolean", "Has London General secured any contracts from Corserv Limited?", "No verified contracts found"],
  ["Aggregation", "Aggregation", "What was the total value of contracts awarded by Northumbria Police in 2022?", "GBP 3,214,895.56"],
  ["Comparison", "Comparison", "Which public body has spent the most on Database software package contracts?", "Ministry of Defence; GBP 8,099,784.0"],
  ["Temporal", "Temporal", "When did Kent Gurkha Company Ltd first receive a contract from Dover District Council?", "2022-02-01; Cleaning of Whitfield Offices Dover District Council"],
  ["Unsupported schema", "Refusal", "What is the carbon footprint of contracts given to Sharratts (London) LLP?", "Schema unsupported"],
  ["Missing entity", "Refusal", "Who was the winning supplier for the contract \"London Bridge Renovation Phase 3\"?", "Contract not found in KG"]
];

const coverage = [
  ["Factoid", "direct entity/value lookup"],
  ["Set", "multiple-answer retrieval"],
  ["Boolean", "relationship existence"],
  ["Aggregation", "count or total spend"],
  ["Comparison", "highest / maximum queries"],
  ["Temporal", "earliest/latest relationship queries"]
];

const answerability = [
  ["answerable", "positive answer exists in KG"],
  ["answerable_negative", "entities exist, but no verified relationship"],
  ["unanswerable_entity_not_found", "mentioned entity is absent from KG"],
  ["unanswerable_schema_unsupported", "requested property is outside KG schema"]
];

export default function HomePage() {
  return (
    <div className="lp-page fyp-page">
      <nav className="lp-nav">
        <div className="lp-nav-inner">
          <div className="lp-logo">
            <div className="lp-logo-mark">KG</div>
            <div>
              <div className="lp-logo-name">UK Procurement QA</div>
              <div className="lp-logo-sub">FYP Progress Presentation</div>
            </div>
          </div>
          <div className="lp-nav-links">
            <a className="btn secondary" href="#kg">Final KG</a>
            <a className="btn secondary" href="#qa">QA Benchmark</a>
            <a className="btn" href="#pipeline">Reasoning Pipeline</a>
          </div>
        </div>
      </nav>

      <main>
        <section className="lp-hero fyp-hero">
          <div className="lp-hero-inner">
            <div className="lp-hero-pill">
              <Database size={13} />
              <span>Final Knowledge Graph / QA Benchmark / Reasoning Pipeline</span>
            </div>
            <h1>
              KG-Grounded Question Answering
              <br />
              over UK Public Procurement Data
            </h1>
            <p className="lp-hero-sub">
              Final Knowledge Graph construction, oracle-validated QA benchmark design, and the current Steps 1-4 reasoning pipeline.
              <br />
              This week focuses on what the KG looks like and how the QA benchmark is grounded in real graph evidence.
            </p>
            <div className="lp-cta-row">
              <a className="lp-btn-primary" href="#kg">
                View Final KG
                <ArrowRight size={18} />
              </a>
              <a className="lp-btn-ghost" href="#qa">
                QA Examples
                <SearchCheck size={18} />
              </a>
            </div>
          </div>
        </section>

        <div className="lp-stats">
          <div className="lp-stats-inner">
            <div className="lp-stat">
              <div className="lp-stat-num">1.78M</div>
              <div className="lp-stat-label">Final KG Nodes</div>
            </div>
            <div className="lp-stat">
              <div className="lp-stat-num">5.72M</div>
              <div className="lp-stat-label">Final KG Edges</div>
            </div>
            <div className="lp-stat">
              <div className="lp-stat-num">9,228</div>
              <div className="lp-stat-label">Oracle-Validated QA Pairs</div>
            </div>
            <div className="lp-stat">
              <div className="lp-stat-num">0</div>
              <div className="lp-stat-label">Dangling Nodes / Schema Violations</div>
            </div>
          </div>
        </div>

        <section className="lp-features" id="kg">
          <div className="lp-section-head">
            <div className="lp-eyebrow">Final KG</div>
            <h2 className="lp-section-title">Contracts as Connected Procurement Events</h2>
            <p className="lp-section-sub">
              The KG represents contracts as connected procurement events, not flat contract records.
            </p>
          </div>

          <div className="fyp-node-grid">
            {nodeGroups.map((group) => (
              <article className="lp-feature-card fyp-node-card" key={group.title}>
                <div className="lp-feature-icon fi-blue">
                  <Network size={22} color="#5d8fe8" />
                </div>
                <h3>{group.title}</h3>
                <dl>
                  {group.items.map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </section>

        <section className="fyp-band">
          <div className="fyp-band-head">
            <div>
              <div className="lp-eyebrow">Main Relationship Types</div>
              <h2>Structured Procurement Facts + Framework Authority + Evidence Anchors</h2>
            </div>
            <div className="fyp-stat-card">
              <strong>5,717,738</strong>
              <span>validated edges</span>
            </div>
          </div>
          <div className="fyp-relation-grid">
            {relationships.map((item) => (
              <div className="fyp-relation" key={item}>
                <GitBranch size={16} />
                <span>{item}</span>
              </div>
            ))}
          </div>
          <div className="fyp-layer-strip">
            <span>OCDS structured: 4,468,836</span>
            <span>Node-attached evidence: 1,146,796</span>
            <span>Verified framework linking: 97,405</span>
            <span>GCA authority: 4,701</span>
          </div>
        </section>

        <section className="fyp-visual-section">
          <div className="fyp-visual-copy">
            <div className="lp-eyebrow">KG Visual Example</div>
            <h2>What Does One Contract Look Like in the Final KG?</h2>
            <p>
              Example contract: Payment Acceptance. This graph connects structured procurement facts, official GCA framework authority, and evidence anchors.
            </p>
            <ul className="fyp-check-list">
              <li>Buyer: General Dental Council</li>
              <li>Supplier: GPUK LLP</li>
              <li>Award connected through hasAward and awardedTo</li>
              <li>CPV categories: Banking / Processing / Finance</li>
              <li>Framework: RM6325 Payment Acceptance 2</li>
              <li>Lots, documents, planning milestone, locations, and evidence are all attached</li>
            </ul>
          </div>
          <figure className="fyp-kg-figure">
            <img src="/kg/payment_acceptance_ego_graph_ppt_clean.png" alt="Payment Acceptance ego graph clean KG visual" />
            <figcaption>Clean presentation view of the Payment Acceptance contract ego graph.</figcaption>
          </figure>
        </section>

        <section className="fyp-band compact">
          <div className="fyp-band-head">
            <div>
              <div className="lp-eyebrow">KG Validation</div>
              <h2>Schema-Validated and Evidence-Aware</h2>
            </div>
            <ShieldCheck size={38} color="#21a985" />
          </div>
          <div className="fyp-validation-grid">
            {[
              ["Nodes checked", "1,783,120"],
              ["Edges checked", "5,717,738"],
              ["Duplicate node IDs", "0"],
              ["Dangling subjects", "0"],
              ["Dangling objects", "0"],
              ["Predicate schema violations", "0"],
              ["Unknown predicates", "0"],
              ["Contracts without CPV", "0"],
              ["Awards without supplier", "0"]
            ].map(([label, value]) => (
              <div key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="lp-process" id="qa">
          <div className="lp-section-head" style={{ marginBottom: 0 }}>
            <div className="lp-eyebrow">QA Benchmark Design</div>
            <h2 className="lp-section-title">How the Questions Were Built</h2>
            <p className="lp-section-sub">
              KG-grounded template generation + symbolic gold enrichment + LLM naturalisation + oracle-subgraph validation.
            </p>
          </div>
          <div className="lp-steps fyp-pipeline">
            {[
              ["01", "KG-grounded seed generation", "Questions are generated from KG paths, not manually invented."],
              ["02", "Mistral-7B naturalisation", "Naturalised questions make templates more realistic."],
              ["03", "Gold answer enrichment", "Gold answers and supporting paths are enriched from the KG."],
              ["04", "Oracle-subgraph validation", "Each question must be answerable from its own gold support graph."],
              ["05", "Accepted benchmark", "Final accepted benchmark: 9,228 oracle-validated QA pairs."]
            ].map(([num, title, desc], index) => (
              <div className="lp-step" key={num}>
                <div className={`lp-step-circle${index === 4 ? " active" : ""}`}>{num}</div>
                <div className="lp-step-title">{title}</div>
                <div className="lp-step-desc">{desc}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="fyp-two-col">
          <article className="fyp-panel">
            <h2>QA Dataset Coverage</h2>
            {coverage.map(([type, desc]) => (
              <div className="fyp-row" key={type}>
                <strong>{type}</strong>
                <span>{desc}</span>
              </div>
            ))}
          </article>
          <article className="fyp-panel">
            <h2>Answerability Taxonomy</h2>
            {answerability.map(([type, desc]) => (
              <div className="fyp-row" key={type}>
                <strong>{type}</strong>
                <span>{desc}</span>
              </div>
            ))}
            <p className="fyp-panel-note">The benchmark tests both answering and controlled refusal.</p>
          </article>
        </section>

        <section className="fyp-table-section">
          <div className="lp-section-head">
            <div className="lp-eyebrow">QA Examples</div>
            <h2 className="lp-section-title">Examples from the Oracle-Passed QA Benchmark</h2>
            <p className="lp-section-sub">These are naturalised questions from the oracle-passed benchmark, not toy examples.</p>
          </div>
          <div className="fyp-table-wrap">
            <table className="fyp-qa-table">
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Type</th>
                  <th>Question</th>
                  <th>Gold Answer</th>
                </tr>
              </thead>
              <tbody>
                {qaExamples.map(([category, type, question, answer]) => (
                  <tr key={`${category}-${type}`}>
                    <td>{category}</td>
                    <td>{type}</td>
                    <td>{question}</td>
                    <td>{answer}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="fyp-visual-section backup">
          <figure className="fyp-kg-figure">
            <img src="/kg/payment_acceptance_ego_graph.png" alt="Full real Payment Acceptance ego graph subgraph" />
            <figcaption>Backup full real subgraph: 32 nodes and 32 edges.</figcaption>
          </figure>
          <div className="fyp-visual-copy">
            <div className="lp-eyebrow">Full Ego Graph Backup</div>
            <h2>Contract Ego Graph: Full Real Subgraph</h2>
            <p>
              Node types include Contract, Buyer, Supplier, Award, CPVCode, Framework, Lot, Document, Evidence, PlanningMilestone, Location, and Party.
            </p>
          </div>
        </section>

        <section className="lp-spotlight" id="pipeline">
          <div className="lp-spotlight-inner">
            <div>
              <div className="lp-spotlight-label">Current Work</div>
              <h2>Steps 1-4 Reasoning Pipeline</h2>
              <p>
                KG construction and QA benchmark design are complete; the current engineering focus is improving the reasoning pipeline over the validated benchmark.
              </p>
              <div className="lp-spotlight-chips">
                <span className="lp-spotlight-chip">Step 1 Query Understanding</span>
                <span className="lp-spotlight-chip">Step 2 R-GCN / Beam Search</span>
                <span className="lp-spotlight-chip">Step 3 Candidate Verification</span>
                <span className="lp-spotlight-chip">Step 4 Answer Card</span>
              </div>
            </div>
            <div className="lp-spotlight-actions fyp-current-list">
              <span><CheckCircle2 size={16} />Improve natural-language query understanding</span>
              <span><CheckCircle2 size={16} />Strengthen entity linking for contract, buyer, supplier, CPV, and framework mentions</span>
              <span><CheckCircle2 size={16} />Use R-GCN / DistMult scores to guide beam search</span>
              <span><CheckCircle2 size={16} />Verify candidate paths against KG schema and constraints</span>
              <span><CheckCircle2 size={16} />Generate auditable answer cards with evidence and confidence</span>
              <span><CheckCircle2 size={16} />Diagnose sample pipeline failures before full benchmark evaluation</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="lp-footer">
        <div className="lp-footer-inner">
          <span className="lp-footer-copy">KG-Grounded Question Answering over UK Public Procurement Data</span>
          <div className="lp-footer-links">
            <a href="#kg">Final KG</a>
            <a href="#qa">QA Benchmark</a>
            <a href="#pipeline">Reasoning Pipeline</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
*/
