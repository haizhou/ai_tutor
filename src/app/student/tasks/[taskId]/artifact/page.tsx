import { ArtifactStudioClient } from "@/components/studio/ArtifactStudioClient";
import { StudioShell } from "@/components/studio/StudioShell";
import {
  artifactVersions,
  getArtifactVersion,
  getCurrentStudent,
  getTask,
  personalArtifacts,
  personalInquiries,
  taskMaterials
} from "@/lib/mock-data";

interface PageProps {
  params: Promise<{ taskId: string }>;
}

export default async function ArtifactPage({ params }: PageProps) {
  const { taskId } = await params;
  const task = getTask(taskId)!;
  const student = getCurrentStudent();
  const inquiry = personalInquiries.find((item) => item.taskId === taskId && item.studentId === student.id)!;
  const artifact = personalArtifacts.find((item) => item.taskId === taskId && item.studentId === student.id)!;
  const currentVersion = getArtifactVersion(artifact.currentVersionId)!;
  const versions = artifactVersions.filter((version) => version.artifactId === artifact.id);
  const materials = taskMaterials.filter((material) => artifact.materialIds.includes(material.id));

  return (
    <StudioShell
      task={task}
      stage="artifact"
      context={
        <>
          <div className="context-section">
            <details open>
              <summary>From Pre-Inquiry</summary>
              <div className="context-section-content">
                <div className="context-card active">
                  <span className="badge green">Initial Viewpoint</span>
                  <p>{inquiry.initialPosition}</p>
                </div>
                <div className="context-card">
                  <span className="badge gold">Uncertainty</span>
                  <p>{inquiry.uncertainties.join("；")}</p>
                </div>
              </div>
            </details>
          </div>
          <div className="context-section">
            <details>
              <summary>Citable Materials</summary>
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
          <div className="context-section">
            <details>
              <summary>Version History</summary>
              <div className="context-section-content">
                {versions.map((version) => (
                  <div className="context-card" key={version.id}>
                    <span className="badge violet">v{version.versionNumber}</span>
                    <p>{version.changeSummary}</p>
                  </div>
                ))}
              </div>
            </details>
          </div>
        </>
      }
    >
      <ArtifactStudioClient initialContent={currentVersion.content} taskId={taskId} />
    </StudioShell>
  );
}
