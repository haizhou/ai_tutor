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
      evidence: materials.length ? materials.map((material) => `"${material.title}"`).join(", ") : "more materials"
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
              <summary>Feedback Principles</summary>
              <div className="context-section-content">
                <div className="context-card active">
                  <p>First state what you understood, then offer value, questions, evidence gaps, or revision suggestions.</p>
                </div>
              </div>
            </details>
          </div>
          <div className="context-section">
            <details>
              <summary>High-Quality Feedback</summary>
              <div className="context-section-content">
                <div className="context-card">
                  <p>Specific, respectful, actionable, and clear enough to help the author revise next.</p>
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
