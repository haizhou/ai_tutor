import { ComprehensionStudioClient } from "@/components/studio/ComprehensionStudioClient";
import { StudioShell } from "@/components/studio/StudioShell";
import { getArtifactVersion, getCurrentStudent, getTask, personalArtifacts, taskMaterials } from "@/lib/mock-data";

interface PageProps {
  params: Promise<{ taskId: string }>;
}

export default async function ComprehensibilityPage({ params }: PageProps) {
  const { taskId } = await params;
  const task = getTask(taskId)!;
  const student = getCurrentStudent();
  const artifact = personalArtifacts.find((item) => item.taskId === taskId && item.studentId === student.id)!;
  const version = getArtifactVersion(artifact.currentVersionId)!;
  const materials = taskMaterials.filter((material) => artifact.materialIds.includes(material.id));

  return (
    <StudioShell
      task={task}
      stage="comprehensibility"
      context={
        <>
          <div className="context-section">
            <details open>
              <summary>发布包</summary>
              <div className="context-section-content">
                <div className="context-card active">
                  <span className="badge green">作品</span>
                  <h3>{artifact.title}</h3>
                  <p>同伴会先看到你的作品、重点理解问题和辅助材料。</p>
                </div>
              </div>
            </details>
          </div>
          <div className="context-section">
            <details>
              <summary>辅助材料</summary>
              <div className="context-section-content">
                {materials.map((material) => (
                  <div className="context-card" key={material.id}>
                    <span className="badge">{material.type}</span>
                    <h3>{material.title}</h3>
                    <p>{material.description}</p>
                  </div>
                ))}
              </div>
            </details>
          </div>
        </>
      }
    >
      <ComprehensionStudioClient artifactContent={version.content} artifactTitle={artifact.title} taskId={taskId} />
    </StudioShell>
  );
}
