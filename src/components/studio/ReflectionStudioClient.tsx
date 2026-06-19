"use client";

import { CheckCircle2, Send } from "lucide-react";
import { useMemo, useState } from "react";

interface ReflectionStudioClientProps {
  initialPosition: string;
  revisedPosition: string;
  groupInsight: string;
}

export function ReflectionStudioClient({ initialPosition, revisedPosition, groupInsight }: ReflectionStudioClientProps) {
  const [thought, setThought] = useState("I noticed that my view moved from supporting limited use to emphasizing governance conditions first.");
  const [reportVisible, setReportVisible] = useState(false);

  const report = useMemo(
    () => ({
      change: thought,
      evidence: "Peer feedback helped me see that data retention limits and access permissions need specific evidence.",
      collaboration: groupInsight,
      next: "Next, I want to investigate student appeal mechanisms and data deletion rights."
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
              The final step is not just summarizing the answer. Review how your understanding changed, who influenced you, which evidence mattered, and what remains unresolved.
            </div>
          </div>

          <div className="thinking-grid">
            <div className="thinking-card"><strong>Initial Viewpoint</strong><p>{initialPosition}</p></div>
            <div className="thinking-card"><strong>Revised Viewpoint</strong><p>{revisedPosition}</p></div>
          </div>

          <div className="coach-turn student">
            <div className="coach-bubble">{thought}</div>
            <div className="coach-avatar">You</div>
          </div>

          <div className="row">
            <button className="btn secondary" onClick={() => setReportVisible(true)} type="button"><CheckCircle2 size={16} /><span>Generate Reflection Report</span></button>
          </div>

          {reportVisible ? (
            <div className="generated-card">
              <div className="generated-card-header">
                <div><div className="eyebrow">Generated</div><h2>Personal Reflection Report</h2></div>
                <span className="badge green">Complete</span>
              </div>
              <div className="generated-card-body">
                <div className="thinking-grid">
                  <div className="thinking-card"><strong>How My View Changed</strong><p>{report.change}</p></div>
                  <div className="thinking-card"><strong>Feedback or Evidence That Influenced Me</strong><p>{report.evidence}</p></div>
                  <div className="thinking-card"><strong>What I Learned From Group Collaboration</strong><p>{report.collaboration}</p></div>
                  <div className="thinking-card"><strong>Next Question</strong><p>{report.next}</p></div>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <div className="conversation-composer">
        <div className="conversation-composer-inner micro-input">
          <input className="input" onChange={(event) => { setThought(event.target.value); setReportVisible(false); }} placeholder="Write one reflection sentence..." value={thought} />
          <button className="btn" onClick={() => setReportVisible(true)} type="button"><Send size={16} /><span>Generate</span></button>
        </div>
      </div>
    </section>
  );
}
