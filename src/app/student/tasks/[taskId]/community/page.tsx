import { ClassroomClient, ClassroomMember } from "@/components/classroom/ClassroomClient";
import { StudentWorkspaceShell } from "@/components/layout/StudentWorkspaceShell";
import { getCurrentStudent, users } from "@/lib/mock-data";

interface PageProps {
  params: Promise<{ taskId: string }>;
}

const extraMembers: ClassroomMember[] = [
  { id: "u-e", name: "Elliot", role: "STUDENT", status: "Artifact submitted", accent: "#77b7f0" },
  { id: "u-f", name: "Finley", role: "STUDENT", status: "Waiting for feedback", accent: "#d3a72e" },
  { id: "u-g", name: "Gray", role: "STUDENT", status: "Understanding incomplete", accent: "#69d7b0" },
  { id: "u-h", name: "Harper", role: "STUDENT", status: "In group discussion", accent: "#df64b8" },
  { id: "u-assistant", name: "Teaching Assistant Chen", role: "TEACHER", status: "Process observer", accent: "#111111" }
];

export default async function CommunityPage({ params }: PageProps) {
  const { taskId } = await params;
  const currentStudent = getCurrentStudent();
  const roster: ClassroomMember[] = [
    ...users.map((user, index) => ({
      id: user.id,
      name: user.name,
      role: user.role,
      status: user.id === currentStudent.id ? "My account" : user.role === "TEACHER" ? "Course teacher" : index % 2 ? "Needs my feedback" : "Artifact submitted",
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
