"use client";

import Link from "next/link";
import { ArrowRight, Bot, CheckCircle2, ChevronRight, Link2, MessageSquare, Plus, Send, Sparkles, UsersRound } from "lucide-react";
import { useMemo, useState } from "react";

interface MemberPosition {
  id: string;
  name: string;
  position: string;
  uncertainty: string;
}

interface GroupEvidence {
  id: string;
  title: string;
  claim: string;
  status: string;
}

interface DisagreementItem {
  id: string;
  title: string;
  description: string;
  status: string;
}

interface DiscussionMessage {
  id: string;
  author: string;
  type: string;
  content: string;
}

interface GroupWorkspaceClientProps {
  taskId: string;
  sharedQuestion: string;
  members: MemberPosition[];
  evidence: GroupEvidence[];
  disagreements: DisagreementItem[];
  initialOutput: string;
  initialMessages: DiscussionMessage[];
}

const agenda = [
  { title: "Viewpoint Alignment", progress: 78 },
  { title: "Evidence Selection", progress: 54 },
  { title: "Disagreement Work", progress: 28 },
  { title: "Shared Output", progress: 42 }
];

export function GroupWorkspaceClient({
  taskId,
  sharedQuestion,
  members,
  evidence,
  disagreements,
  initialOutput,
  initialMessages
}: GroupWorkspaceClientProps) {
  const [activeMember, setActiveMember] = useState<MemberPosition>(members[0]);
  const [selectedEvidence, setSelectedEvidence] = useState<string[]>(evidence.slice(0, 1).map((item) => item.id));
  const [doc, setDoc] = useState(initialOutput);
  const [reportVisible, setReportVisible] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState(initialMessages);

  const selectedEvidenceItems = evidence.filter((item) => selectedEvidence.includes(item.id));

  const keyPoint = useMemo(() => {
    if (!activeMember) return "Choose one member first, then clarify and question that viewpoint.";
    if (!selectedEvidenceItems.length) return "No evidence has been selected yet. Choose one source that can support or challenge this viewpoint.";
    return `${activeMember.name}'s viewpoint needs a clearer connection to the selected evidence.`;
  }, [activeMember, selectedEvidenceItems.length]);

  function toggleEvidence(id: string) {
    setSelectedEvidence((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  }

  function generateDoc() {
    const evidenceText = selectedEvidenceItems.map((item) => `- ${item.title}`).join("\n") || "- Evidence to add";
    setDoc(
      `## Shared Group Position\n\nWe think this issue should not be answered with a simple yes or no. AI surveillance may be used as a safety support tool only when limited scenarios, transparent notice, data minimization, human review, retention limits, and appeal mechanisms are clearly defined.\n\n## Viewpoint Integration\n\n${members
        .map((member) => `- ${member.name}: ${member.position}`)
        .join("\n")}\n\n## Evidence Used\n\n${evidenceText}\n\n## Unresolved Questions\n\nWho has permission to access the relevant data, and how can students appeal effectively?`
    );
    setReportVisible(true);
  }

  function sendMessage() {
    const clean = message.trim();
    if (!clean) return;
    setMessages((current) => [
      ...current,
      {
        id: `msg-${Date.now()}`,
        author: "Me",
        type: "Viewpoint",
        content: clean
      }
    ]);
    setMessage("");
  }

  return (
    <div className="group-room-shell">
      <header className="group-room-topbar">
        <div className="room-control ghost">
          <ChevronRight size={18} />
        </div>
        <div className="room-status">
          <span />
          <strong>Collaborating / 40:12</strong>
        </div>
        <div className="room-link">
          <Link2 size={16} />
          <span>group-space/{taskId}</span>
        </div>
        <Link className="room-invite" href={`/student/tasks/${taskId}/community`}>
          <Plus size={17} />
          <span>Invite Members</span>
        </Link>
      </header>

      <main className="group-room-layout">
        <aside className="room-left">
          <section className="room-card room-overview-card">
            <div className="room-card-top">
              <UsersRound size={18} />
              <Link href={`/student/tasks/${taskId}/community`}><ArrowRight size={17} /></Link>
            </div>
            <h2>Alpha Group Collaboration</h2>
            <p>Finish viewpoint integration first, then decide which evidence belongs in the final report.</p>
            <div className="room-members">
              {members.slice(0, 4).map((member) => (
                <button
                  className={member.id === activeMember?.id ? "active" : ""}
                  key={member.id}
                  onClick={() => {
                    setActiveMember(member);
                    setReportVisible(false);
                  }}
                  type="button"
                >
                  <span>{member.name.slice(0, 1)}</span>
                  <small>{member.name}</small>
                </button>
              ))}
            </div>
          </section>

          <section className="room-agenda">
            {agenda.map((item) => (
              <details className="agenda-card" key={item.title}>
                <summary>
                  <span>
                    <strong>{item.title}</strong>
                  </span>
                  <ArrowRight size={16} />
                </summary>
                <div className="agenda-progress"><i style={{ width: `${item.progress}%` }} /></div>
                <p>{item.title === "Disagreement Work" ? "Turn different views into conditions, boundaries, or questions to verify." : "Only the current information is expanded; everything else stays folded."}</p>
              </details>
            ))}
          </section>
        </aside>

        <section className="room-stage">
          <div className="stage-main-card">
            <div className="stage-gradient" />
            <div className="stage-content">
              <div className="eyebrow">Current Speaker</div>
              <h1>{reportVisible ? "Shared Output Draft" : activeMember?.name ?? "Group Discussion"}</h1>
              <p>{reportVisible ? sharedQuestion : "First clarify, question, and connect evidence around this member's viewpoint."}</p>
              {reportVisible ? (
                <div className="stage-doc">{doc}</div>
              ) : (
                <div className="stage-speaker-card">
                  <strong>Viewpoint</strong>
                  <p>{activeMember?.position}</p>
                  <strong>Still Needs Clarification</strong>
                  <p>{activeMember?.uncertainty}</p>
                  <span>After the meeting, the collaboration coach can generate a shared output draft.</span>
                </div>
              )}
            </div>
            <div className="stage-actions">
              <button className="room-tool-button" onClick={generateDoc} type="button">
                <Sparkles size={18} />
                <span>Generate Shared Output</span>
              </button>
              <Link className="room-tool-button dark" href={`/student/tasks/${taskId}/reflection`}>
                <ArrowRight size={18} />
                <span>Enter Reflection</span>
              </Link>
            </div>
          </div>

          <div className="participant-strip">
            {members.filter((member) => member.id !== activeMember?.id).slice(0, 3).map((member, index) => (
              <button
                className="participant-tile"
                key={member.id}
                onClick={() => {
                  setActiveMember(member);
                  setReportVisible(false);
                }}
                type="button"
              >
                <span className={`participant-bg tone-${index + 1}`} />
                <strong>{member.name}</strong>
                <small>{member.uncertainty}</small>
              </button>
            ))}
          </div>
        </section>

        <aside className="room-right">
          <section className="room-card keypoints-card">
            <div className="room-card-header">
              <div>
                <div className="eyebrow">Current Focus</div>
                <h2>Collaboration Coach</h2>
              </div>
              <Bot size={18} />
            </div>

            <div className="keypoint-primary">
              <span className="toggle-dot active" />
              <strong>{keyPoint}</strong>
            </div>

            <div className="keypoints-scroll">
              <details open className="room-detail">
                <summary>
                  <span>Selected Evidence</span>
                  <small>{selectedEvidenceItems.length}</small>
                </summary>
                <div className="evidence-compact-list">
                  {evidence.map((item) => (
                    <button
                      className={selectedEvidence.includes(item.id) ? "active" : ""}
                      key={item.id}
                      onClick={() => toggleEvidence(item.id)}
                      type="button"
                    >
                      <CheckCircle2 size={15} />
                      <span>{item.title}</span>
                    </button>
                  ))}
                </div>
              </details>

              <details className="room-detail">
                <summary>
                  <span>Member Viewpoints</span>
                  <small>{members.length}</small>
                </summary>
                <div className="compact-text-list">
                  {members.map((member) => (
                    <button
                      className={member.id === activeMember?.id ? "active" : ""}
                      key={member.id}
                      onClick={() => {
                        setActiveMember(member);
                        setReportVisible(false);
                      }}
                      type="button"
                    >
                      <strong>{member.name}</strong>
                      <span>{member.position}</span>
                    </button>
                  ))}
                </div>
              </details>

              <details className="room-detail">
                <summary>
                  <span>Open Disagreements</span>
                  <small>{disagreements.length}</small>
                </summary>
                <div className="compact-text-list">
                  {disagreements.map((item) => (
                    <div key={item.id}>
                      <strong>{item.title}</strong>
                      <span>{item.description}</span>
                    </div>
                  ))}
                </div>
              </details>
            </div>
          </section>

          <section className="room-card room-chat-card">
            <div className="room-card-header">
              <div>
                <div className="eyebrow">Chat</div>
                <h2>Discussion Stream</h2>
              </div>
              <MessageSquare size={18} />
            </div>

            <div className="room-chat-list">
              {messages.slice(-4).map((item) => (
                <div className={`room-chat-message ${item.author === "Me" ? "mine" : ""}`} key={item.id}>
                  <strong>{item.author}</strong>
                  <p>{item.content}</p>
                </div>
              ))}
            </div>

            <div className="room-chat-composer">
              <input
                onChange={(event) => setMessage(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") sendMessage();
                }}
                placeholder="Type your contribution here..."
                value={message}
              />
              <button onClick={sendMessage} type="button">
                <Send size={17} />
              </button>
            </div>
          </section>
        </aside>
      </main>
    </div>
  );
}
