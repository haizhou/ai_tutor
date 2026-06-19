"use client";

import Link from "next/link";
import { Bell, CheckCircle2, FileText, Mail, MessageSquare, Plus, Search, UsersRound } from "lucide-react";
import { useMemo, useState } from "react";

export interface ClassroomMember {
  id: string;
  name: string;
  role: string;
  status: string;
  accent: string;
}

interface ClassroomClientProps {
  currentStudentId: string;
  members: ClassroomMember[];
  taskId: string;
}

const classGroups = [
  { id: "alpha", name: "Alpha Group", topic: "Governance boundaries and appeals", tag: "In Progress", count: 4, status: "2 open topics", type: "mine" },
  { id: "beta", name: "Beta Group", topic: "Technical accuracy and false-alert risk", tag: "Discussing", count: 5, status: "3 items to review", type: "class" },
  { id: "gamma", name: "Gamma Group", topic: "Student privacy and data retention", tag: "Needs Feedback", count: 4, status: "1 reply pending", type: "class" },
  { id: "delta", name: "Delta Group", topic: "Campus safety benefit evaluation", tag: "Drafting", count: 6, status: "4 items to review", type: "class" },
  { id: "echo", name: "Echo Group", topic: "Parent, school, and vendor responsibility", tag: "Submitted", count: 4, status: "Finished", type: "class" },
  { id: "nova", name: "Nova Group", topic: "Student stress and trust", tag: "Discussing", count: 5, status: "2 items to review", type: "class" }
];

const topicOptions = ["All", "Governance", "Technology", "Privacy", "Safety", "Wellbeing"];

export function ClassroomClient({ currentStudentId, members, taskId }: ClassroomClientProps) {
  const [view, setView] = useState<"classes" | "mine">("classes");
  const [topic, setTopic] = useState("All");
  const [query, setQuery] = useState("");
  const [activeGroupId, setActiveGroupId] = useState("alpha");
  const [rosterFilter, setRosterFilter] = useState("All");
  const [reminded, setReminded] = useState<string[]>([]);

  const activeGroup = classGroups.find((group) => group.id === activeGroupId) ?? classGroups[0];

  const filteredGroups = useMemo(() => {
    return classGroups.filter((group) => {
      const matchesView = view === "classes" || group.type === "mine";
      const matchesTopic = topic === "All" || group.topic.toLowerCase().includes(topic.toLowerCase());
      const matchesQuery = `${group.name} ${group.topic}`.toLowerCase().includes(query.toLowerCase());
      return matchesView && matchesTopic && matchesQuery;
    });
  }, [query, topic, view]);

  const filteredMembers = useMemo(() => {
    return members.filter((member) => {
      const matchesQuery = member.name.toLowerCase().includes(query.toLowerCase()) || member.status.toLowerCase().includes(query.toLowerCase());
      const matchesFilter =
        rosterFilter === "All" ||
        (rosterFilter === "Teacher" && member.role === "TEACHER") ||
        (rosterFilter === "Needs Feedback" && member.status.toLowerCase().includes("feedback")) ||
        (rosterFilter === "Incomplete" && member.status.toLowerCase().includes("incomplete"));
      return matchesQuery && matchesFilter;
    });
  }, [members, query, rosterFilter]);

  function remind(memberId: string) {
    setReminded((current) => (current.includes(memberId) ? current : [...current, memberId]));
  }

  return (
    <div className="classroom-page">
      <section className="classroom-main">
        <header className="classroom-header">
          <div><div className="eyebrow">Class Space</div><h1>Whole Class</h1></div>
          <div className="classroom-tabs" aria-label="Class view">
            <button className={view === "classes" ? "active" : ""} onClick={() => setView("classes")} type="button">All Groups</button>
            <button className={view === "mine" ? "active" : ""} onClick={() => setView("mine")} type="button">My Group</button>
          </div>
          <Link className="classroom-create" href={`/student/tasks/${taskId}/group`}><span>Enter Group Discussion</span><Plus size={17} /></Link>
        </header>

        <div className="classroom-filters">
          <label><span>Class:</span><select onChange={(event) => setView(event.target.value as "classes" | "mine")} value={view}><option value="classes">All Groups</option><option value="mine">My Group</option></select></label>
          <label><span>Topic:</span><select onChange={(event) => setTopic(event.target.value)} value={topic}>{topicOptions.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label className="classroom-search"><Search size={16} /><input onChange={(event) => setQuery(event.target.value)} placeholder="Search groups or members..." value={query} /></label>
        </div>

        <div className="class-card-grid">
          {filteredGroups.map((item, index) => (
            <button className={`class-group-card ${item.id === activeGroupId ? "active" : ""}`} key={item.id} onClick={() => setActiveGroupId(item.id)} type="button">
              <div className="class-group-top"><h2>{item.name}</h2><span>{item.tag}</span></div>
              <p>Current topic:</p>
              <strong>{item.topic}</strong>
              <div className="class-group-footer">
                <div className="avatar-stack">
                  {members.filter((member) => member.role !== "TEACHER").slice(0, 3).map((member) => <i key={member.id} style={{ background: member.accent }}>{member.name.slice(0, 1)}</i>)}
                  <em>+{item.count + index}</em>
                </div>
                <span>{item.status}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <aside className="classroom-roster">
        <div className="roster-head">
          <div><h2>6.01 Class</h2><span>AI and Society Inquiry</span></div>
          <label className="roster-filter"><span>Filter</span><select onChange={(event) => setRosterFilter(event.target.value)} value={rosterFilter}><option>All</option><option>Teacher</option><option>Needs Feedback</option><option>Incomplete</option></select></label>
        </div>

        <div className="roster-topic"><span>Current group:</span><strong>{activeGroup.name}</strong><small>{activeGroup.topic}</small></div>

        <div className="roster-list">
          {filteredMembers.map((member) => (
            <div className="roster-row" key={member.id}>
              <span className="roster-avatar" style={{ background: member.accent }}>{member.name.slice(0, 1)}</span>
              <strong>{member.id === currentStudentId ? `${member.name} (You)` : member.name}</strong>
              <small>{reminded.includes(member.id) ? "Reminder sent" : member.status}</small>
              {member.role === "TEACHER" ? (
                <a href="mailto:teacher@example.edu"><Mail size={16} />Contact</a>
              ) : member.status.toLowerCase().includes("incomplete") ? (
                <button onClick={() => remind(member.id)} type="button"><Bell size={16} />{reminded.includes(member.id) ? "Sent" : "Remind"}</button>
              ) : member.status.toLowerCase().includes("feedback") ? (
                <Link href={`/student/tasks/${taskId}/feedback`}><MessageSquare size={16} />Feedback</Link>
              ) : (
                <Link href={`/student/tasks/${taskId}/resources`}><FileText size={16} />Artifact</Link>
              )}
            </div>
          ))}
        </div>

        <div className="roster-summary">
          <span><CheckCircle2 size={16} />{members.filter((member) => member.role !== "TEACHER").length - 1} joined</span>
          <span><UsersRound size={16} />{classGroups.length} discussion groups</span>
        </div>
      </aside>
    </div>
  );
}
