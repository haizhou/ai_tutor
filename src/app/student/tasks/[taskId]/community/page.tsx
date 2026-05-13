import { ClassroomClient, ClassroomMember } from "@/components/classroom/ClassroomClient";
import { StudentWorkspaceShell } from "@/components/layout/StudentWorkspaceShell";
import { getCurrentStudent, users } from "@/lib/mock-data";

interface PageProps {
  params: Promise<{ taskId: string }>;
}

const extraMembers: ClassroomMember[] = [
  { id: "u-e", name: "E 同学", role: "STUDENT", status: "已提交作品", accent: "#77b7f0" },
  { id: "u-f", name: "F 同学", role: "STUDENT", status: "等待反馈", accent: "#d3a72e" },
  { id: "u-g", name: "G 同学", role: "STUDENT", status: "未完成理解", accent: "#69d7b0" },
  { id: "u-h", name: "H 同学", role: "STUDENT", status: "已进入小组讨论", accent: "#df64b8" },
  { id: "u-assistant", name: "陈助教", role: "TEACHER", status: "过程观察", accent: "#111111" }
];

export default async function CommunityPage({ params }: PageProps) {
  const { taskId } = await params;
  const currentStudent = getCurrentStudent();
  const roster: ClassroomMember[] = [
    ...users.map((user, index) => ({
      id: user.id,
      name: user.name,
      role: user.role,
      status: user.id === currentStudent.id ? "我的账号" : user.role === "TEACHER" ? "课程教师" : index % 2 ? "需要我反馈" : "已提交作品",
      accent: user.avatarColor
    })),
    ...extraMembers
  ];

  return (
    <StudentWorkspaceShell activeArea="community" taskId={taskId}>
      <ClassroomClient currentStudentId={currentStudent.id} members={roster} taskId={taskId} />
    </StudentWorkspaceShell>
  );
}
