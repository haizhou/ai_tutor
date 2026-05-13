"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, RefreshCw, Send } from "lucide-react";
import { useMemo, useState } from "react";

interface ComprehensionStudioClientProps {
  taskId: string;
  artifactTitle: string;
  artifactContent: string;
}

const checks = [
  "核心观点是否清楚",
  "是否说明了有限使用条件",
  "证据和观点是否连接",
  "不确定点是否可见",
  "是否说明哪些地方可能被误解"
];

export function ComprehensionStudioClient({ taskId, artifactTitle, artifactContent }: ComprehensionStudioClientProps) {
  const [concern, setConcern] = useState("别人可能以为我支持全面监控。");
  const [reviewVisible, setReviewVisible] = useState(false);
  const [checked, setChecked] = useState<Record<string, boolean>>({
    "核心观点是否清楚": true,
    "是否说明了有限使用条件": true,
    "证据和观点是否连接": false,
    "不确定点是否可见": true,
    "是否说明哪些地方可能被误解": false
  });

  const missing = useMemo(() => checks.filter((item) => !checked[item]), [checked]);

  function toggle(item: string) {
    setChecked((current) => ({ ...current, [item]: !current[item] }));
  }

  return (
    <section className="studio-center-card conversation-stage">
      <div className="conversation-main">
        <div className="conversation-inner">
          <div className="coach-turn">
            <div className="coach-avatar">AI</div>
            <div className="coach-bubble">
              现在我会站在同伴视角检查你的作品。目标不是评分，而是确认别人能不能理解你的观点、证据和不确定点。
            </div>
          </div>

          <div className="generated-card">
            <div className="generated-card-header">
              <div>
                <div className="eyebrow">Artifact</div>
                <h2>{artifactTitle}</h2>
              </div>
              <span className="badge gold">待发布</span>
            </div>
            <div className="generated-card-body">
              <p>{artifactContent}</p>
            </div>
          </div>

          <div className="coach-turn student">
            <div className="coach-bubble">{concern}</div>
            <div className="coach-avatar">你</div>
          </div>

          <div className="coach-turn">
            <div className="coach-avatar">AI</div>
            <div className="coach-bubble">
              这个担心合理。你可以点击“生成理解检查”，我会把同伴可能看不懂的地方整理出来。
            </div>
          </div>

          <div className="row">
            <button className="btn secondary" onClick={() => setReviewVisible(true)} type="button">
              <RefreshCw size={16} />
              <span>生成理解检查</span>
            </button>
          </div>

          {reviewVisible ? (
            <div className="generated-card">
              <div className="generated-card-header">
                <div>
                  <div className="eyebrow">Generated</div>
                  <h2>同伴视角检查</h2>
                </div>
                <span className={`badge ${missing.length ? "gold" : "green"}`}>
                  {missing.length ? `${missing.length} 项待补充` : "可发布"}
                </span>
              </div>
              <div className="generated-card-body">
                {checks.map((item) => (
                  <button className={`context-card ${checked[item] ? "active" : ""}`} key={item} onClick={() => toggle(item)} type="button">
                    <div className="between">
                      <strong>{item}</strong>
                      {checked[item] ? <CheckCircle2 size={18} color="#1f7a55" /> : <span className="badge gold">待补充</span>}
                    </div>
                  </button>
                ))}
                <div className="spotlight-card">
                  <strong>AI 建议</strong>
                  <p>
                    建议在开头补一句：我讨论的是“有限场景下的治理边界”，不是支持全面监控。并把数据保存期限和可引用材料连接起来。
                  </p>
                </div>
              </div>
              <div className="generated-actions">
                <button className="btn secondary" onClick={() => setReviewVisible(false)} type="button">继续修改</button>
                <Link className="btn" href={`/student/tasks/${taskId}/peer-understanding`}>
                  <span>确认发布给小组</span>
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
            onChange={(event) => setConcern(event.target.value)}
            placeholder="告诉 AI：你担心同伴哪里看不懂？"
            value={concern}
          />
          <button className="btn" onClick={() => setReviewVisible(true)} type="button">
            <Send size={16} />
            <span>检查</span>
          </button>
        </div>
      </div>
    </section>
  );
}
