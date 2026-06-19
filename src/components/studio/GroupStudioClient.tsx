"use client";

import Link from "next/link";
import { ArrowRight, MessageSquare, Send, UsersRound } from "lucide-react";
import { useMemo, useState } from "react";

interface MemberPosition {
  id: string;
  name: string;
  position: string;
}

interface GroupEvidence {
  id: string;
  title: string;
  claim: string;
  status: string;
}

interface GroupStudioClientProps {
  taskId: string;
  sharedQuestion: string;
  members: MemberPosition[];
  evidence: GroupEvidence[];
  initialOutput: string;
}

export function GroupStudioClient({ taskId, sharedQuestion, members, evidence, initialOutput }: GroupStudioClientProps) {
  const [focus, setFocus] = useState("Turn the safety-versus-privacy disagreement into a conditional governance proposal.");
  const [summaryVisible, setSummaryVisible] = useState(false);
  const [selectedEvidence, setSelectedEvidence] = useState<string[]>(evidence.slice(0, 1).map((item) => item.id));

  const selectedEvidenceItems = evidence.filter((item) => selectedEvidence.includes(item.id));
  const groupDraft = useMemo(
    () =>
      `${initialOutput}\n\nGroup collaboration addition: We are turning disagreement into a conditional proposal. Current focus: ${focus}\n\nEvidence used: ${selectedEvidenceItems.map((item) => item.title).join(", ") || "none yet"}`,
    [focus, initialOutput, selectedEvidenceItems]
  );

  function toggleEvidence(id: string) {
    setSelectedEvidence((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  }

  return (
    <section className="studio-center-card conversation-stage">
      <div className="conversation-main">
        <div className="conversation-inner">
          <div className="coach-turn">
            <div className="coach-avatar">AI</div>
            <div className="coach-bubble">
              You are now in group collaboration. My job is to help the group notice viewpoint relationships, evidence gaps, and unresolved disagreements. The final decision belongs to the group.
            </div>
          </div>

          <div className="generated-card">
            <div className="generated-card-header">
              <div><div className="eyebrow">Group Question</div><h2>{sharedQuestion}</h2></div>
              <span className="badge"><UsersRound size={15} />{members.length} members</span>
            </div>
            <div className="generated-card-body">
              <div className="thinking-grid">
                {members.map((member) => (
                  <div className="thinking-card" key={member.id}><strong>{member.name}</strong><p>{member.position}</p></div>
                ))}
              </div>
            </div>
          </div>

          <div className="coach-turn">
            <div className="coach-avatar">AI</div>
            <div className="coach-bubble">
              I notice that the group is not simply supporting or opposing deployment. You are negotiating the conditions under which use might be allowed. Select evidence to include in the shared output.
            </div>
          </div>

          <div className="thinking-grid">
            {evidence.map((item) => (
              <button className={`thinking-card ${selectedEvidence.includes(item.id) ? "active" : ""}`} key={item.id} onClick={() => toggleEvidence(item.id)} type="button">
                <span className="badge green">{item.status}</span>
                <strong>{item.title}</strong>
                <p>{item.claim}</p>
              </button>
            ))}
          </div>

          <div className="coach-turn student">
            <div className="coach-bubble">{focus}</div>
            <div className="coach-avatar">Group</div>
          </div>

          <div className="row">
            <button className="btn secondary" onClick={() => setSummaryVisible(true)} type="button"><MessageSquare size={16} /><span>Generate Group Consensus Draft</span></button>
          </div>

          {summaryVisible ? (
            <div className="generated-card">
              <div className="generated-card-header">
                <div><div className="eyebrow">Generated</div><h2>Shared Group Output Draft</h2></div>
                <span className="badge gold">Needs Confirmation</span>
              </div>
              <div className="generated-card-body">
                <div className="thinking-card"><strong>Shared Document</strong><p style={{ whiteSpace: "pre-line" }}>{groupDraft}</p></div>
                <div className="spotlight-card"><strong>AI Check</strong><p>Clarify who has permission to access surveillance data and how students can appeal.</p></div>
              </div>
              <div className="generated-actions">
                <button className="btn secondary" onClick={() => setSummaryVisible(false)} type="button">Keep Discussing</button>
                <Link className="btn" href={`/student/tasks/${taskId}/reflection`}><span>Confirm and Reflect</span><ArrowRight size={17} /></Link>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <div className="conversation-composer">
        <div className="conversation-composer-inner micro-input">
          <input className="input" onChange={(event) => { setFocus(event.target.value); setSummaryVisible(false); }} placeholder="Enter the issue or consensus your group wants to advance..." value={focus} />
          <button className="btn" onClick={() => setSummaryVisible(true)} type="button"><Send size={16} /><span>Generate</span></button>
        </div>
      </div>
    </section>
  );
}
