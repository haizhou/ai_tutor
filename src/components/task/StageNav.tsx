import Link from "next/link";
import { CheckCircle2, Circle } from "lucide-react";
import { TaskStage } from "@/types/domain";
import { AssistCoach } from "@/components/assist/AssistCoach";

const stages: Array<{ id: TaskStage; label: string; href: string }> = [
  { id: "overview", label: "任务说明", href: "" },
  { id: "materials", label: "材料阅读", href: "materials" },
  { id: "inquiry", label: "个人预探究", href: "inquiry" },
  { id: "artifact", label: "个人表达", href: "artifact" },
  { id: "comprehensibility", label: "可理解性检查", href: "comprehensibility" },
  { id: "peer-understanding", label: "同伴理解", href: "peer-understanding" },
  { id: "feedback", label: "同伴反馈", href: "feedback" },
  { id: "revision", label: "个人修正", href: "revision" },
  { id: "group", label: "小组协作", href: "group" },
  { id: "reflection", label: "最终反思", href: "reflection" }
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
          <h3>学习流程</h3>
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
