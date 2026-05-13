import { CalendarDays } from "lucide-react";
import { InquiryTask } from "@/types/domain";

interface TaskHeaderProps {
  task: InquiryTask;
  eyebrow: string;
}

export function TaskHeader({ task, eyebrow }: TaskHeaderProps) {
  return (
    <header className="topbar">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h1>{task.title}</h1>
        <p>{task.inquiryQuestion}</p>
      </div>
      <div className="badge">
        <CalendarDays size={16} />
        <span>{task.dueDate}</span>
      </div>
    </header>
  );
}
