"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, Send } from "lucide-react";
import { useMemo, useState } from "react";
import { TaskMaterial } from "@/types/domain";

interface MaterialsStudioClientProps {
  taskId: string;
  materials: TaskMaterial[];
}

export function MaterialsStudioClient({ taskId, materials }: MaterialsStudioClientProps) {
  const [selectedId, setSelectedId] = useState(materials[0]?.id ?? "");
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [summaryVisible, setSummaryVisible] = useState(false);

  const selected = materials.find((material) => material.id === selectedId) ?? materials[0];
  const selectedNote = selected ? notes[selected.id] ?? "" : "";

  const readingSummary = useMemo(() => {
    const used = Object.entries(notes).filter(([, value]) => value.trim());
    return used.map(([id, value]) => {
      const material = materials.find((item) => item.id === id);
      return {
        title: material?.title ?? "材料",
        note: value
      };
    });
  }, [materials, notes]);

  function saveNote() {
    if (!selected || !note.trim()) return;
    setNotes((current) => ({ ...current, [selected.id]: note.trim() }));
    setNote("");
  }

  return (
    <section className="studio-center-card conversation-stage">
      <div className="conversation-main">
        <div className="conversation-inner">
          <div className="coach-turn">
            <div className="coach-avatar">AI</div>
            <div className="coach-bubble">
              这一阶段先读材料，不急着给结论。你每读一份材料，只需要记录：它支持什么、挑战什么、让你产生什么问题。
            </div>
          </div>

          <div className="studio-choice-row">
            {materials.map((material) => (
              <button
                className={`studio-choice ${material.id === selectedId ? "selected" : ""}`}
                key={material.id}
                onClick={() => setSelectedId(material.id)}
                type="button"
              >
                <span className="studio-choice-title">
                  <BookOpen size={17} />
                  {material.title}
                </span>
                <p>{material.description}</p>
              </button>
            ))}
          </div>

          {selected ? (
            <div className="generated-card">
              <div className="generated-card-header">
                <div>
                  <div className="eyebrow">当前阅读</div>
                  <h2>{selected.title}</h2>
                </div>
                <span className="badge">{selected.type}</span>
              </div>
              <div className="generated-card-body">
                <div className="spotlight-card">
                  <strong>AI 阅读引导</strong>
                  <p>
                    阅读这份材料时，优先找出它和“安全收益、隐私治理、学生权利”之间的关系。不要只摘结论，记录它如何影响你的判断。
                  </p>
                </div>
                <p>{selected.description}</p>
                {selectedNote ? (
                  <div className="thinking-card">
                    <strong>我的阅读笔记</strong>
                    <p>{selectedNote}</p>
                  </div>
                ) : null}
              </div>
            </div>
          ) : null}

          {readingSummary.length ? (
            <div className="coach-turn">
              <div className="coach-avatar">AI</div>
              <div className="coach-bubble">
                已记录 {readingSummary.length} 条阅读笔记。你可以继续读材料，或生成阅读摘要进入个人预探究。
              </div>
            </div>
          ) : null}

          <div className="row">
            <button className="btn secondary" onClick={() => setSummaryVisible(true)} type="button">
              <CheckCircle2 size={16} />
              <span>生成阅读摘要</span>
            </button>
          </div>

          {summaryVisible ? (
            <div className="generated-card">
              <div className="generated-card-header">
                <div>
                  <div className="eyebrow">AI 生成</div>
                  <h2>阅读摘要</h2>
                </div>
                <span className="badge green">可带入预探究</span>
              </div>
              <div className="generated-card-body">
                {readingSummary.length ? (
                  readingSummary.map((item) => (
                    <div className="thinking-card" key={item.title}>
                      <strong>{item.title}</strong>
                      <p>{item.note}</p>
                    </div>
                  ))
                ) : (
                  <div className="thinking-card">
                    <strong>还没有笔记</strong>
                    <p>先选择一份材料并写下你的理解，再生成摘要会更有意义。</p>
                  </div>
                )}
              </div>
              <div className="generated-actions">
                <Link className="btn" href={`/student/tasks/${taskId}/inquiry`}>
                  <span>进入个人预探究</span>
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
            onChange={(event) => setNote(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") saveNote();
            }}
            placeholder="写一句阅读笔记：这份材料支持/挑战了什么？"
            value={note}
          />
          <button className="btn" onClick={saveNote} type="button">
            <Send size={16} />
            <span>记录</span>
          </button>
        </div>
      </div>
    </section>
  );
}
