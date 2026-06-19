"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Send, Sparkles } from "lucide-react";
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
    question: "Which option best matches the peer's core viewpoint?",
    options: ["Support broad surveillance", "Reject every technology use", "Support limited scenarios with governance conditions"],
    answer: "Support limited scenarios with governance conditions"
  },
  {
    id: "uncertainty",
    question: "What is the peer mainly uncertain about?",
    options: ["Data retention and access boundaries", "How to design slides", "Who will present for the group"],
    answer: "Data retention and access boundaries"
  },
  {
    id: "feedback-ready",
    question: "What should you do before giving feedback?",
    options: ["Judge the work immediately", "Restate the peer's idea first", "Ask AI to write the feedback"],
    answer: "Restate the peer's idea first"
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
  const correctCount = useMemo(() => quizQuestions.filter((item) => answers[item.id] === item.answer).length, [answers]);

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
              Do not evaluate your peer yet. First, understand the artifact: the core viewpoint, the evidence, and the parts that remain uncertain.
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
                <div><div className="eyebrow">Peer Artifact</div><h2>{selected.title}</h2></div>
                <span className="badge">{selected.authorName}</span>
              </div>
              <div className="generated-card-body">
                <div className="spotlight-card"><strong>Peer Artifact Text</strong><p>{selected.content}</p></div>
                <div>
                  <div className="section-label"><h3>Materials Linked by the Peer</h3><span className="badge">{selected.materials.length} items</span></div>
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
                    <strong>AI Slow Reading</strong>
                    <p>{firstMaterial ? `${firstMaterial.title} helps explain why this condition matters.` : "Read the linked material before giving feedback."}</p>
                  </div>
                  <div className="thinking-card"><strong>Focus Here</strong><p>{selected.evidence}</p></div>
                  <div className="thinking-card"><strong>Peer Uncertainty</strong><p>{selected.uncertainty}</p></div>
                  <div className="thinking-card"><strong>Pause Before Feedback</strong><p>Try restating the peer's viewpoint in your own words before the mini check.</p></div>
                </div>
              </div>
            </div>
          ) : null}

          {asked.map((item, index) => (
            <div className="coach-turn student" key={`${index}-${item}`}><div className="coach-bubble">{item}</div><div className="coach-avatar">You</div></div>
          ))}

          {asked.length ? (
            <div className="coach-turn"><div className="coach-avatar">AI</div><div className="coach-bubble">Good question. You are asking about the boundary of understanding, not judging the answer. Return to the peer's governance conditions and uncertainty before responding.</div></div>
          ) : null}

          <div className="row">
            <button className="btn secondary" onClick={() => setQuizVisible(true)} type="button"><Sparkles size={16} /><span>Start Understanding Mini Check</span></button>
          </div>

          {quizVisible ? (
            <div className="generated-card">
              <div className="generated-card-header">
                <div><div className="eyebrow">Mini Check</div><h2>Do I Really Understand This Peer?</h2></div>
                <span className={`badge ${correctCount === quizQuestions.length ? "green" : "gold"}`}>{correctCount}/{quizQuestions.length}</span>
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
                          <button className={`btn ${selectedOption ? "" : "secondary"}`} key={option} onClick={() => chooseAnswer(item.id, option)} type="button">
                            {isCorrect ? <CheckCircle2 size={16} /> : null}
                            <span>{option}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
                <div className="spotlight-card">
                  <strong>{correctCount === quizQuestions.length ? "Ready for Feedback" : "Read One More Time"}</strong>
                  <p>{correctCount === quizQuestions.length ? "You can restate the peer's view and identify their uncertainty." : "Restate the peer's core view, then try the check again."}</p>
                </div>
              </div>
              <div className="generated-actions">
                <button className="btn secondary" onClick={() => setQuizVisible(false)} type="button">Read Again</button>
                <Link className="btn" href={`/student/tasks/${taskId}/feedback`}><span>Move to Peer Feedback</span><ArrowRight size={17} /></Link>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <div className="conversation-composer">
        <div className="conversation-composer-inner micro-input">
          <input className="input" onChange={(event) => setQuestion(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") askQuestion(); }} placeholder="Ask AI what a sentence means or where the core viewpoint is..." value={question} />
          <button className="btn" onClick={askQuestion} type="button"><Send size={16} /><span>Ask</span></button>
        </div>
      </div>
    </section>
  );
}
