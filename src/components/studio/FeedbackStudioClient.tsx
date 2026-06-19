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
  value: { label: "What I Learned", prompt: "Name the specific idea the peer's artifact helped you understand." },
  clarify: { label: "What Is Unclear", prompt: "Ask a clarifying question before judging the work." },
  evidence: { label: "Evidence Needed", prompt: "Point to the claim that needs more material, data, or examples." },
  connect: { label: "Connection to My View", prompt: "Explain how their view affects or connects to your thinking." },
  revise: { label: "Revision Suggestion", prompt: "Give a concrete suggestion the author can act on." }
} as const;

type FeedbackType = keyof typeof feedbackTypes;

export function FeedbackStudioClient({ taskId, targets }: FeedbackStudioClientProps) {
  const [targetId, setTargetId] = useState(targets[0]?.id ?? "");
  const [type, setType] = useState<FeedbackType>("evidence");
  const [rawFeedback, setRawFeedback] = useState("Your governance recommendation is valuable, but the data retention limit needs stronger evidence.");
  const [generated, setGenerated] = useState("");

  const target = targets.find((item) => item.id === targetId) ?? targets[0];
  const activeType = feedbackTypes[type];

  const generatedFeedback = useMemo(() => {
    if (!target) return "";
    return `I understand your core viewpoint as: ${target.understood}. Your artifact helps me see that this question is not a simple yes-or-no choice. My suggestion is: ${rawFeedback || activeType.prompt} Consider citing or adding ${target.evidence}, so your reasoning becomes more specific and easier for the group to integrate.`;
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
              Now move into peer feedback. Feedback is not about declaring right or wrong; it helps the author become clearer, better supported by evidence, and easier to integrate into group work.
            </div>
          </div>

          <div className="studio-choice-row">
            {targets.map((item) => (
              <button className={`studio-choice ${item.id === targetId ? "selected" : ""}`} key={item.id} onClick={() => setTargetId(item.id)} type="button">
                <span className="studio-choice-title"><MessageSquare size={17} />{item.authorName}</span>
                <p>{item.title}</p>
              </button>
            ))}
          </div>

          {target ? (
            <div className="generated-card">
              <div className="generated-card-header">
                <div>
                  <div className="eyebrow">Understanding First</div>
                  <h2>What I Already Understand</h2>
                </div>
                <span className="badge green"><CheckCircle2 size={15} />Ready for Feedback</span>
              </div>
              <div className="generated-card-body">
                <div className="thinking-grid">
                  <div className="thinking-card"><strong>Peer's Core Viewpoint</strong><p>{target.understood}</p></div>
                  <div className="thinking-card"><strong>Peer Artifact</strong><p>{target.content}</p></div>
                </div>
              </div>
            </div>
          ) : null}

          <div className="studio-choice-row">
            {(Object.keys(feedbackTypes) as FeedbackType[]).map((item) => (
              <button className={`studio-choice ${item === type ? "selected" : ""}`} key={item} onClick={() => setType(item)} type="button">
                <span className="studio-choice-title"><Lightbulb size={17} />{feedbackTypes[item].label}</span>
                <p>{feedbackTypes[item].prompt}</p>
              </button>
            ))}
          </div>

          <div className="coach-turn student">
            <div className="coach-bubble">{rawFeedback}</div>
            <div className="coach-avatar">You</div>
          </div>

          <div className="row">
            <button className="btn secondary" onClick={generateFeedback} type="button">Generate Feedback Draft</button>
          </div>

          {generated ? (
            <div className="generated-card">
              <div className="generated-card-header">
                <div><div className="eyebrow">Generated</div><h2>Feedback Draft</h2></div>
                <span className="badge gold">{activeType.label}</span>
              </div>
              <div className="generated-card-body">
                <div className="spotlight-card"><strong>AI-Refined Feedback</strong><p>{generated}</p></div>
              </div>
              <div className="generated-actions">
                <button className="btn secondary" onClick={generateFeedback} type="button">Make It More Specific</button>
                <Link className="btn" href={`/student/tasks/${taskId}/revision`}>
                  <span>Save Feedback and Move to Revision</span>
                  <ArrowRight size={17} />
                </Link>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <div className="conversation-composer">
        <div className="conversation-composer-inner micro-input">
          <input className="input" onChange={(event) => { setRawFeedback(event.target.value); setGenerated(""); }} placeholder="Write one rough feedback sentence. AI will make it more specific." value={rawFeedback} />
          <button className="btn" onClick={generateFeedback} type="button"><Send size={16} /><span>Generate</span></button>
        </div>
      </div>
    </section>
  );
}
