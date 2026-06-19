"use client";

import Link from "next/link";
import { ArrowRight, PanelsTopLeft, Send } from "lucide-react";
import { useMemo, useState } from "react";
import { PersonalInquiry } from "@/types/domain";

const lensCopy = {
  safety: {
    label: "Safety Benefit",
    prompt: "Which risk scenarios truly need AI, and who reviews a false alert?",
    next: "Add one specific scenario where use might be allowed and one scenario where it must be prohibited."
  },
  privacy: {
    label: "Privacy Governance",
    prompt: "How long is data stored, who can access it, and how can students appeal or delete records?",
    next: "Answer the data retention question first, or explain why you are still unsure."
  },
  wellbeing: {
    label: "Student Experience",
    prompt: "How might being watched affect trust, behavior, and school relationships?",
    next: "Write one student experience change that concerns you."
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
      uncertainty: inquiry.uncertainties.join("; "),
      assumption: inquiry.assumptions.join("; "),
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
              This stage is not for writing the final answer. We will use conversation to form your initial viewpoint, uncertainty, and evidence base. When you are ready, I can organize them into Thinking Cards.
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
              <div className="coach-avatar">You</div>
            </div>
          ) : null}

          {notes.map((note, index) => (
            <div className="coach-turn student" key={`${index}-${note}`}>
              <div className="coach-bubble">{note}</div>
              <div className="coach-avatar">You</div>
            </div>
          ))}

          <div className="coach-turn">
            <div className="coach-avatar">AI</div>
            <div className="coach-bubble">
              When your thinking feels clear enough, I can turn the current conversation into Thinking Cards. You can also keep answering follow-up questions.
            </div>
          </div>

          <div className="row">
            <button className="btn secondary" onClick={() => setCardsVisible(true)} type="button">
              <PanelsTopLeft size={16} />
              <span>Generate Thinking Cards</span>
            </button>
          </div>

          {cardsVisible ? (
            <div className="generated-card">
              <div className="generated-card-header">
                <div>
                  <div className="eyebrow">Generated</div>
                  <h2>Thinking Cards</h2>
                </div>
                <span className="badge green">Ready to Confirm</span>
              </div>
              <div className="generated-card-body">
                <div className="thinking-grid">
                  <div className="thinking-card">
                    <strong>Current Viewpoint</strong>
                    <p>{cardData.position}</p>
                  </div>
                  <div className="thinking-card">
                    <strong>AI Follow-Up</strong>
                    <p>{cardData.next}</p>
                  </div>
                  <div className="thinking-card">
                    <strong>Still Uncertain</strong>
                    <p>{cardData.uncertainty}</p>
                  </div>
                  <div className="thinking-card">
                    <strong>Assumptions</strong>
                    <p>{cardData.assumption}</p>
                  </div>
                </div>
              </div>
              <div className="generated-actions">
                <button className="btn secondary" onClick={() => setCardsVisible(false)} type="button">Continue Conversation</button>
                <Link className="btn" href={`/student/tasks/${taskId}/artifact`}>
                  <span>Confirm and Move to Expression</span>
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
            placeholder="Continue explaining your thinking..."
            value={thought}
          />
          <button className="btn" onClick={addThought} type="button">
            <Send size={16} />
            <span>Send</span>
          </button>
        </div>
      </div>
    </section>
  );
}
