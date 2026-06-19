"use client";

import Link from "next/link";
import { ArrowRight, Columns3, FileText, GitBranch, Map, Presentation, Send } from "lucide-react";
import { useMemo, useState } from "react";

const formats = {
  flow: {
    label: "Flowchart",
    icon: GitBranch,
    desc: "Express conditions, steps, and governance boundaries.",
    nodes: [
      "Is this a high-risk safety scenario?",
      "Have students and parents received transparent notice?",
      "Is only necessary data collected?",
      "Has the model judgment been reviewed by a human?",
      "Are retention limits, deletion rules, and appeal channels defined?",
      "Prohibited: everyday behavior scoring or long-term tracking without notice"
    ]
  },
  slides: {
    label: "Slides",
    icon: Presentation,
    desc: "Useful for classroom presentation and group reporting.",
    nodes: ["Problem Background", "My Position", "Key Evidence", "Risk Limits", "Governance Recommendation", "Questions I Still Have"]
  },
  map: {
    label: "Concept Map",
    icon: Map,
    desc: "Show viewpoints, evidence, and relationships.",
    nodes: ["Safety Benefits", "Privacy Risks", "Technical Accuracy", "Data Governance", "Student Rights", "Trust Relationship"]
  },
  compare: {
    label: "Comparison Table",
    icon: Columns3,
    desc: "Compare different policy options.",
    nodes: ["Full Deployment", "Complete Ban", "Limited Scenario Use", "Advantages", "Risks", "Governance Conditions"]
  },
  essay: {
    label: "Short Report",
    icon: FileText,
    desc: "Develop reasoning and limitations.",
    nodes: ["Central Claim", "Reason One", "Reason Two", "Counterposition", "My Revision", "Conclusion"]
  }
} as const;

type Format = keyof typeof formats;

interface ArtifactStudioClientProps {
  taskId: string;
  initialContent: string;
}

export function ArtifactStudioClient({ taskId, initialContent }: ArtifactStudioClientProps) {
  const [format, setFormat] = useState<Format>("flow");
  const [description, setDescription] = useState("I want to avoid peers thinking I support broad surveillance.");
  const [generatedFrom, setGeneratedFrom] = useState("");
  const [revision, setRevision] = useState(0);

  const active = formats[format];
  const nodes = useMemo(() => {
    if (!generatedFrom) return [];
    if (revision % 2 === 0) return active.nodes;
    return [...active.nodes.slice(0, -1), "Add: who has permission to access the data?", active.nodes.at(-1) ?? ""].filter(Boolean);
  }, [active.nodes, generatedFrom, revision]);

  function generate() {
    setGeneratedFrom(description.trim() || "Generated from current pre-inquiry content.");
    setRevision((current) => current + 1);
  }

  return (
    <section className="studio-center-card conversation-stage">
      <div className="conversation-main">
        <div className="conversation-inner">
          <div className="coach-turn">
            <div className="coach-avatar">AI</div>
            <div className="coach-bubble">
              Now turn your thinking into a shareable artifact. Choose a format, then tell me what you want to emphasize. A draft will appear here for you to confirm before moving on.
            </div>
          </div>

          <div className="artifact-format-grid">
            {(Object.keys(formats) as Format[]).map((item) => {
              const Icon = formats[item].icon;
              return (
                <button
                  className={`studio-choice ${item === format ? "selected" : ""}`}
                  key={item}
                  onClick={() => setFormat(item)}
                  type="button"
                >
                  <span className="studio-choice-title">
                    <Icon size={17} />
                    {formats[item].label}
                  </span>
                  <p>{formats[item].desc}</p>
                </button>
              );
            })}
          </div>

          <div className="coach-turn student">
            <div className="coach-bubble">{description}</div>
            <div className="coach-avatar">You</div>
          </div>

          <div className="coach-turn">
            <div className="coach-avatar">AI</div>
            <div className="coach-bubble">
              Current draft type: <strong>{active.label}</strong>. Edit the request below, then generate a draft.
            </div>
          </div>

          <div className="row">
            <button className="btn secondary" onClick={generate} type="button">Generate Draft</button>
          </div>

          {generatedFrom ? (
            <div className="generated-card">
              <div className="generated-card-header">
                <div>
                  <div className="eyebrow">Generated</div>
                  <h2>{active.label} Draft</h2>
                </div>
                <span className="badge gold">Needs Confirmation</span>
              </div>
              <div className="generated-card-body">
                <div className="spotlight-card">
                  <strong>Generated From</strong>
                  <p>{generatedFrom}</p>
                </div>
                <div className="artifact-preview">
                  {nodes.map((node, index) => (
                    <div className="flow-node" key={`${index}-${node}`}>
                      <strong>{index + 1}. {node}</strong>
                      <span className={`badge ${node.includes("Prohibited") ? "red" : "green"}`}>
                        {node.includes("Prohibited") ? "Boundary" : active.label}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="thinking-card">
                  <strong>Artifact Note</strong>
                  <p>{initialContent}</p>
                </div>
              </div>
              <div className="generated-actions">
                <button className="btn secondary" onClick={generate} type="button">Regenerate</button>
                <Link className="btn" href={`/student/tasks/${taskId}/comprehensibility`}>
                  <span>Confirm and Check</span>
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
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Describe what to generate, emphasize, or avoid..."
            value={description}
          />
          <button className="btn" onClick={generate} type="button">
            <Send size={16} />
            <span>Generate</span>
          </button>
        </div>
      </div>
    </section>
  );
}
