import Link from "next/link";
import { BookOpen, ClipboardList, GraduationCap, LayoutDashboard, UsersRound } from "lucide-react";
import { ReactNode } from "react";

interface NavItem {
  href: string;
  label: string;
  icon: ReactNode;
}

interface AppShellProps {
  children: ReactNode;
  mode: "student" | "teacher";
}

export function AppShell({ children, mode }: AppShellProps) {
  const studentItems: NavItem[] = [
    { href: "/student/tasks", label: "我的任务", icon: <BookOpen size={18} /> },
    { href: "/student/tasks/task-surveillance/inquiry", label: "个人预探究", icon: <ClipboardList size={18} /> },
    { href: "/student/tasks/task-surveillance/group", label: "小组协作", icon: <UsersRound size={18} /> }
  ];

  const teacherItems: NavItem[] = [
    { href: "/teacher/tasks", label: "任务管理", icon: <BookOpen size={18} /> },
    { href: "/teacher/tasks/task-surveillance/dashboard", label: "教师看板", icon: <LayoutDashboard size={18} /> },
    { href: "/teacher/tasks/task-surveillance/groups/group-alpha", label: "小组过程", icon: <UsersRound size={18} /> }
  ];

  const items = mode === "student" ? studentItems : teacherItems;

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
            <div style={{ width: 32, height: 32, background: "#fff", borderRadius: 8, display: "grid", placeItems: "center", color: "#111", fontWeight: 800, fontSize: 11, flexShrink: 0 }}>AI</div>
            <div className="brand-title" style={{ margin: 0 }}>协作探究学习</div>
          </Link>
          <div className="brand-subtitle">AI 支架式协作探究学习平台</div>
        </div>
        <nav className="nav-group" aria-label="主导航">
          <div className="nav-label">{mode === "student" ? "学生端" : "教师端"}</div>
          {items.map((item) => (
            <Link className="nav-link" href={item.href} key={item.href}>
              {item.icon}
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
        <nav className="nav-group" aria-label="视角切换">
          <div className="nav-label">视角</div>
          <Link className="nav-link" href="/student/tasks">
            <GraduationCap size={18} />
            <span>学生视角</span>
          </Link>
          <Link className="nav-link" href="/teacher/tasks/task-surveillance/dashboard">
            <LayoutDashboard size={18} />
            <span>教师视角</span>
          </Link>
        </nav>
      </aside>
      <main className="main">{children}</main>
    </div>
  );
}
