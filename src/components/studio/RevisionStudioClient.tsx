"use client";

import Link from "next/link";
import { ArrowRight, RefreshCw, Send } from "lucide-react";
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
  const [revisionNote, setRevisionNote] = useState("I want to add data retention limits and access permissions so the artifact does not focus only on safety benefits.");
  const [draftVisible, setDraftVisible] = useState(false);

  const selectedFeedback = feedback.filter((item) => selectedIds.includes(item.id));
  const revisedContent = useMemo(() => {
    const addition = revisionNote.trim() || "Add governance conditions and explain the evidence.";
    return `${currentContent}\n\nRevision addition: ${addition}\n\nI will clarify that AI surveillance can only be used for limited high-risk scenarios, with transparent notice, human review, data retention limits, and an appeal process.`;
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
              Now revise your personal artifact. The key is not only changing words, but explaining why you changed them, which feedback you used, and whether your viewpoint shifted.
            </div>
          </div>

          <div className="generated-card">
            <div className="generated-card-header">
              <div><div className="eyebrow">Received Feedback</div><h2>Select Feedback to Respond To</h2></div>
              <span className="badge">{selectedFeedback.length} selected</span>
            </div>
            <div className="generated-card-body">
              <div className="thinking-grid">
                {feedback.map((item) => (
                  <button className={`thinking-card ${selectedIds.includes(item.id) ? "active" : ""}`} key={item.id} onClick={() => toggleFeedback(item.id)} type="button">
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
            <div className="coach-avatar">You</div>
          </div>

          <div className="row">
            <button className="btn secondary" onClick={() => setDraftVisible(true)} type="button"><RefreshCw size={16} /><span>Generate Revision Draft</span></button>
          </div>

          {draftVisible ? (
            <div className="generated-card">
              <div className="generated-card-header">
                <div><div className="eyebrow">Generated</div><h2>Revised Version Draft</h2></div>
                <span className="badge gold">Needs Confirmation</span>
              </div>
              <div className="generated-card-body">
                <div className="spotlight-card">
                  <strong>Revision Rationale</strong>
                  <p>I am responding to feedback from {selectedFeedback.map((item) => item.from).join(", ") || "peers"} because it identified gaps in governance conditions and evidence links.</p>
                </div>
                <div className="thinking-card"><strong>New Version Content</strong><p style={{ whiteSpace: "pre-line" }}>{revisedContent}</p></div>
                <div className="thinking-card"><strong>Viewpoint Shift</strong><p>My view moved from limited support to support only when governance mechanisms are explicit.</p></div>
              </div>
              <div className="generated-actions">
                <button className="btn secondary" onClick={() => setDraftVisible(false)} type="button">Keep Revising</button>
                <Link className="btn" href={`/student/tasks/${taskId}/group`}><span>Confirm and Enter Group Collaboration</span><ArrowRight size={17} /></Link>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <div className="conversation-composer">
        <div className="conversation-composer-inner micro-input">
          <input className="input" onChange={(event) => { setRevisionNote(event.target.value); setDraftVisible(false); }} placeholder="Tell AI what you will change and why..." value={revisionNote} />
          <button className="btn" onClick={() => setDraftVisible(true)} type="button"><Send size={16} /><span>Generate</span></button>
        </div>
      </div>
    </section>
  );
}
