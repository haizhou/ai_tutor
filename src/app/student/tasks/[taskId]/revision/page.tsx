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
      from: getUser(feedback.reviewerId)?.name ?? "同伴",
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
              <summary>修正原则</summary>
              <div className="context-section-content">
                <div className="context-card active">
                  <p>修正时要说明：改了什么、为什么改、来源于哪条反馈或证据。</p>
                </div>
              </div>
            </details>
          </div>
          <div className="context-section">
            <details>
              <summary>当前作品</summary>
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

