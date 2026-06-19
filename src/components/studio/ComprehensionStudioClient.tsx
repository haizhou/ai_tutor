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
  "Is the core viewpoint clear?",
  "Does it explain the limited-use conditions?",
  "Are evidence and viewpoint connected?",
  "Are uncertainties visible?",
  "Does it name places where peers may misunderstand?"
];

const initialChecked: Record<string, boolean> = {
  "Is the core viewpoint clear?": true,
  "Does it explain the limited-use conditions?": true,
  "Are evidence and viewpoint connected?": false,
  "Are uncertainties visible?": true,
  "Does it name places where peers may misunderstand?": false
};

export function ComprehensionStudioClient({ taskId, artifactTitle, artifactContent }: ComprehensionStudioClientProps) {
  const [concern, setConcern] = useState("Peers may think I support broad surveillance.");
  const [reviewVisible, setReviewVisible] = useState(false);
  const [checked, setChecked] = useState<Record<string, boolean>>(initialChecked);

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
              I will now check your artifact from a peer reader's perspective. The goal is not grading; it is making sure others can understand your viewpoint, evidence, and uncertainty.
            </div>
          </div>

          <div className="generated-card">
            <div className="generated-card-header">
              <div>
                <div className="eyebrow">Artifact</div>
                <h2>{artifactTitle}</h2>
              </div>
              <span className="badge gold">Ready to Publish</span>
            </div>
            <div className="generated-card-body">
              <p>{artifactContent}</p>
            </div>
          </div>

          <div className="coach-turn student">
            <div className="coach-bubble">{concern}</div>
            <div className="coach-avatar">You</div>
          </div>

          <div className="coach-turn">
            <div className="coach-avatar">AI</div>
            <div className="coach-bubble">
              That concern makes sense. Generate a comprehension check and I will list what a peer may still miss.
            </div>
          </div>

          <div className="row">
            <button className="btn secondary" onClick={() => setReviewVisible(true)} type="button">
              <RefreshCw size={16} />
              <span>Generate Understanding Check</span>
            </button>
          </div>

          {reviewVisible ? (
            <div className="generated-card">
              <div className="generated-card-header">
                <div>
                  <div className="eyebrow">Generated</div>
                  <h2>Peer Perspective Check</h2>
                </div>
                <span className={`badge ${missing.length ? "gold" : "green"}`}>
                  {missing.length ? `${missing.length} items to add` : "Ready to Publish"}
                </span>
              </div>
              <div className="generated-card-body">
                {checks.map((item) => (
                  <button className={`context-card ${checked[item] ? "active" : ""}`} key={item} onClick={() => toggle(item)} type="button">
                    <div className="between">
                      <strong>{item}</strong>
                      {checked[item] ? <CheckCircle2 size={18} color="#1f7a55" /> : <span className="badge gold">Needs Detail</span>}
                    </div>
                  </button>
                ))}
                <div className="spotlight-card">
                  <strong>AI Suggestion</strong>
                  <p>
                    Add one opening sentence that says you are discussing governance boundaries for limited scenarios, not supporting broad surveillance. Then connect data retention limits to the source you cite.
                  </p>
                </div>
              </div>
              <div className="generated-actions">
                <button className="btn secondary" onClick={() => setReviewVisible(false)} type="button">Keep Revising</button>
                <Link className="btn" href={`/student/tasks/${taskId}/peer-understanding`}>
                  <span>Confirm and Publish to Group</span>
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
            placeholder="Tell AI what peers might not understand..."
            value={concern}
          />
          <button className="btn" onClick={() => setReviewVisible(true)} type="button">
            <Send size={16} />
            <span>Check</span>
          </button>
        </div>
      </div>
    </section>
  );
}
