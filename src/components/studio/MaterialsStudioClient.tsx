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
        title: material?.title ?? "Material",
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
              Start by reading the materials before rushing to a conclusion. For each source, record what it supports, what it challenges, and what question it raises for you.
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
                  <div className="eyebrow">Current Reading</div>
                  <h2>{selected.title}</h2>
                </div>
                <span className="badge">{selected.type}</span>
              </div>
              <div className="generated-card-body">
                <div className="spotlight-card">
                  <strong>AI Reading Guide</strong>
                  <p>
                    As you read, look for how this source connects to safety benefits, privacy governance, and student rights. Do not only summarize the conclusion; record how it changes your judgment.
                  </p>
                </div>
                <p>{selected.description}</p>
                {selectedNote ? (
                  <div className="thinking-card">
                    <strong>My Reading Note</strong>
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
                You have saved {readingSummary.length} reading note(s). You can keep reading or generate a reading summary for personal pre-inquiry.
              </div>
            </div>
          ) : null}

          <div className="row">
            <button className="btn secondary" onClick={() => setSummaryVisible(true)} type="button">
              <CheckCircle2 size={16} />
              <span>Generate Reading Summary</span>
            </button>
          </div>

          {summaryVisible ? (
            <div className="generated-card">
              <div className="generated-card-header">
                <div>
                  <div className="eyebrow">AI Generated</div>
                  <h2>Reading Summary</h2>
                </div>
                <span className="badge green">Ready for Pre-Inquiry</span>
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
                    <strong>No Notes Yet</strong>
                    <p>Select a material and write your understanding first. The summary will be more useful after you add notes.</p>
                  </div>
                )}
              </div>
              <div className="generated-actions">
                <Link className="btn" href={`/student/tasks/${taskId}/inquiry`}>
                  <span>Go to Personal Pre-Inquiry</span>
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
            placeholder="Write a reading note: what does this source support or challenge?"
            value={note}
          />
          <button className="btn" onClick={saveNote} type="button">
            <Send size={16} />
            <span>Save</span>
          </button>
        </div>
      </div>
    </section>
  );
}
