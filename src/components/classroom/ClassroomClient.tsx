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
  { id: "alpha", name: "Alpha 小组", topic: "治理边界与申诉机制", tag: "进行中", count: 4, status: "2 条待讨论", type: "mine" },
  { id: "beta", name: "Beta 小组", topic: "技术准确率与误判风险", tag: "讨论中", count: 5, status: "3 条待查看", type: "class" },
  { id: "gamma", name: "Gamma 小组", topic: "学生隐私与数据保存", tag: "待反馈", count: 4, status: "1 条待回复", type: "class" },
  { id: "delta", name: "Delta 小组", topic: "校园安全收益评估", tag: "草稿中", count: 6, status: "4 条待审阅", type: "class" },
  { id: "echo", name: "Echo 小组", topic: "家长、学校与供应商责任", tag: "已提交", count: 4, status: "已就绪", type: "class" },
  { id: "nova", name: "Nova 小组", topic: "学生心理压力与信任", tag: "讨论中", count: 5, status: "2 条待查看", type: "class" }
];

const topicOptions = ["全部", "治理", "技术", "隐私", "安全", "心理"];

export function ClassroomClient({ currentStudentId, members, taskId }: ClassroomClientProps) {
  const [view, setView] = useState<"classes" | "mine">("classes");
  const [topic, setTopic] = useState("全部");
  const [query, setQuery] = useState("");
  const [activeGroupId, setActiveGroupId] = useState("alpha");
  const [rosterFilter, setRosterFilter] = useState("全部");
  const [reminded, setReminded] = useState<string[]>([]);

  const activeGroup = classGroups.find((group) => group.id === activeGroupId) ?? classGroups[0];

  const filteredGroups = useMemo(() => {
    return classGroups.filter((group) => {
      const matchesView = view === "classes" || group.type === "mine";
      const matchesTopic = topic === "全部" || group.topic.includes(topic);
      const matchesQuery = `${group.name} ${group.topic}`.toLowerCase().includes(query.toLowerCase());
      return matchesView && matchesTopic && matchesQuery;
    });
  }, [query, topic, view]);

  const filteredMembers = useMemo(() => {
    return members.filter((member) => {
      const matchesQuery = member.name.toLowerCase().includes(query.toLowerCase()) || member.status.toLowerCase().includes(query.toLowerCase());
      const matchesFilter =
        rosterFilter === "全部" ||
        (rosterFilter === "教师" && member.role === "TEACHER") ||
        (rosterFilter === "待反馈" && member.status.includes("反馈")) ||
        (rosterFilter === "未完成" && member.status.includes("未"));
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
          <div>
            <div className="eyebrow">班级空间</div>
            <h1>全班</h1>
          </div>
          <div className="classroom-tabs" aria-label="班级视图">
            <button className={view === "classes" ? "active" : ""} onClick={() => setView("classes")} type="button">全班</button>
            <button className={view === "mine" ? "active" : ""} onClick={() => setView("mine")} type="button">我的组</button>
          </div>
          <Link className="classroom-create" href={`/student/tasks/${taskId}/group`}>
            <span>进入会议讨论</span>
            <Plus size={17} />
          </Link>
        </header>

        <div className="classroom-filters">
          <label>
            <span>班级：</span>
            <select onChange={(event) => setView(event.target.value as "classes" | "mine")} value={view}>
              <option value="classes">全班</option>
              <option value="mine">我的组</option>
            </select>
          </label>
          <label>
            <span>主题：</span>
            <select onChange={(event) => setTopic(event.target.value)} value={topic}>
              {topicOptions.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label className="classroom-search">
            <Search size={16} />
            <input onChange={(event) => setQuery(event.target.value)} placeholder="搜索小组或成员..." value={query} />
          </label>
        </div>

        <div className="class-card-grid">
          {filteredGroups.map((item, index) => (
            <button className={`class-group-card ${item.id === activeGroupId ? "active" : ""}`} key={item.id} onClick={() => setActiveGroupId(item.id)} type="button">
              <div className="class-group-top">
                <h2>{item.name}</h2>
                <span>{item.tag}</span>
              </div>
              <p>当前议题：</p>
              <strong>{item.topic}</strong>
              <div className="class-group-footer">
                <div className="avatar-stack">
                  {members.filter((member) => member.role !== "TEACHER").slice(0, 3).map((member) => (
                    <i key={member.id} style={{ background: member.accent }}>{member.name.slice(0, 1)}</i>
                  ))}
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
          <div>
            <h2>6.01 Class</h2>
            <span>AI 与社会探究</span>
          </div>
          <label className="roster-filter">
            <span>筛选</span>
            <select onChange={(event) => setRosterFilter(event.target.value)} value={rosterFilter}>
              <option>全部</option>
              <option>教师</option>
              <option>待反馈</option>
              <option>未完成</option>
            </select>
          </label>
        </div>

        <div className="roster-topic">
          <span>当前小组：</span>
          <strong>{activeGroup.name}</strong>
          <small>{activeGroup.topic}</small>
        </div>

        <div className="roster-list">
          {filteredMembers.map((member) => (
            <div className="roster-row" key={member.id}>
              <span className="roster-avatar" style={{ background: member.accent }}>{member.name.slice(0, 1)}</span>
              <strong>{member.name}</strong>
              <small>{reminded.includes(member.id) ? "已提醒" : member.status}</small>
              {member.role === "TEACHER" ? (
                <a href="mailto:teacher@example.edu"><Mail size={16} />联系</a>
              ) : member.status.includes("未") ? (
                <button onClick={() => remind(member.id)} type="button"><Bell size={16} />{reminded.includes(member.id) ? "已提醒" : "提醒"}</button>
              ) : member.status.includes("反馈") ? (
                <Link href={`/student/tasks/${taskId}/feedback`}><MessageSquare size={16} />反馈</Link>
              ) : (
                <Link href={`/student/tasks/${taskId}/resources`}><FileText size={16} />作品</Link>
              )}
            </div>
          ))}
        </div>

        <div className="roster-summary">
          <span><CheckCircle2 size={16} />{members.filter((member) => member.role !== "TEACHER").length - 1} 已参与</span>
          <span><UsersRound size={16} />{classGroups.length} 个讨论小组</span>
        </div>
      </aside>
    </div>
  );
}
