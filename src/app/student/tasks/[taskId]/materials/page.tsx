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
              <summary>Reading Goal</summary>
              <div className="context-section-content">
                <div className="context-card active">
                  <p>Record how each source affects your judgment instead of copying its conclusion.</p>
                </div>
              </div>
            </details>
          </div>
          <div className="context-section">
            <details>
              <summary>What This Stage Captures</summary>
              <div className="context-section-content">
                <div className="context-card">
                  <p>Reading notes, material summaries, and questions to verify. These move into personal pre-inquiry.</p>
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
