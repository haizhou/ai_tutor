"use client";

import Link from "next/link";
import { ArrowRight, Columns3, FileText, GitBranch, Map, Presentation, Send } from "lucide-react";
import { useMemo, useState } from "react";

const formats = {
  flow: {
    label: "流程图",
    icon: GitBranch,
    desc: "表达条件、步骤、治理边界。",
    nodes: [
      "是否属于高风险安全场景？",
      "是否已透明告知学生和家长？",
      "是否只采集必要数据？",
      "模型判断是否经过人工复核？",
      "是否有保存期限、删除机制和申诉渠道？",
      "禁止：无告知的日常行为评分或长期追踪"
    ]
  },
  slides: {
    label: "PPT",
    icon: Presentation,
    desc: "适合课堂展示和小组汇报。",
    nodes: ["问题背景", "我的立场", "关键证据", "风险限制", "治理建议", "我仍不确定的问题"]
  },
  map: {
    label: "概念图",
    icon: Map,
    desc: "呈现观点、证据和关系。",
    nodes: ["安全收益", "隐私风险", "技术准确率", "数据治理", "学生权利", "信任关系"]
  },
  compare: {
    label: "对比表",
    icon: Columns3,
    desc: "比较不同方案。",
    nodes: ["全面部署", "完全禁止", "有限场景使用", "优势", "风险", "治理条件"]
  },
  essay: {
    label: "短报告",
    icon: FileText,
    desc: "展开论证和限制。",
    nodes: ["中心论点", "论据一", "论据二", "反方观点", "我的修正", "结论"]
  }
} as const;

type Format = keyof typeof formats;

interface ArtifactStudioClientProps {
  taskId: string;
  initialContent: string;
}

export function ArtifactStudioClient({ taskId, initialContent }: ArtifactStudioClientProps) {
  const [format, setFormat] = useState<Format>("flow");
  const [description, setDescription] = useState("我想避免别人误解我支持全面监控。");
  const [generatedFrom, setGeneratedFrom] = useState("");
  const [revision, setRevision] = useState(0);

  const active = formats[format];
  const nodes = useMemo(() => {
    if (!generatedFrom) return [];
    if (revision % 2 === 0) return active.nodes;
    return [...active.nodes.slice(0, -1), "补充：谁有权访问数据？", active.nodes.at(-1) ?? ""].filter(Boolean);
  }, [active.nodes, generatedFrom, revision]);

  function generate() {
    setGeneratedFrom(description.trim() || "按当前预探究内容生成。");
    setRevision((current) => current + 1);
  }

  return (
    <section className="studio-center-card conversation-stage">
      <div className="conversation-main">
        <div className="conversation-inner">
          <div className="coach-turn">
            <div className="coach-avatar">AI</div>
            <div className="coach-bubble">
              现在把你的想法变成展示作品。先选择形式，再告诉我你想强调什么。草稿会在这里生成，你确认后才进入下一步。
            </div>
          </div>

          <div className="artifact-format-grid">
            {(Object.keys(formats) as Format[]).map((item) => {
              const Icon = formats[item].icon;
              return (
                <button
                  className={`studio-choice ${item === format ? "selected" : ""}`}
                  key={item}
                  onClick={() => setFormat(item)}
                  type="button"
                >
                  <span className="studio-choice-title">
                    <Icon size={17} />
                    {formats[item].label}
                  </span>
                  <p>{formats[item].desc}</p>
                </button>
              );
            })}
          </div>

          <div className="coach-turn student">
            <div className="coach-bubble">{description}</div>
            <div className="coach-avatar">你</div>
          </div>

          <div className="coach-turn">
            <div className="coach-avatar">AI</div>
            <div className="coach-bubble">
              当前将生成：<strong>{active.label}</strong>。你可以修改底部输入框里的要求，然后点击生成。
            </div>
          </div>

          <div className="row">
            <button className="btn secondary" onClick={generate} type="button">生成草稿</button>
          </div>

          {generatedFrom ? (
            <div className="generated-card">
              <div className="generated-card-header">
                <div>
                  <div className="eyebrow">Generated</div>
                  <h2>{active.label}草稿</h2>
                </div>
                <span className="badge gold">待确认</span>
              </div>
              <div className="generated-card-body">
                <div className="spotlight-card">
                  <strong>生成依据</strong>
                  <p>{generatedFrom}</p>
                </div>
                <div className="artifact-preview">
                  {nodes.map((node, index) => (
                    <div className="flow-node" key={`${index}-${node}`}>
                      <strong>{index + 1}. {node}</strong>
                      <span className={`badge ${node.includes("禁止") ? "red" : "green"}`}>
                        {node.includes("禁止") ? "边界" : active.label}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="thinking-card">
                  <strong>作品说明</strong>
                  <p>{initialContent}</p>
                </div>
              </div>
              <div className="generated-actions">
                <button className="btn secondary" onClick={generate} type="button">重新生成</button>
                <Link className="btn" href={`/student/tasks/${taskId}/comprehensibility`}>
                  <span>确认并检查</span>
                  <ArrowRight size={17} />
                </Link>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <div className="conversation-composer">
        <div className="conversation-composer-inner micro-input">
          <input
            className="input"
            onChange={(event) => setDescription(event.target.value)}
            placeholder="描述你想生成什么、强调什么、避免什么误解..."
            value={description}
          />
          <button className="btn" onClick={generate} type="button">
            <Send size={16} />
            <span>生成</span>
          </button>
        </div>
      </div>
    </section>
  );
}
