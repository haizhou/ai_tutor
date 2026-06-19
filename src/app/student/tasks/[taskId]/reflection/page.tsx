import { ReflectionStudioClient } from "@/components/studio/ReflectionStudioClient";
import { StudioShell } from "@/components/studio/StudioShell";
import { getCurrentStudent, getTask, personalInquiries, revisions } from "@/lib/mock-data";

interface PageProps {
  params: Promise<{ taskId: string }>;
}

export default async function ReflectionPage({ params }: PageProps) {
  const { taskId } = await params;
  const task = getTask(taskId)!;
  const student = getCurrentStudent();
  const inquiry = personalInquiries.find((item) => item.taskId === taskId && item.studentId === student.id)!;
  const revision = revisions.find((item) => item.studentId === student.id);

  return (
    <StudioShell
      task={task}
      stage="reflection"
      context={
        <>
          <div className="context-section">
            <details open>
              <summary>Reflection Goal</summary>
              <div className="context-section-content">
                <div className="context-card active">
                  <p>Review viewpoint changes, evidence influence, peer influence, and unresolved questions.</p>
                </div>
              </div>
            </details>
          </div>
        </>
      }
    >
      <ReflectionStudioClient
        groupInsight="The group turned a support-versus-oppose disagreement into a governance plan for limited scenarios."
        initialPosition={inquiry.initialPosition}
        revisedPosition={revision?.rationale ?? "I started paying more attention to governance conditions and evidence sources."}
      />
    </StudioShell>
  );
}

