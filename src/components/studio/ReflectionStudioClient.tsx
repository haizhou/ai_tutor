"use client";

import { CheckCircle2, Send } from "lucide-react";
import { useMemo, useState } from "react";

interface ReflectionStudioClientProps {
  initialPosition: string;
  revisedPosition: string;
  groupInsight: string;
}

export function ReflectionStudioClient({ initialPosition, revisedPosition, groupInsight }: ReflectionStudioClientProps) {
  const [thought, setThought] = useState("我发现自己的观点从支持有限使用，变成了更强调治理条件先行。");
  const [reportVisible, setReportVisible] = useState(false);

  const report = useMemo(
    () => ({
      change: thought,
      evidence: "同伴反馈让我意识到数据保存期限和访问权限需要具体证据支持。",
      collaboration: groupInsight,
      next: "下一步我想继续研究学生申诉机制和数据删除权。"
    }),
    [groupInsight, thought]
  );

  return (
    <section className="studio-center-card conversation-stage">
      <div className="conversation-main">
        <div className="conversation-inner">
          <div className="coach-turn">
            <div className="coach-avatar">AI</div>
            <div className="coach-bubble">
              最后一步不是总结答案，而是回看你的理解如何变化：谁影响了你、哪条证据改变了你、还有什么没解决。
            </div>
          </div>

          <div className="thinking-grid">
            <div className="thinking-card">
              <strong>最初观点</strong>
              <p>{initialPosition}</p>
            </div>
            <div className="thinking-card">
              <strong>修正后观点</strong>
              <p>{revisedPosition}</p>
            </div>
          </div>

          <div className="coach-turn student">
            <div className="coach-bubble">{thought}</div>
            <div className="coach-avatar">你</div>
          </div>

          <div className="row">
            <button className="btn secondary" onClick={() => setReportVisible(true)} type="button">
              <CheckCircle2 size={16} />
              <span>生成反思报告</span>
            </button>
          </div>

          {reportVisible ? (
            <div className="generated-card">
              <div className="generated-card-header">
                <div>
                  <div className="eyebrow">Generated</div>
                  <h2>个人反思报告</h2>
                </div>
                <span className="badge green">完成</span>
              </div>
              <div className="generated-card-body">
                <div className="thinking-grid">
                  <div className="thinking-card">
                    <strong>我的观点如何变化</strong>
                    <p>{report.change}</p>
                  </div>
                  <div className="thinking-card">
                    <strong>哪条反馈或证据影响我</strong>
                    <p>{report.evidence}</p>
                  </div>
                  <div className="thinking-card">
                    <strong>我从小组协作学到什么</strong>
                    <p>{report.collaboration}</p>
                  </div>
                  <div className="thinking-card">
                    <strong>下一步问题</strong>
                    <p>{report.next}</p>
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <div className="conversation-composer">
        <div className="conversation-composer-inner micro-input">
          <input
            className="input"
            onChange={(event) => {
              setThought(event.target.value);
              setReportVisible(false);
            }}
            placeholder="写一句你的反思..."
            value={thought}
          />
          <button className="btn" onClick={() => setReportVisible(true)} type="button">
            <Send size={16} />
            <span>生成</span>
          </button>
        </div>
      </div>
    </section>
  );
}

