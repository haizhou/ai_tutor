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
              <summary>反思目标</summary>
              <div className="context-section-content">
                <div className="context-card active">
                  <p>回看观点变化、证据影响、同伴影响和仍未解决的问题。</p>
                </div>
              </div>
            </details>
          </div>
        </>
      }
    >
      <ReflectionStudioClient
        groupInsight="小组把支持/反对的分歧转化成了有限场景下的治理方案。"
        initialPosition={inquiry.initialPosition}
        revisedPosition={revision?.rationale ?? "我开始更关注治理条件和证据来源。"}
      />
    </StudioShell>
  );
}

