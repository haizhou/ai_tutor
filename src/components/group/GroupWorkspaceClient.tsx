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
  { title: "观点对齐", progress: 78 },
  { title: "证据选择", progress: 54 },
  { title: "分歧处理", progress: 28 },
  { title: "共同产出", progress: 42 }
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
    if (!activeMember) return "先选择一位同学，围绕 TA 的观点进行澄清和追问。";
    if (!selectedEvidenceItems.length) return "当前还没有选择证据，建议先挑选一条能支撑或挑战该观点的材料。";
    return `${activeMember.name} 的观点需要和已选证据建立更明确的连接。`;
  }, [activeMember, selectedEvidenceItems.length]);

  function toggleEvidence(id: string) {
    setSelectedEvidence((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  }

  function generateDoc() {
    const evidenceText = selectedEvidenceItems.map((item) => `- ${item.title}`).join("\n") || "- 待补充证据";
    setDoc(
      `## 小组共同立场\n\n我们认为这个项目议题不应被简单支持或反对。只有在限定场景、透明告知、数据最小化、人工复核、保存期限和申诉机制明确的情况下，技术方案才可以作为安全辅助工具使用。\n\n## 观点整合\n\n${members
        .map((member) => `- ${member.name}：${member.position}`)
        .join("\n")}\n\n## 已使用证据\n\n${evidenceText}\n\n## 未解决问题\n\n谁有权访问相关数据，以及学生如何有效申诉。`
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
        author: "我",
        type: "观点",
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
          <strong>协作中 · 40:12</strong>
        </div>
        <div className="room-link">
          <Link2 size={16} />
          <span>group-space/{taskId}</span>
        </div>
        <Link className="room-invite" href={`/student/tasks/${taskId}/community`}>
          <Plus size={17} />
          <span>邀请成员</span>
        </Link>
      </header>

      <main className="group-room-layout">
        <aside className="room-left">
          <section className="room-card room-overview-card">
            <div className="room-card-top">
              <UsersRound size={18} />
              <Link href={`/student/tasks/${taskId}/community`}><ArrowRight size={17} /></Link>
            </div>
            <h2>Alpha 小组协作</h2>
            <p>今天先完成观点整合，再决定哪些证据进入最终报告。</p>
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
                <p>{item.title === "分歧处理" ? "把不同观点转成条件、边界或待验证问题。" : "只展示当前需要处理的信息，其余内容保持折叠。"}</p>
              </details>
            ))}
          </section>
        </aside>

        <section className="room-stage">
          <div className="stage-main-card">
            <div className="stage-gradient" />
            <div className="stage-content">
              <div className="eyebrow">当前发言</div>
              <h1>{reportVisible ? "共同产出草稿" : activeMember?.name ?? "小组讨论"}</h1>
              <p>{reportVisible ? sharedQuestion : "当前先围绕这位同学的观点进行澄清、追问和证据连接。"}</p>
              {reportVisible ? (
                <div className="stage-doc">{doc}</div>
              ) : (
                <div className="stage-speaker-card">
                  <strong>观点</strong>
                  <p>{activeMember?.position}</p>
                  <strong>仍需澄清</strong>
                  <p>{activeMember?.uncertainty}</p>
                  <span>会议完成后，再由协作助教生成共同产出草稿。</span>
                </div>
              )}
            </div>
            <div className="stage-actions">
              <button className="room-tool-button" onClick={generateDoc} type="button">
                <Sparkles size={18} />
                <span>生成共同产出</span>
              </button>
              <Link className="room-tool-button dark" href={`/student/tasks/${taskId}/reflection`}>
                <ArrowRight size={18} />
                <span>进入反思</span>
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
                <div className="eyebrow">当前焦点</div>
                <h2>协作助教</h2>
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
                  <span>已选证据</span>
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
                  <span>成员观点</span>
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
                  <span>待处理分歧</span>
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
                <h2>讨论流</h2>
              </div>
              <MessageSquare size={18} />
            </div>

            <div className="room-chat-list">
              {messages.slice(-4).map((item) => (
                <div className={`room-chat-message ${item.author === "我" ? "mine" : ""}`} key={item.id}>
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
                placeholder="在此输入你的发言..."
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
