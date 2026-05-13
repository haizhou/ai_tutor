import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { StageNav } from "@/components/task/StageNav";
import { TaskHeader } from "@/components/task/TaskHeader";
import { getTask, taskMaterials } from "@/lib/mock-data";

interface PageProps {
  params: Promise<{ taskId: string }>;
}

export default async function TaskOverviewPage({ params }: PageProps) {
  const { taskId } = await params;
  redirect(`/student/tasks/${taskId}/dashboard`);
  const task = getTask(taskId)!;
  const materials = taskMaterials.filter((material) => material.taskId === taskId);

  return (
    <AppShell mode="student">
      <TaskHeader task={task} eyebrow="任务说明" />
      <div className="page-grid">
        <section className="stack">
          <div className="card">
            <h2>任务背景</h2>
            <p>{task.description}</p>
            <div className="list">
              <div className="list-item">
                <strong>最终产出：</strong> {task.finalOutputRequirement}
              </div>
              <div className="list-item">
                <strong>当前阶段：</strong> {task.currentStage}
              </div>
            </div>
          </div>
          <div className="card">
            <div className="between">
              <div>
                <h2>下一步</h2>
                <p>从材料阅读开始，建立个人初始观点，再进入同伴理解和小组协作。</p>
              </div>
              <Link className="btn" href={`/student/tasks/${taskId}/materials`}>
                <span>查看材料</span>
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>
        <aside className="stack">
          <StageNav taskId={taskId} current="overview" />
          <div className="panel">
            <div className="panel-header">
              <h3>材料概览</h3>
            </div>
            <div className="panel-body list">
              {materials.map((material) => (
                <div className="list-item" key={material.id}>
                  <div className="badge">{material.type}</div>
                  <h3>{material.title}</h3>
                  <p>{material.description}</p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </AppShell>
  );
}
