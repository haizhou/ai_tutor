"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Lightbulb, MessageSquare, Send } from "lucide-react";
import { useMemo, useState } from "react";

interface FeedbackTarget {
  id: string;
  authorName: string;
  title: string;
  content: string;
  understood: string;
  evidence: string;
}

interface FeedbackStudioClientProps {
  taskId: string;
  targets: FeedbackTarget[];
}

const feedbackTypes = {
  value: {
    label: "我学到了什么",
    prompt: "指出对方作品给你带来的具体启发。"
  },
  clarify: {
    label: "哪里没看懂",
    prompt: "提出澄清问题，不急着评价。"
  },
  evidence: {
    label: "证据还不够",
    prompt: "指出哪条 claim 需要材料、数据或案例支持。"
  },
  connect: {
    label: "和我的观点连接",
    prompt: "说明对方观点如何影响或连接你的想法。"
  },
  revise: {
    label: "建议怎么改",
    prompt: "给出对方能直接行动的修正建议。"
  }
} as const;

type FeedbackType = keyof typeof feedbackTypes;

export function FeedbackStudioClient({ taskId, targets }: FeedbackStudioClientProps) {
  const [targetId, setTargetId] = useState(targets[0]?.id ?? "");
  const [type, setType] = useState<FeedbackType>("evidence");
  const [rawFeedback, setRawFeedback] = useState("你的治理建议有价值，但数据保存期限还需要更多证据。");
  const [generated, setGenerated] = useState("");

  const target = targets.find((item) => item.id === targetId) ?? targets[0];
  const activeType = feedbackTypes[type];

  const generatedFeedback = useMemo(() => {
    if (!target) return "";
    return `我理解你的核心观点是：${target.understood}。你的作品让我更清楚地看到这个问题不是简单支持或反对。我的建议是：${rawFeedback || activeType.prompt} 可以考虑引用或补充 ${target.evidence}，这样你的论证会更具体，也更容易被小组整合。`;
  }, [activeType.prompt, rawFeedback, target]);

  function generateFeedback() {
    setGenerated(generatedFeedback);
  }

  return (
    <section className="studio-center-card conversation-stage">
      <div className="conversation-main">
        <div className="conversation-inner">
          <div className="coach-turn">
            <div className="coach-avatar">AI</div>
            <div className="coach-bubble">
              现在进入同伴反馈。反馈不是评价对错，而是帮助对方更清楚、更有证据、更容易进入小组协作。
            </div>
          </div>

          <div className="studio-choice-row">
            {targets.map((item) => (
              <button
                className={`studio-choice ${item.id === targetId ? "selected" : ""}`}
                key={item.id}
                onClick={() => {
                  setTargetId(item.id);
                  setGenerated("");
                }}
                type="button"
              >
                <span className="studio-choice-title">
                  <MessageSquare size={17} />
                  {item.authorName}
                </span>
                <p>{item.title}</p>
              </button>
            ))}
          </div>

          {target ? (
            <div className="generated-card">
              <div className="generated-card-header">
                <div>
                  <div className="eyebrow">理解前置</div>
                  <h2>我已经理解了什么</h2>
                </div>
                <span className="badge green">
                  <CheckCircle2 size={15} />
                  可反馈
                </span>
              </div>
              <div className="generated-card-body">
                <div className="thinking-grid">
                  <div className="thinking-card">
                    <strong>TA 的核心观点</strong>
                    <p>{target.understood}</p>
                  </div>
                  <div className="thinking-card">
                    <strong>TA 的作品</strong>
                    <p>{target.content}</p>
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          <div className="coach-turn">
            <div className="coach-avatar">AI</div>
            <div className="coach-bubble">请选择反馈类型，然后写一句原始想法。我会帮你整理成具体、礼貌、可行动的反馈。</div>
          </div>

          <div className="studio-choice-row">
            {(Object.keys(feedbackTypes) as FeedbackType[]).map((item) => (
              <button
                className={`studio-choice ${item === type ? "selected" : ""}`}
                key={item}
                onClick={() => {
                  setType(item);
                  setGenerated("");
                }}
                type="button"
              >
                <span className="studio-choice-title">
                  <Lightbulb size={17} />
                  {feedbackTypes[item].label}
                </span>
                <p>{feedbackTypes[item].prompt}</p>
              </button>
            ))}
          </div>

          <div className="coach-turn student">
            <div className="coach-bubble">{rawFeedback}</div>
            <div className="coach-avatar">你</div>
          </div>

          <div className="row">
            <button className="btn secondary" onClick={generateFeedback} type="button">生成反馈草稿</button>
          </div>

          {generated ? (
            <div className="generated-card">
              <div className="generated-card-header">
                <div>
                  <div className="eyebrow">Generated</div>
                  <h2>反馈草稿</h2>
                </div>
                <span className="badge gold">{activeType.label}</span>
              </div>
              <div className="generated-card-body">
                <div className="spotlight-card">
                  <strong>AI 整理后的反馈</strong>
                  <p>{generated}</p>
                </div>
              </div>
              <div className="generated-actions">
                <button className="btn secondary" onClick={generateFeedback} type="button">再具体一点</button>
                <Link className="btn" href={`/student/tasks/${taskId}/revision`}>
                  <span>保存反馈并进入修正</span>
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
              setRawFeedback(event.target.value);
              setGenerated("");
            }}
            placeholder="写一句原始反馈，AI 会帮你变具体"
            value={rawFeedback}
          />
          <button className="btn" onClick={generateFeedback} type="button">
            <Send size={16} />
            <span>生成</span>
          </button>
        </div>
      </div>
    </section>
  );
}
