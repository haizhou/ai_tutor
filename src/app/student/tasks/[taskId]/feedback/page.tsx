import { FeedbackStudioClient } from "@/components/studio/FeedbackStudioClient";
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

export default async function FeedbackPage({ params }: PageProps) {
  const { taskId } = await params;
  const task = getTask(taskId)!;
  const student = getCurrentStudent();
  const peerArtifacts = personalArtifacts.filter((artifact) => artifact.taskId === taskId && artifact.studentId !== student.id);

  const targets = peerArtifacts.map((artifact) => {
    const author = getUser(artifact.studentId)!;
    const inquiry = personalInquiries.find((item) => item.studentId === artifact.studentId)!;
    const version = getArtifactVersion(artifact.currentVersionId)!;
    const materials = taskMaterials.filter((material) => artifact.materialIds.includes(material.id));

    return {
      id: artifact.id,
      authorName: author.name,
      title: artifact.title,
      content: version.content,
      understood: inquiry.initialPosition,
      evidence: materials.length ? materials.map((material) => `《${material.title}》`).join("、") : "更多材料"
    };
  });

  return (
    <StudioShell
      task={task}
      stage="feedback"
      context={
        <>
          <div className="context-section">
            <details open>
              <summary>反馈原则</summary>
              <div className="context-section-content">
                <div className="context-card active">
                  <p>先说明你理解到了什么，再提出价值、问题、证据缺口或修正建议。</p>
                </div>
              </div>
            </details>
          </div>
          <div className="context-section">
            <details>
              <summary>高质量反馈</summary>
              <div className="context-section-content">
                <div className="context-card">
                  <p>具体、礼貌、可行动，并能让对方知道下一步怎么修改。</p>
                </div>
              </div>
            </details>
          </div>
        </>
      }
    >
      <FeedbackStudioClient targets={targets} taskId={taskId} />
    </StudioShell>
  );
}
