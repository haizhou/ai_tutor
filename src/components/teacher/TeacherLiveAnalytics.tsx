"use client";

import { BookOpenCheck, CheckCircle2, CircleAlert, MessageSquare, Sparkles, Target, UsersRound, Zap } from "lucide-react";
import { useMemo, useState } from "react";

export interface TeacherStudentInsight {
  id: string;
  name: string;
  color: string;
  position: string;
  artifactTitle: string;
  metrics: {
    inquiry: number;
    expression: number;
    understanding: number;
    feedback: number;
    revision: number;
    contribution: number;
  };
}

export interface TeacherEventInsight {
  id: string;
  type: string;
  title: string;
  detail: string;
  actor: string;
  time: string;
}

export interface TeacherEvidenceInsight {
  id: string;
  title: string;
  status: string;
  claim: string;
  owner: string;
}

export interface TeacherMoveInsight {
  label: string;
  count: number;
}

interface TeacherLiveAnalyticsProps {
  contributionLinks: number;
  events: TeacherEventInsight[];
  evidence: TeacherEvidenceInsight[];
  moves: TeacherMoveInsight[];
  students: TeacherStudentInsight[];
  taskId: string;
}

const dimensions = [
  { id: "contribution", label: "Overall Contribution" },
  { id: "feedback", label: "Feedback Interaction" },
  { id: "revision", label: "Revision Uptake" },
  { id: "understanding", label: "Peer Understanding" }
] as const;

const interventions = {
  prompt: { label: "Prompt", title: "Generate Follow-Up", icon: <MessageSquare size={16} />, action: "Ask students to clarify the conditions behind their viewpoint and cite one supporting source." },
  regroup: { label: "Regroup", title: "Adjust Discussion Structure", icon: <UsersRound size={16} />, action: "Pair a high-evidence contributor with a low-feedback student. Ask them to restate first, then challenge." },
  material: { label: "Material", title: "Add Material", icon: <BookOpenCheck size={16} />, action: "Share a policy source about retention limits and appeal mechanisms." },
  celebrate: { label: "Highlight", title: "Mark High-Value Event", icon: <Sparkles size={16} />, action: "Mark this revision as high-value learning evidence for class debrief." },
  alert: { label: "Alert", title: "Send Gentle Reminder", icon: <CircleAlert size={16} />, action: "Remind students to add peer-understanding records before evaluation." }
} as const;

type DimensionId = (typeof dimensions)[number]["id"];
type InterventionId = keyof typeof interventions;

const metricAxes = [
  ["inquiry", "Inquiry"],
  ["expression", "Expression"],
  ["understanding", "Understanding"],
  ["feedback", "Feedback"],
  ["revision", "Revision"],
  ["contribution", "Contribution"]
] as const;

function radarPolygon(metrics: TeacherStudentInsight["metrics"]) {
  const center = 50;
  const radius = 40;

  return metricAxes
    .map(([key], index) => {
      const angle = (Math.PI * 2 * index) / metricAxes.length - Math.PI / 2;
      const value = metrics[key] / 100;
      const x = center + Math.cos(angle) * radius * value;
      const y = center + Math.sin(angle) * radius * value;
      return `${x.toFixed(1)}% ${y.toFixed(1)}%`;
    })
    .join(", ");
}

export function TeacherLiveAnalytics({ contributionLinks, events, evidence, moves, students, taskId }: TeacherLiveAnalyticsProps) {
  const [dimension, setDimension] = useState<DimensionId>("contribution");
  const [selectedStudentId, setSelectedStudentId] = useState(students[0]?.id ?? "");
  const [intervention, setIntervention] = useState<InterventionId>("prompt");

  const selectedStudent = students.find((student) => student.id === selectedStudentId) ?? students[0];
  const selectedIntervention = interventions[intervention];

  const rankedStudents = useMemo(() => [...students].sort((a, b) => b.metrics[dimension] - a.metrics[dimension]), [dimension, students]);
  const classPulse = Math.round(students.reduce((total, student) => total + student.metrics.contribution, 0) / Math.max(1, students.length));
  const totalMoves = moves.reduce((sum, item) => sum + item.count, 0);

  return (
    <section className="teacher-live-lab">
      <div className="teacher-section-heading">
        <div>
          <div className="teacher-eyebrow">Primary Diagnostic</div>
          <h2>Start with the learner profile, then drill into process evidence.</h2>
        </div>
        <div className="teacher-segmented-control" aria-label="Student ranking dimension">
          {dimensions.map((item) => (
            <button className={dimension === item.id ? "active" : ""} key={item.id} onClick={() => setDimension(item.id)} type="button">{item.label}</button>
          ))}
        </div>
      </div>

      <div className="teacher-primary-diagnostic">
        <article className="teacher-panel teacher-radar-panel teacher-main-radar">
          <div className="teacher-live-card-header">
            <div>
              <span>Student Radar</span>
              <strong>{selectedStudent?.name ?? "Class"}</strong>
            </div>
            <span className="teacher-status-pill">Live profile</span>
          </div>
          <div className="teacher-radar-layout">
              <div className="teacher-radar-chart" aria-label="Student process radar chart">
                <div className="teacher-radar-ring ring-one" />
                <div className="teacher-radar-ring ring-two" />
              {selectedStudent ? (
                <div
                  className="teacher-radar-shape"
                  style={{
                    clipPath: `polygon(${radarPolygon(selectedStudent.metrics)})`
                  }}
                />
              ) : null}
              <span className="label top">Inquiry</span>
              <span className="label right-top">Expression</span>
              <span className="label right-bottom">Understanding</span>
              <span className="label bottom">Feedback</span>
              <span className="label left-bottom">Revision</span>
              <span className="label left-top">Contribution</span>
            </div>
            <div className="teacher-radar-profile">
              {selectedStudent ? (
                <>
                  <p>{selectedStudent.position}</p>
                  <div className="teacher-profile-stat-grid">
                    <span><strong>{selectedStudent.metrics.inquiry}</strong>Inquiry</span>
                    <span><strong>{selectedStudent.metrics.feedback}</strong>Feedback</span>
                    <span><strong>{selectedStudent.metrics.revision}</strong>Revision</span>
                  </div>
                  <div className="teacher-artifact-mini">
                    <Target size={16} />
                    {selectedStudent.artifactTitle}
                  </div>
                </>
              ) : null}
            </div>
          </div>

          <div className="teacher-student-selector">
            {students.map((student) => (
              <button
                className={student.id === selectedStudentId ? "active" : ""}
                key={student.id}
                onClick={() => setSelectedStudentId(student.id)}
                type="button"
              >
                <span style={{ background: student.color }}>{student.name[0]}</span>
                <strong>{student.name}</strong>
                <em>{student.metrics.contribution}</em>
                <i style={{ width: `${student.metrics.contribution}%` }} />
              </button>
            ))}
          </div>
          <div className="teacher-focus-checks">
            {[
              ["Access rule", "Who can inspect records?"],
              ["Evidence link", "One source per claim"],
              ["Open question", "What remains unresolved?"]
            ].map(([title, detail]) => (
              <div className="teacher-focus-check" key={title}>
                <CheckCircle2 size={16} />
                <strong>{title}</strong>
                <span>{detail}</span>
              </div>
            ))}
          </div>
        </article>

        <aside className="teacher-priority-stack">
          <article className="teacher-panel teacher-intervention-studio compact">
            <div className="teacher-live-card-header">
              <div>
                <span>Recommended Intervention</span>
                <strong>{contributionLinks} linked contributions</strong>
              </div>
              <CircleAlert size={20} color="#efad44" />
            </div>
            <div className="teacher-intervention-output priority">
              {selectedIntervention.icon}
              <div>
                <strong>{selectedIntervention.title}</strong>
                <p>{selectedIntervention.action}</p>
                <small>Task: {taskId}</small>
              </div>
            </div>
            <div className="teacher-intervention-tabs compact" aria-label="Intervention choices">
              {(Object.keys(interventions) as InterventionId[]).map((item) => (
                <button className={intervention === item ? "active" : ""} key={item} onClick={() => setIntervention(item)} type="button">
                  {interventions[item].icon}
                  {interventions[item].label}
                </button>
              ))}
            </div>
          </article>

          <article className="teacher-panel">
            <div className="teacher-live-card-header">
              <div>
                <span>Class Pulse</span>
                <strong>{classPulse}%</strong>
              </div>
              <Sparkles size={20} color="#2f6fed" />
            </div>
            <p>Average contribution across inquiry, expression, understanding, feedback, revision, and group contribution.</p>
            <div className="teacher-class-pulse">
              <span>Learning momentum</span>
              <strong>{classPulse}%</strong>
              <i style={{ width: `${classPulse}%` }} />
            </div>
            <div className="teacher-evidence-bars compact">
              {rankedStudents.slice(0, 3).map((student) => (
                <div key={student.id}>
                  <span>{student.name}</span>
                  <strong>{student.metrics[dimension]}</strong>
                  <i style={{ width: `${student.metrics[dimension]}%` }} />
                </div>
              ))}
            </div>
          </article>
        </aside>
      </div>

      <div className="teacher-signal-summary" aria-label="Supporting signal summary">
        <div>
          <Zap size={16} />
          <strong>{totalMoves}</strong>
          <span>discussion moves</span>
        </div>
        <div>
          <Sparkles size={16} />
          <strong>{evidence.length}</strong>
          <span>evidence cards</span>
        </div>
        <div>
          <Target size={16} />
          <strong>{events.length}</strong>
          <span>learning episodes</span>
        </div>
      </div>
    </section>
  );
}
