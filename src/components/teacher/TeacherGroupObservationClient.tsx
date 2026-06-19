"use client";

import Link from "next/link";
import { type ReactNode, useEffect, useMemo, useState } from "react";
import {
  Activity,
  AlertTriangle,
  Archive,
  ArrowLeft,
  BookOpen,
  BookOpenCheck,
  CheckCircle2,
  Eye,
  GraduationCap,
  Grid2X2,
  Home,
  LayoutDashboard,
  Maximize2,
  MessageSquare,
  Minimize2,
  Network,
  Pause,
  Play,
  ShieldCheck,
  School,
  UsersRound,
  Volume2,
  VolumeX
} from "lucide-react";
import { BrevityMark } from "@/components/brand/BrevityMark";

type ObservationTool = "live" | "signals" | "chat" | "map" | "safety";

interface TeacherGroupObservationClientProps {
  task: { id: string; title: string };
  group: { id: string; name: string };
  workspace: { sharedQuestion: string; status: string };
  sharedArtifact: { title: string; content: string };
  members: Array<{ id: string; name: string; avatarColor: string; position: string }>;
  messages: Array<{ id: string; authorName: string; content: string; moveType: string }>;
  evidence: Array<{ id: string; title: string; verificationStatus: string }>;
  decisions: Array<{ id: string; title: string; rationale: string }>;
  disagreements: Array<{ id: string; status: string; title: string }>;
  counts: { messages: number; evidence: number; links: number };
}

const toolCopy: Record<ObservationTool, { title: string; body: string; label: string }> = {
  live: {
    label: "Live",
    title: "Ask for concrete governance rules.",
    body: "The group has a strong position, but access permissions and appeal mechanisms are still abstract."
  },
  signals: {
    label: "Signals",
    title: "Evidence grounding is behind the discussion pace.",
    body: "The group is moving quickly toward consensus. Pause them long enough to attach one policy source to each rule."
  },
  chat: {
    label: "Chat",
    title: "Blair's retention concern needs a response.",
    body: "The latest discussion move raises a concrete transparency gap. Ask the group to turn it into a decision criterion."
  },
  map: {
    label: "Map",
    title: "Contribution links are uneven.",
    body: "Alex and Blair are anchoring the position. Casey and Drew need a clearer path into the shared recommendation."
  },
  safety: {
    label: "Safety",
    title: "Human review should be made explicit.",
    body: "The recommendation mentions limits, but the teacher intervention should push for accountability and appeal steps."
  }
};

const formatTime = (seconds: number) => {
  const minutes = Math.floor(seconds / 60).toString().padStart(2, "0");
  const rest = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${rest}`;
};

export function TeacherGroupObservationClient({
  task,
  group,
  workspace,
  sharedArtifact,
  members,
  messages,
  evidence,
  decisions,
  disagreements,
  counts
}: TeacherGroupObservationClientProps) {
  const [activeTool, setActiveTool] = useState<ObservationTool>("live");
  const [selectedMemberId, setSelectedMemberId] = useState(members[1]?.id ?? members[0]?.id ?? "");
  const [watchedIds, setWatchedIds] = useState<string[]>(members.slice(0, 3).map((member) => member.id));
  const [selectedMessageId, setSelectedMessageId] = useState(messages.at(-1)?.id ?? "");
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [elapsed, setElapsed] = useState(1452);

  const selectedMember = members.find((member) => member.id === selectedMemberId) ?? members[0];
  const watchedMembers = members.filter((member) => watchedIds.includes(member.id));
  const selectedMessage = messages.find((message) => message.id === selectedMessageId) ?? messages.at(-1);
  const docLines = useMemo(
    () => sharedArtifact.content.split("\n").filter(Boolean).slice(0, 5).map((line) => line.replaceAll("#", "").trim()),
    [sharedArtifact.content]
  );
  const progress = Math.min(100, (elapsed / 2400) * 100);
  const alert = toolCopy[activeTool];

  useEffect(() => {
    if (!isPlaying) {
      return;
    }

    const timer = window.setInterval(() => {
      setElapsed((current) => Math.min(current + 1, 2400));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const toggleWatched = (memberId: string) => {
    setSelectedMemberId(memberId);
    setWatchedIds((current) =>
      current.includes(memberId) ? current.filter((id) => id !== memberId) : [...current, memberId]
    );
  };
  const observationTools: Array<{ id: ObservationTool; label: string; icon: ReactNode; href: string }> = [
    { id: "live", label: "Live", icon: <Eye size={17} />, href: "#live-preview" },
    { id: "signals", label: "Signals", icon: <Activity size={17} />, href: "#process-signals" },
    { id: "chat", label: "Chat", icon: <MessageSquare size={17} />, href: "#quick-chat" },
    { id: "map", label: "Evidence", icon: <Network size={17} />, href: "#evidence-layer" },
    { id: "safety", label: "Alert", icon: <ShieldCheck size={17} />, href: "#teacher-alert" }
  ];

  return (
    <main className="teacher-observation-page">
      <div className={`teacher-observation-room ${isExpanded ? "focus-mode" : ""}`}>
        <aside className="teacher-light-rail teacher-observe-unified-rail" aria-label="Teacher navigation">
          <Link className="teacher-light-brand" href="/" aria-label="brevity">
            <BrevityMark className="brand-mark-rail" />
          </Link>
          <nav aria-label="Teacher pages">
            <Link className="teacher-light-link" href="/" title="Home" aria-label="Home">
              <Home size={19} />
              <span>Home</span>
            </Link>
            <Link className="teacher-light-link" href="/teacher/tasks" title="Task Management" aria-label="Task Management">
              <BookOpen size={19} />
              <span>Task Management</span>
            </Link>
            <Link className="teacher-light-link" href={`/teacher/tasks/${task.id}/dashboard`} title="Teacher Dashboard" aria-label="Teacher Dashboard">
              <LayoutDashboard size={19} />
              <span>Teacher Dashboard</span>
            </Link>
            <Link className="teacher-light-link active" href={`/teacher/tasks/${task.id}/groups/${group.id}`} title="Group Process" aria-label="Group Process">
              <UsersRound size={19} />
              <span>Group Process</span>
            </Link>
            <Link className="teacher-light-link" href="/teacher/classes" title="Whole Class" aria-label="Whole Class">
              <School size={19} />
              <span>Whole Class</span>
            </Link>
            <Link className="teacher-light-link" href="/teacher/resources" title="Resources" aria-label="Resources">
              <Archive size={19} />
              <span>Resources</span>
            </Link>
          </nav>
          <div className="teacher-light-spacer" />
          <nav aria-label="Perspective">
            <Link className="teacher-light-link" href={`/student/tasks/${task.id}/group`} title="Student View" aria-label="Student View">
              <GraduationCap size={19} />
              <span>Student View</span>
            </Link>
            <Link className="teacher-light-link active-soft" href={`/teacher/tasks/${task.id}/dashboard`} title="Teacher View" aria-label="Teacher View">
              <Grid2X2 size={19} />
              <span>Teacher View</span>
            </Link>
          </nav>
        </aside>

        <aside className="teacher-observe-left" id="process-signals">
          <section className="teacher-observe-card tutor">
            <div className="teacher-observe-person">
              <span>{members[0]?.name[0]}</span>
              <div>
                <strong>{group.name}</strong>
                <small>Live group observation</small>
              </div>
            </div>
            <h1>{task.title}</h1>
            <p>{workspace.sharedQuestion}</p>
          </section>

          <section className="teacher-observe-card">
            <div className="teacher-observe-card-head">
              <h2>Process Milestones</h2>
              <span>{workspace.status}</span>
            </div>
            {[
              ["Viewpoint alignment", 86],
              ["Evidence grounding", 72],
              ["Disagreement integration", 68],
              ["Shared writing", 54]
            ].map(([label, value], index) => (
              <button
                className="teacher-observe-step"
                key={label}
                type="button"
                onClick={() => setActiveTool(index === 1 ? "signals" : "live")}
              >
                <span>{index + 1}</span>
                <div>
                  <strong>{label}</strong>
                  <i><b style={{ width: `${value}%` }} /></i>
                </div>
                <em>{value}%</em>
              </button>
            ))}
          </section>

          <section className="teacher-observe-card compact">
            <button type="button" onClick={() => setActiveTool("chat")}><strong>{counts.messages}</strong><span>Discussion moves</span></button>
            <button type="button" onClick={() => setActiveTool("map")}><strong>{counts.evidence}</strong><span>Evidence cards</span></button>
            <button type="button" onClick={() => setActiveTool("signals")}><strong>{counts.links}</strong><span>Contribution links</span></button>
          </section>
        </aside>

        <main className="teacher-observe-main">
          <section className="teacher-live-preview" id="live-preview">
            <div className="teacher-preview-top">
              <Link className="teacher-preview-back" href={`/teacher/tasks/${task.id}/dashboard`}>
                <ArrowLeft size={17} /> Back
              </Link>
              <div className="teacher-preview-live"><span /> Student group workspace</div>
              <button className="teacher-mini-camera" type="button" onClick={() => setSelectedMemberId(selectedMember.id)}>
                <div style={{ background: selectedMember?.avatarColor }}>{selectedMember?.name[0]}</div>
                <small>{selectedMember?.name}</small>
              </button>
            </div>

            <div className="teacher-observe-tool-strip" aria-label="Observation focus tools">
              {observationTools.map((tool) => (
                <a
                  className={activeTool === tool.id ? "active" : ""}
                  href={tool.href}
                  key={tool.id}
                  onClick={() => setActiveTool(tool.id)}
                >
                  {tool.icon}
                  <span>{tool.label}</span>
                </a>
              ))}
            </div>

            <div className="teacher-student-workspace-preview">
              <div className="teacher-preview-panel members">
                <h3>Member Positions</h3>
                {members.map((member) => (
                  <button
                    className={`teacher-preview-member ${selectedMemberId === member.id ? "active" : ""}`}
                    key={member.id}
                    type="button"
                    onClick={() => setSelectedMemberId(member.id)}
                  >
                    <span style={{ background: member.avatarColor }}>{member.name[0]}</span>
                    <div>
                      <strong>{member.name}</strong>
                      <small>{member.position}</small>
                    </div>
                  </button>
                ))}
              </div>

              <div className="teacher-preview-panel document">
                <div className="teacher-doc-header">
                  <BookOpenCheck size={18} />
                  <strong>{sharedArtifact.title}</strong>
                </div>
                <div className="teacher-doc-lines">
                  {docLines.map((line) => <p key={line}>{line}</p>)}
                </div>
                <button className="teacher-doc-highlight" type="button" onClick={() => setActiveTool("safety")}>
                  <CheckCircle2 size={16} />
                  Needs explicit access, retention, and appeal rules before submission.
                </button>
              </div>

              <div className="teacher-preview-panel evidence" id="evidence-layer">
                <h3>Evidence Layer</h3>
                {evidence.map((item) => (
                  <button className="teacher-preview-evidence" key={item.id} type="button" onClick={() => setActiveTool("map")}>
                    <span>{item.verificationStatus}</span>
                    <strong>{item.title}</strong>
                  </button>
                ))}
              </div>
            </div>

            <div className="teacher-preview-controls">
              <button type="button" onClick={() => setIsPlaying((current) => !current)} aria-label={isPlaying ? "Pause observation" : "Play observation"}>
                {isPlaying ? <Pause size={18} /> : <Play size={18} />}
              </button>
              <span>{formatTime(elapsed)} / 40:00</span>
              <i><b style={{ width: `${progress}%` }} /></i>
              <button className="teacher-preview-icon-button" type="button" onClick={() => setIsMuted((current) => !current)} aria-label={isMuted ? "Unmute" : "Mute"}>
                {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
              </button>
              <button className="teacher-preview-icon-button" type="button" onClick={() => setIsExpanded((current) => !current)} aria-label={isExpanded ? "Exit focus mode" : "Focus mode"}>
                {isExpanded ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
              </button>
            </div>
          </section>

          <section className="teacher-observe-bottom">
            <article className="teacher-observe-chat" id="quick-chat">
              <div className="teacher-observe-section-title">Quick Chat</div>
              {messages.slice(-3).map((message) => (
                <button
                  className={`teacher-observe-bubble ${message.moveType.toLowerCase()} ${selectedMessageId === message.id ? "active" : ""}`}
                  key={message.id}
                  type="button"
                  onClick={() => {
                    setSelectedMessageId(message.id);
                    setActiveTool("chat");
                  }}
                >
                  <strong>{message.authorName}</strong>
                  <p>{message.content}</p>
                </button>
              ))}
            </article>

            <article className="teacher-now-watching">
              <div className="teacher-observe-section-title">Now Watching</div>
              {members.map((member) => {
                const isWatched = watchedIds.includes(member.id);

                return (
                  <div className={`teacher-watch-row ${selectedMemberId === member.id ? "active" : ""}`} key={member.id}>
                    <button type="button" style={{ background: member.avatarColor }} onClick={() => setSelectedMemberId(member.id)}>
                      {member.name[0]}
                    </button>
                    <div>
                      <strong>{member.name}</strong>
                      <small>{isWatched ? "Watching live" : "Not pinned"}</small>
                    </div>
                    <button type="button" onClick={() => toggleWatched(member.id)}>{isWatched ? "-" : "+"}</button>
                  </div>
                );
              })}
            </article>
          </section>
        </main>

        <aside className="teacher-observe-right">
          <section className="teacher-observe-alert" id="teacher-alert">
            <AlertTriangle size={19} />
            <div>
              <span>Teacher Alert - {alert.label}</span>
              <strong>{alert.title}</strong>
              <p>{alert.body}</p>
              {selectedMessage ? <small>Selected move: {selectedMessage.authorName} - {selectedMessage.moveType}</small> : null}
            </div>
          </section>

          <section className="teacher-observe-card">
            <div className="teacher-observe-card-head">
              <h2>Decision Trace</h2>
              <span>{decisions.length}</span>
            </div>
            {decisions.map((decision) => (
              <button className="teacher-decision-mini" key={decision.id} type="button" onClick={() => setActiveTool("safety")}>
                <strong>{decision.title}</strong>
                <p>{decision.rationale}</p>
              </button>
            ))}
            {disagreements.map((item) => (
              <button className="teacher-decision-mini warning" key={item.id} type="button" onClick={() => setActiveTool("chat")}>
                <strong>{item.status}</strong>
                <p>{item.title}</p>
              </button>
            ))}
          </section>

          <section className="teacher-observe-card teacher-pinned-watch">
            <div className="teacher-observe-card-head">
              <h2>Pinned Live Feeds</h2>
              <span>{watchedMembers.length}</span>
            </div>
            {watchedMembers.map((member) => (
              <button className="teacher-watch-chip" key={member.id} type="button" onClick={() => setSelectedMemberId(member.id)}>
                <span style={{ background: member.avatarColor }}>{member.name[0]}</span>
                <strong>{member.name}</strong>
              </button>
            ))}
          </section>
        </aside>
      </div>
    </main>
  );
}
