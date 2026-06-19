import { RevisionStudioClient } from "@/components/studio/RevisionStudioClient";
import { StudioShell } from "@/components/studio/StudioShell";
import { getArtifactVersion, getCurrentStudent, getTask, getUser, peerFeedback, personalArtifacts } from "@/lib/mock-data";

interface PageProps {
  params: Promise<{ taskId: string }>;
}

export default async function RevisionPage({ params }: PageProps) {
  const { taskId } = await params;
  const task = getTask(taskId)!;
  const student = getCurrentStudent();
  const artifact = personalArtifacts.find((item) => item.taskId === taskId && item.studentId === student.id)!;
  const version = getArtifactVersion(artifact.currentVersionId)!;
  const received = peerFeedback
    .filter((feedback) => feedback.artifactId === artifact.id)
    .map((feedback) => ({
      id: feedback.id,
      from: getUser(feedback.reviewerId)?.name ?? "Peer",
      type: feedback.type,
      content: feedback.content
    }));

  return (
    <StudioShell
      task={task}
      stage="revision"
      context={
        <>
          <div className="context-section">
            <details open>
              <summary>Revision Principle</summary>
              <div className="context-section-content">
                <div className="context-card active">
                  <p>When revising, explain what changed, why it changed, and which feedback or evidence shaped the change.</p>
                </div>
              </div>
            </details>
          </div>
          <div className="context-section">
            <details>
              <summary>Current Artifact</summary>
              <div className="context-section-content">
                <div className="context-card">
                  <h3>{artifact.title}</h3>
                  <p>{version.content}</p>
                </div>
              </div>
            </details>
          </div>
        </>
      }
    >
      <RevisionStudioClient currentContent={version.content} feedback={received} taskId={taskId} />
    </StudioShell>
  );
}

