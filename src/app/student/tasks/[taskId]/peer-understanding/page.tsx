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
        ? `TA 主要引用了《${materials.map((material) => material.title).join("》《")}》，需要看这些材料如何支持 TA 的观点。`
        : "TA 暂时没有关联材料，需要先询问 TA 的证据来源。",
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
              <summary>理解原则</summary>
              <div className="context-section-content">
                <div className="context-card active">
                  <p>先理解，再反馈。你需要能用自己的话复述同伴观点，才进入同伴反馈。</p>
                </div>
              </div>
            </details>
          </div>
          <div className="context-section">
            <details>
              <summary>小测试会检查</summary>
              <div className="context-section-content">
                <div className="context-card">
                  <p>核心观点、不确定点、反馈前是否完成理解。</p>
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
