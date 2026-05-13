import { MaterialsStudioClient } from "@/components/studio/MaterialsStudioClient";
import { StudioShell } from "@/components/studio/StudioShell";
import { getTask, taskMaterials } from "@/lib/mock-data";

interface PageProps {
  params: Promise<{ taskId: string }>;
}

export default async function MaterialsPage({ params }: PageProps) {
  const { taskId } = await params;
  const task = getTask(taskId)!;
  const materials = taskMaterials.filter((material) => material.taskId === taskId);

  return (
    <StudioShell
      task={task}
      stage="materials"
      context={
        <>
          <div className="context-section">
            <details open>
              <summary>阅读目标</summary>
              <div className="context-section-content">
                <div className="context-card active">
                  <p>记录材料如何影响你的判断，而不是复制材料结论。</p>
                </div>
              </div>
            </details>
          </div>
          <div className="context-section">
            <details>
              <summary>本阶段会沉淀</summary>
              <div className="context-section-content">
                <div className="context-card">
                  <p>阅读笔记、材料摘要、待验证问题。这些会带入个人预探究。</p>
                </div>
              </div>
            </details>
          </div>
        </>
      }
    >
      <MaterialsStudioClient materials={materials} taskId={taskId} />
    </StudioShell>
  );
}
