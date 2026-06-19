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
              <summary>Publishing Package</summary>
              <div className="context-section-content">
                <div className="context-card active">
                  <span className="badge green">Artifact</span>
                  <h3>{artifact.title}</h3>
                  <p>Peers will first see your artifact, focus question, and supporting materials.</p>
                </div>
              </div>
            </details>
          </div>
          <div className="context-section">
            <details>
              <summary>Supporting Materials</summary>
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
