import Link from "next/link";
import { CheckCircle2, Circle } from "lucide-react";
import { TaskStage } from "@/types/domain";
import { AssistCoach } from "@/components/assist/AssistCoach";

const stages: Array<{ id: TaskStage; label: string; href: string }> = [
  { id: "overview", label: "Task Overview", href: "" },
  { id: "materials", label: "Read Materials", href: "materials" },
  { id: "inquiry", label: "Personal Pre-Inquiry", href: "inquiry" },
  { id: "artifact", label: "Personal Expression", href: "artifact" },
  { id: "comprehensibility", label: "Comprehensibility Check", href: "comprehensibility" },
  { id: "peer-understanding", label: "Peer Understanding", href: "peer-understanding" },
  { id: "feedback", label: "Peer Feedback", href: "feedback" },
  { id: "revision", label: "Personal Revision", href: "revision" },
  { id: "group", label: "Group Collaboration", href: "group" },
  { id: "reflection", label: "Final Reflection", href: "reflection" }
];

interface StageNavProps {
  taskId: string;
  current: TaskStage;
}

export function StageNav({ taskId, current }: StageNavProps) {
  const currentIndex = stages.findIndex((stage) => stage.id === current);

  return (
    <>
      <div className="panel">
        <div className="panel-header">
          <h3>Learning Flow</h3>
        </div>
        <div className="panel-body compact-stack">
          {stages.map((stage, index) => {
            const isDone = index < currentIndex;
            const isCurrent = stage.id === current;
            const href = stage.href ? `/student/tasks/${taskId}/${stage.href}` : `/student/tasks/${taskId}`;

            return (
              <Link className={`nav-link ${isCurrent ? "active" : ""}`} href={href} key={stage.id}>
                {isDone ? <CheckCircle2 size={17} /> : <Circle size={17} />}
                <span>{stage.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
      <AssistCoach stage={current} />
    </>
  );
}
