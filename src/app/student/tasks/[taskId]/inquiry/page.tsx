import { InquiryStudioClient } from "@/components/studio/InquiryStudioClient";
import { StudioShell } from "@/components/studio/StudioShell";
import { getCurrentStudent, getTask, personalInquiries, taskMaterials } from "@/lib/mock-data";

interface PageProps {
  params: Promise<{ taskId: string }>;
}

export default async function InquiryPage({ params }: PageProps) {
  const { taskId } = await params;
  const task = getTask(taskId)!;
  const student = getCurrentStudent();
  const inquiry = personalInquiries.find((item) => item.taskId === taskId && item.studentId === student.id)!;
  const materials = taskMaterials.filter((material) => material.taskId === taskId);

  return (
    <StudioShell
      task={task}
      stage="inquiry"
      context={
        <>
          <div className="context-section">
            <details open>
              <summary>Coach-Recommended Materials</summary>
              <div className="context-section-content">
                {materials.map((material, index) => (
                  <div className={`context-card ${index === 0 ? "active" : ""}`} key={material.id}>
                    <div className="between">
                      <span className="badge">{material.type}</span>
                      {index === 0 ? <span className="badge green">Read First</span> : null}
                    </div>
                    <h3>{material.title}</h3>
                    <p>{material.description}</p>
                  </div>
                ))}
              </div>
            </details>
          </div>
          <div className="context-section">
            <details>
              <summary>What This Stage Captures</summary>
              <div className="context-section-content">
                <div className="context-card">
                  <p>Initial viewpoint, uncertainties, assumptions, stakeholders, and material references. These move into expression and peer understanding.</p>
                </div>
              </div>
            </details>
          </div>
        </>
      }
    >
      <InquiryStudioClient inquiry={inquiry} taskId={taskId} />
    </StudioShell>
  );
}
