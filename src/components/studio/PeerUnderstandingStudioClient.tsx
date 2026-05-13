"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, HelpCircle, Send, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";

interface PeerArtifactSummary {
  id: string;
  authorName: string;
  title: string;
  content: string;
  uncertainty: string;
  evidence: string;
  materials: Array<{
    id: string;
    title: string;
    type: string;
    description: string;
  }>;
}

interface PeerUnderstandingStudioClientProps {
  taskId: string;
  artifacts: PeerArtifactSummary[];
}

const quizQuestions = [
  {
    id: "core",
    question: "TA 的核心观点更接近哪一个？",
    options: ["支持全面监控", "反对任何技术", "支持有限场景并强调治理条件"],
    answer: "支持有限场景并强调治理条件"
  },
  {
    id: "uncertainty",
    question: "TA 最主要的不确定点是什么？",
    options: ["数据保存和访问边界", "PPT 怎么做", "小组谁来汇报"],
    answer: "数据保存和访问边界"
  },
  {
    id: "feedback-ready",
    question: "反馈前你最应该先做什么？",
    options: ["直接判断对错", "先复述 TA 的想法", "让 AI 写反馈"],
    answer: "先复述 TA 的想法"
  }
];

export function PeerUnderstandingStudioClient({ taskId, artifacts }: PeerUnderstandingStudioClientProps) {
  const [selectedId, setSelectedId] = useState(artifacts[0]?.id ?? "");
  const [question, setQuestion] = useState("");
  const [asked, setAsked] = useState<string[]>([]);
  const [quizVisible, setQuizVisible] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const selected = artifacts.find((artifact) => artifact.id === selectedId) ?? artifacts[0];
  const firstMaterial = selected?.materials[0];
  const correctCount = useMemo(
    () => quizQuestions.filter((item) => answers[item.id] === item.answer).length,
    [answers]
  );

  function askQuestion() {
    const clean = question.trim();
    if (!clean) return;
    setAsked((current) => [...current, clean]);
    setQuestion("");
  }

  function chooseAnswer(questionId: string, option: string) {
    setAnswers((current) => ({ ...current, [questionId]: option }));
  }

  return (
    <section className="studio-center-card conversation-stage">
      <div className="conversation-main">
        <div className="conversation-inner">
          <div className="coach-turn">
            <div className="coach-avatar">AI</div>
            <div className="coach-bubble">
              这一阶段先不要评价同伴。我们先一起读懂 TA 的作品：核心观点是什么、依据是什么、哪里还不确定。
            </div>
          </div>

          <div className="studio-choice-row">
            {artifacts.map((artifact) => (
              <button
                className={`studio-choice ${artifact.id === selectedId ? "selected" : ""}`}
                key={artifact.id}
                onClick={() => {
                  setSelectedId(artifact.id);
                  setQuizVisible(false);
                  setAnswers({});
                }}
                type="button"
              >
                <span className="studio-choice-title">{artifact.authorName}</span>
                <p>{artifact.title}</p>
              </button>
            ))}
          </div>

          {selected ? (
            <div className="generated-card">
              <div className="generated-card-header">
                <div>
                  <div className="eyebrow">Peer Artifact</div>
                  <h2>{selected.title}</h2>
                </div>
                <span className="badge">{selected.authorName}</span>
              </div>
              <div className="generated-card-body">
                <div className="spotlight-card">
                  <strong>同伴作品原文</strong>
                  <p>{selected.content}</p>
                </div>
                <div>
                  <div className="section-label">
                    <h3>TA 关联的真实材料</h3>
                    <span className="badge">{selected.materials.length} 份</span>
                  </div>
                  <div className="thinking-grid">
                    {selected.materials.map((material) => (
                      <div className="thinking-card" key={material.id}>
                        <span className="badge">{material.type}</span>
                        <strong>{material.title}</strong>
                        <p>{material.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="thinking-grid">
                  <div className="thinking-card">
                    <strong>AI 慢速解释</strong>
                    <p>
                      TA 的作品需要和材料一起看。比如
                      {firstMaterial ? `《${firstMaterial.title}》` : "关联材料"}
                      说明了 TA 为什么关注这个条件，而不是只表达个人偏好。
                    </p>
                  </div>
                  <div className="thinking-card">
                    <strong>重点看这里</strong>
                    <p>{selected.evidence}</p>
                  </div>
                  <div className="thinking-card">
                    <strong>TA 的不确定点</strong>
                    <p>{selected.uncertainty}</p>
                  </div>
                  <div className="thinking-card">
                    <strong>读完先别急着反馈</strong>
                    <p>先尝试用自己的话复述 TA 的观点，再进入小测试。</p>
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          {asked.map((item, index) => (
            <div className="coach-turn student" key={`${index}-${item}`}>
              <div className="coach-bubble">{item}</div>
              <div className="coach-avatar">你</div>
            </div>
          ))}

          {asked.length ? (
            <div className="coach-turn">
              <div className="coach-avatar">AI</div>
              <div className="coach-bubble">
                好问题。你问的是理解边界，不是评价对错。可以回到作品里找 TA 对“治理条件”的说明，再看 TA 的不确定点。
              </div>
            </div>
          ) : null}

          <div className="row">
            <button className="btn secondary" onClick={() => setQuizVisible(true)} type="button">
              <Sparkles size={16} />
              <span>开始理解小测试</span>
            </button>
          </div>

          {quizVisible ? (
            <div className="generated-card">
              <div className="generated-card-header">
                <div>
                  <div className="eyebrow">Mini Check</div>
                  <h2>我真的理解 TA 了吗？</h2>
                </div>
                <span className={`badge ${correctCount === quizQuestions.length ? "green" : "gold"}`}>
                  {correctCount}/{quizQuestions.length}
                </span>
              </div>
              <div className="generated-card-body">
                {quizQuestions.map((item) => (
                  <div className="thinking-card" key={item.id}>
                    <strong>{item.question}</strong>
                    <div className="row" style={{ marginTop: 10 }}>
                      {item.options.map((option) => {
                        const selectedOption = answers[item.id] === option;
                        const isCorrect = selectedOption && option === item.answer;
                        return (
                          <button
                            className={`btn ${selectedOption ? "" : "secondary"}`}
                            key={option}
                            onClick={() => chooseAnswer(item.id, option)}
                            type="button"
                          >
                            {isCorrect ? <CheckCircle2 size={16} /> : null}
                            <span>{option}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
                {correctCount === quizQuestions.length ? (
                  <div className="spotlight-card">
                    <strong>可以进入反馈</strong>
                    <p>你已经能复述对方观点、识别不确定点，并知道反馈前要先理解。</p>
                  </div>
                ) : (
                  <div className="spotlight-card">
                    <strong>再看一眼</strong>
                    <p>还没全对。AI 建议你先复述 TA 的核心观点，再重新选择。</p>
                  </div>
                )}
              </div>
              <div className="generated-actions">
                <button className="btn secondary" onClick={() => setQuizVisible(false)} type="button">回去再读</button>
                <Link className="btn" href={`/student/tasks/${taskId}/feedback`}>
                  <span>进入同伴反馈</span>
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
            onChange={(event) => setQuestion(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") askQuestion();
            }}
            placeholder="问 AI：这位同学这句话是什么意思？哪里是核心观点？"
            value={question}
          />
          <button className="btn" onClick={askQuestion} type="button">
            <Send size={16} />
            <span>提问</span>
          </button>
        </div>
      </div>
    </section>
  );
}
