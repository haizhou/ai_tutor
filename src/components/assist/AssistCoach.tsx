import { Bot, ShieldCheck, Sparkles } from "lucide-react";
import { TaskStage } from "@/types/domain";
import { getStageCoach } from "@/lib/services/assist";

interface AssistCoachProps {
  stage: TaskStage;
}

export function AssistCoach({ stage }: AssistCoachProps) {
  const coach = getStageCoach(stage);

  return (
    <div className="coach-card">
      <div className="panel-header">
        <div className="coach-title">
          <Bot size={18} color="#2867b2" />
          <h3>{coach.role}</h3>
        </div>
        <span className="badge">Mock AI</span>
      </div>
      <div className="panel-body stack">
        <div className="coach-message">{coach.message}</div>
        {coach.nudges.map((nudge) => (
          <div className="coach-nudge" key={nudge}>{nudge}</div>
        ))}
        <div className="coach-actions">
          {coach.actions.map((action) => (
            <span className="coach-chip" key={action}>
              <Sparkles size={13} />
              {action}
            </span>
          ))}
        </div>
        <div className="row muted">
          <ShieldCheck size={16} />
          <span>Guides, checks, and reminds only. It does not complete the learning for you.</span>
        </div>
      </div>
    </div>
  );
}
