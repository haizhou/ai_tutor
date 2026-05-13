"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, RefreshCw, Send } from "lucide-react";
import { useMemo, useState } from "react";

interface ReceivedFeedback {
  id: string;
  from: string;
  type: string;
  content: string;
}

interface RevisionStudioClientProps {
  taskId: string;
  currentContent: string;
  feedback: ReceivedFeedback[];
}

export function RevisionStudioClient({ taskId, currentContent, feedback }: RevisionStudioClientProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>(feedback.slice(0, 1).map((item) => item.id));
  const [revisionNote, setRevisionNote] = useState("我想补充数据保存期限和访问权限，避免作品只强调安全收益。");
  const [draftVisible, setDraftVisible] = useState(false);

  const selectedFeedback = feedback.filter((item) => selectedIds.includes(item.id));
  const revisedContent = useMemo(() => {
    const addition = revisionNote.trim() || "补充治理条件和证据说明。";
    return `${currentContent}\n\n修正补充：${addition}\n\n我会明确说明：AI 监控只能用于有限高风险场景，且必须有透明告知、人工复核、数据保存期限和申诉机制。`;
  }, [currentContent, revisionNote]);

  function toggleFeedback(id: string) {
    setSelectedIds((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  }

  return (
    <section className="studio-center-card conversation-stage">
      <div className="conversation-main">
        <div className="conversation-inner">
          <div className="coach-turn">
            <div className="coach-avatar">AI</div>
            <div className="coach-bubble">
              现在进入个人修正。重点不是“改文字”，而是说明你为什么改、依据哪条反馈改、观点有没有发生变化。
            </div>
          </div>

          <div className="generated-card">
            <div className="generated-card-header">
              <div>
                <div className="eyebrow">Received Feedback</div>
                <h2>选择要回应的反馈</h2>
              </div>
              <span className="badge">{selectedFeedback.length} 条已选</span>
            </div>
            <div className="generated-card-body">
              <div className="thinking-grid">
                {feedback.map((item) => (
                  <button
                    className={`thinking-card ${selectedIds.includes(item.id) ? "active" : ""}`}
                    key={item.id}
                    onClick={() => toggleFeedback(item.id)}
                    type="button"
                  >
                    <span className="badge">{item.type}</span>
                    <strong>{item.from}</strong>
                    <p>{item.content}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="coach-turn student">
            <div className="coach-bubble">{revisionNote}</div>
            <div className="coach-avatar">你</div>
          </div>

          <div className="row">
            <button className="btn secondary" onClick={() => setDraftVisible(true)} type="button">
              <RefreshCw size={16} />
              <span>生成修正草稿</span>
            </button>
          </div>

          {draftVisible ? (
            <div className="generated-card">
              <div className="generated-card-header">
                <div>
                  <div className="eyebrow">Generated</div>
                  <h2>修正版本草稿</h2>
                </div>
                <span className="badge gold">待确认</span>
              </div>
              <div className="generated-card-body">
                <div className="spotlight-card">
                  <strong>修正理由</strong>
                  <p>
                    我选择回应 {selectedFeedback.map((item) => item.from).join("、") || "同伴"} 的反馈，因为这些反馈指出了作品中治理条件和证据连接不足。
                  </p>
                </div>
                <div className="thinking-card">
                  <strong>新版本内容</strong>
                  <p style={{ whiteSpace: "pre-line" }}>{revisedContent}</p>
                </div>
                <div className="thinking-card">
                  <strong>观点变化</strong>
                  <p>从“支持有限使用”进一步修正为“只有在治理机制明确时才可有限使用”。</p>
                </div>
              </div>
              <div className="generated-actions">
                <button className="btn secondary" onClick={() => setDraftVisible(false)} type="button">继续修改</button>
                <Link className="btn" href={`/student/tasks/${taskId}/group`}>
                  <span>确认并进入小组协作</span>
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
            onChange={(event) => {
              setRevisionNote(event.target.value);
              setDraftVisible(false);
            }}
            placeholder="告诉 AI：你准备怎么改，为什么改？"
            value={revisionNote}
          />
          <button className="btn" onClick={() => setDraftVisible(true)} type="button">
            <Send size={16} />
            <span>生成</span>
          </button>
        </div>
      </div>
    </section>
  );
}

