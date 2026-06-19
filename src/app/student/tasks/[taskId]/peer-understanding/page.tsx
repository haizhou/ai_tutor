import { PeerUnderstandingStudioClient } from "@/components/studio/PeerUnderstandingStudioClient";
import { StudioShell } from "@/components/studio/StudioShell";
import {
  getArtifactVersion,
  getCurrentStudent,
  getTask,
  getUser,
  personalArtifacts,
  personalInquiries,
  taskMaterials
} from "@/lib/mock-data";

interface PageProps {
  params: Promise<{ taskId: string }>;
}

export default async function PeerUnderstandingPage({ params }: PageProps) {
  const { taskId } = await params;
  const task = getTask(taskId)!;
  const student = getCurrentStudent();
  const peerArtifacts = personalArtifacts.filter((artifact) => artifact.taskId === taskId && artifact.studentId !== student.id);

  const artifacts = peerArtifacts.map((artifact) => {
    const author = getUser(artifact.studentId)!;
    const inquiry = personalInquiries.find((item) => item.studentId === artifact.studentId)!;
    const version = getArtifactVersion(artifact.currentVersionId)!;
    const materials = taskMaterials
      .filter((material) => artifact.materialIds.includes(material.id))
      .map((material) => ({
        id: material.id,
        title: material.title,
        type: material.type,
        description: material.description
      }));

    return {
      id: artifact.id,
      authorName: author.name,
      title: artifact.title,
      content: version.content,
      uncertainty: inquiry.uncertainties.join("；"),
      evidence: materials.length
        ? `This peer mainly cited ${materials.map((material) => `"${material.title}"`).join(", ")}. Check how these sources support the peer's viewpoint.`
        : "This peer has not linked materials yet. Ask about the evidence source first.",
      materials
    };
  });

  return (
    <StudioShell
      task={task}
      stage="peer-understanding"
      context={
        <>
          <div className="context-section">
            <details open>
              <summary>Understanding Principle</summary>
              <div className="context-section-content">
                <div className="context-card active">
                  <p>Understand first, then give feedback. Restate the peer's view in your own words before responding.</p>
                </div>
              </div>
            </details>
          </div>
          <div className="context-section">
            <details>
              <summary>Mini Check Covers</summary>
              <div className="context-section-content">
                <div className="context-card">
                  <p>Core viewpoint, uncertainty, and whether understanding was completed before feedback.</p>
                </div>
              </div>
            </details>
          </div>
        </>
      }
    >
      <PeerUnderstandingStudioClient artifacts={artifacts} taskId={taskId} />
    </StudioShell>
  );
}
