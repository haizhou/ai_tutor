"use client";

import Link from "next/link";
import { ArrowRight, PanelsTopLeft, Send } from "lucide-react";
import { useMemo, useState } from "react";
import { PersonalInquiry } from "@/types/domain";

const lensCopy = {
  safety: {
    label: "安全收益",
    prompt: "哪些风险场景真的需要 AI？误判后谁复核？",
    next: "请补充一个具体允许场景，以及一个必须禁止的场景。"
  },
  privacy: {
    label: "隐私治理",
    prompt: "数据保存多久？谁能访问？学生如何申诉或删除？",
    next: "请先回答数据保存期限，或者说明你为什么还不确定。"
  },
  wellbeing: {
    label: "学生感受",
    prompt: "被观察感如何影响信任、行为和校园关系？",
    next: "请写出一个你担心的学生体验变化。"
  }
} as const;

type Lens = keyof typeof lensCopy;

interface InquiryStudioClientProps {
  taskId: string;
  inquiry: PersonalInquiry;
}

export function InquiryStudioClient({ taskId, inquiry }: InquiryStudioClientProps) {
  const [lens, setLens] = useState<Lens>("privacy");
  const [thought, setThought] = useState("");
  const [notes, setNotes] = useState<string[]>([]);
  const [cardsVisible, setCardsVisible] = useState(false);

  const active = lensCopy[lens];
  const latestThought = notes.at(-1) ?? inquiry.initialPosition;

  const cardData = useMemo(
    () => ({
      position: latestThought,
      uncertainty: inquiry.uncertainties.join("；"),
      assumption: inquiry.assumptions.join("；"),
      next: active.next
    }),
    [active.next, inquiry.assumptions, inquiry.uncertainties, latestThought]
  );

  function addThought() {
    const clean = thought.trim();
    if (!clean) return;
    setNotes((current) => [...current, clean]);
    setThought("");
  }

  return (
    <section className="studio-center-card conversation-stage">
      <div className="conversation-main">
        <div className="conversation-inner">
          <div className="coach-turn">
            <div className="coach-avatar">AI</div>
            <div className="coach-bubble">
              这一阶段不写最终答案。我们先通过对话形成你的初始观点、不确定点和材料依据。需要时，我再帮你整理成 Thinking Cards。
            </div>
          </div>

          <div className="studio-choice-row">
            {(Object.keys(lensCopy) as Lens[]).map((item) => (
              <button
                className={`studio-choice ${item === lens ? "selected" : ""}`}
                key={item}
                onClick={() => setLens(item)}
                type="button"
              >
                <span className="studio-choice-title">{lensCopy[item].label}</span>
                <p>{lensCopy[item].prompt}</p>
              </button>
            ))}
          </div>

          <div className="coach-turn">
            <div className="coach-avatar">AI</div>
            <div className="coach-bubble">{active.next}</div>
          </div>

          {notes.length === 0 ? (
            <div className="coach-turn student">
              <div className="coach-bubble">{inquiry.initialPosition}</div>
              <div className="coach-avatar">你</div>
            </div>
          ) : null}

          {notes.map((note, index) => (
            <div className="coach-turn student" key={`${index}-${note}`}>
              <div className="coach-bubble">{note}</div>
              <div className="coach-avatar">你</div>
            </div>
          ))}

          <div className="coach-turn">
            <div className="coach-avatar">AI</div>
            <div className="coach-bubble">
              当你觉得想法够清楚了，我可以把当前对话整理成 Thinking Cards。你也可以继续回答追问。
            </div>
          </div>

          <div className="row">
            <button className="btn secondary" onClick={() => setCardsVisible(true)} type="button">
              <PanelsTopLeft size={16} />
              <span>生成 Thinking Cards</span>
            </button>
          </div>

          {cardsVisible ? (
            <div className="generated-card">
              <div className="generated-card-header">
                <div>
                  <div className="eyebrow">Generated</div>
                  <h2>Thinking Cards</h2>
                </div>
                <span className="badge green">可确认</span>
              </div>
              <div className="generated-card-body">
                <div className="thinking-grid">
                  <div className="thinking-card">
                    <strong>当前观点</strong>
                    <p>{cardData.position}</p>
                  </div>
                  <div className="thinking-card">
                    <strong>AI 追问</strong>
                    <p>{cardData.next}</p>
                  </div>
                  <div className="thinking-card">
                    <strong>仍不确定</strong>
                    <p>{cardData.uncertainty}</p>
                  </div>
                  <div className="thinking-card">
                    <strong>默认假设</strong>
                    <p>{cardData.assumption}</p>
                  </div>
                </div>
              </div>
              <div className="generated-actions">
                <button className="btn secondary" onClick={() => setCardsVisible(false)} type="button">继续对话</button>
                <Link className="btn" href={`/student/tasks/${taskId}/artifact`}>
                  <span>确认并进入表达</span>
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
            onChange={(event) => setThought(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") addThought();
            }}
            placeholder="继续说你的想法..."
            value={thought}
          />
          <button className="btn" onClick={addThought} type="button">
            <Send size={16} />
            <span>发送</span>
          </button>
        </div>
      </div>
    </section>
  );
}
