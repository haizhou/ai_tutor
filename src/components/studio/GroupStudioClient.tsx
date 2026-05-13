"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, MessageSquare, Send, UsersRound } from "lucide-react";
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
  const [focus, setFocus] = useState("把安全和隐私的分歧转成条件化治理方案。");
  const [summaryVisible, setSummaryVisible] = useState(false);
  const [selectedEvidence, setSelectedEvidence] = useState<string[]>(evidence.slice(0, 1).map((item) => item.id));

  const selectedEvidenceItems = evidence.filter((item) => selectedEvidence.includes(item.id));
  const groupDraft = useMemo(
    () =>
      `${initialOutput}\n\n小组协作补充：我们将分歧转化为条件化方案。当前重点是：${focus}\n\n已使用证据：${selectedEvidenceItems
        .map((item) => item.title)
        .join("、") || "暂无"}`,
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
              现在进入小组协作。我的任务是帮助你们看见观点关系、证据缺口和未解决分歧，但最终决定由小组做。
            </div>
          </div>

          <div className="generated-card">
            <div className="generated-card-header">
              <div>
                <div className="eyebrow">Group Question</div>
                <h2>{sharedQuestion}</h2>
              </div>
              <span className="badge">
                <UsersRound size={15} />
                {members.length} 人
              </span>
            </div>
            <div className="generated-card-body">
              <div className="thinking-grid">
                {members.map((member) => (
                  <div className="thinking-card" key={member.id}>
                    <strong>{member.name}</strong>
                    <p>{member.position}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="coach-turn">
            <div className="coach-avatar">AI</div>
            <div className="coach-bubble">
              我观察到：小组不是简单支持或反对，而是在协商“什么条件下可以使用”。请选择要纳入共同产出的证据。
            </div>
          </div>

          <div className="thinking-grid">
            {evidence.map((item) => (
              <button
                className={`thinking-card ${selectedEvidence.includes(item.id) ? "active" : ""}`}
                key={item.id}
                onClick={() => toggleEvidence(item.id)}
                type="button"
              >
                <span className="badge green">{item.status}</span>
                <strong>{item.title}</strong>
                <p>{item.claim}</p>
              </button>
            ))}
          </div>

          <div className="coach-turn student">
            <div className="coach-bubble">{focus}</div>
            <div className="coach-avatar">组</div>
          </div>

          <div className="row">
            <button className="btn secondary" onClick={() => setSummaryVisible(true)} type="button">
              <MessageSquare size={16} />
              <span>生成小组共识草稿</span>
            </button>
          </div>

          {summaryVisible ? (
            <div className="generated-card">
              <div className="generated-card-header">
                <div>
                  <div className="eyebrow">Generated</div>
                  <h2>小组共同产出草稿</h2>
                </div>
                <span className="badge gold">待确认</span>
              </div>
              <div className="generated-card-body">
                <div className="thinking-card">
                  <strong>共同文档</strong>
                  <p style={{ whiteSpace: "pre-line" }}>{groupDraft}</p>
                </div>
                <div className="spotlight-card">
                  <strong>AI 检查</strong>
                  <p>还需要明确：谁有权访问监控数据，以及学生如何申诉。</p>
                </div>
              </div>
              <div className="generated-actions">
                <button className="btn secondary" onClick={() => setSummaryVisible(false)} type="button">继续讨论</button>
                <Link className="btn" href={`/student/tasks/${taskId}/reflection`}>
                  <span>确认并进入反思</span>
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
              setFocus(event.target.value);
              setSummaryVisible(false);
            }}
            placeholder="输入小组当前想推进的问题或共识..."
            value={focus}
          />
          <button className="btn" onClick={() => setSummaryVisible(true)} type="button">
            <Send size={16} />
            <span>生成</span>
          </button>
        </div>
      </div>
    </section>
  );
}

