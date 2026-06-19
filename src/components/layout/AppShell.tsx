"use client";

import Link from "next/link";
import { Archive, BookOpen, ClipboardList, GraduationCap, Grid2X2, Home, LayoutDashboard, School, UsersRound } from "lucide-react";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";
import { BrevityMark } from "@/components/brand/BrevityMark";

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
  const pathname = usePathname();
  const studentItems: NavItem[] = [
    { href: "/student/tasks", label: "My Tasks", icon: <BookOpen size={18} /> },
    { href: "/student/tasks/task-surveillance/inquiry", label: "Personal Pre-Inquiry", icon: <ClipboardList size={18} /> },
    { href: "/student/tasks/task-surveillance/group", label: "Group Collaboration", icon: <UsersRound size={18} /> }
  ];

  const teacherItems: NavItem[] = [
    { href: "/teacher/tasks", label: "Task Management", icon: <BookOpen size={18} /> },
    { href: "/teacher/tasks/task-surveillance/dashboard", label: "Teacher Dashboard", icon: <LayoutDashboard size={18} /> },
    { href: "/teacher/tasks/task-surveillance/groups/group-alpha", label: "Group Process", icon: <UsersRound size={18} /> },
    { href: "/teacher/classes", label: "Whole Class", icon: <School size={18} /> },
    { href: "/teacher/resources", label: "Resources", icon: <Archive size={18} /> }
  ];

  const items = mode === "student" ? studentItems : teacherItems;

  if (mode === "teacher") {
    const teacherNavItems: NavItem[] = [
      { href: "/", label: "Home", icon: <Home size={19} /> },
      { href: "/teacher/tasks", label: "Task Management", icon: <BookOpen size={19} /> },
      { href: "/teacher/tasks/task-surveillance/dashboard", label: "Teacher Dashboard", icon: <LayoutDashboard size={19} /> },
      { href: "/teacher/tasks/task-surveillance/groups/group-alpha", label: "Group Process", icon: <UsersRound size={19} /> },
      { href: "/teacher/classes", label: "Whole Class", icon: <School size={19} /> },
      { href: "/teacher/resources", label: "Resources", icon: <Archive size={19} /> }
    ];

    return (
      <div className="teacher-light-shell">
        <aside className="teacher-light-rail" aria-label="Teacher navigation">
          <Link className="teacher-light-brand" href="/" aria-label="brevity">
            <BrevityMark className="brand-mark-rail" />
          </Link>
          <nav aria-label="Teacher pages">
            {teacherNavItems.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : item.href === "/teacher/tasks"
                    ? pathname === "/teacher/tasks"
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  className={`teacher-light-link ${active ? "active" : ""}`}
                  href={item.href}
                  key={item.href}
                  title={item.label}
                  aria-label={item.label}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
          <div className="teacher-light-spacer" />
          <nav aria-label="Perspective">
            <Link className="teacher-light-link" href="/student/tasks" title="Student View" aria-label="Student View">
              <GraduationCap size={19} />
              <span>Student View</span>
            </Link>
            <Link className="teacher-light-link active-soft" href="/teacher/tasks/task-surveillance/dashboard" title="Teacher View" aria-label="Teacher View">
              <Grid2X2 size={19} />
              <span>Teacher View</span>
            </Link>
          </nav>
        </aside>
        <main className="teacher-light-main">{children}</main>
      </div>
    );
  }

  return (
    <div className={`shell ${mode}-shell`}>
      <aside className="sidebar">
        <div className="brand">
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
            <BrevityMark className="brand-mark-sidebar" />
            <div className="brand-title" style={{ margin: 0 }}>brevity</div>
          </Link>
          <div className="brand-subtitle">collaborative inquiry platform</div>
        </div>
        <nav className="nav-group" aria-label="Main navigation">
          <div className="nav-label">{mode === "student" ? "Student" : "Teacher"}</div>
          {items.map((item) => (
            <Link className="nav-link" href={item.href} key={item.href}>
              {item.icon}
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
        <nav className="nav-group" aria-label="Perspective switcher">
          <div className="nav-label">Perspective</div>
          <Link className="nav-link" href="/student/tasks">
            <GraduationCap size={18} />
            <span>Student View</span>
          </Link>
          <Link className="nav-link" href="/teacher/tasks/task-surveillance/dashboard">
            <LayoutDashboard size={18} />
            <span>Teacher View</span>
          </Link>
        </nav>
      </aside>
      <main className="main">{children}</main>
    </div>
  );
}
