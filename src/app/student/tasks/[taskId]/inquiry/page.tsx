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
              <summary>助教推荐材料</summary>
              <div className="context-section-content">
                {materials.map((material, index) => (
                  <div className={`context-card ${index === 0 ? "active" : ""}`} key={material.id}>
                    <div className="between">
                      <span className="badge">{material.type}</span>
                      {index === 0 ? <span className="badge green">先读</span> : null}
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
              <summary>本阶段会沉淀</summary>
              <div className="context-section-content">
                <div className="context-card">
                  <p>初始观点、不确定点、默认假设、利益相关者和材料引用。这些会进入后续表达和同伴理解。</p>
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
