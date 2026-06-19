import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StageNav } from "@/components/task/StageNav";
import { TaskHeader } from "@/components/task/TaskHeader";
import { AppShell } from "@/components/layout/AppShell";
import { getTask, taskMaterials } from "@/lib/mock-data";

interface PageProps {
  params: Promise<{ taskId: string }>;
}

export default async function TaskOverviewPage({ params }: PageProps) {
  const { taskId } = await params;
  const task = getTask(taskId)!;
  const materials = taskMaterials.filter((material) => material.taskId === taskId);

  return (
    <AppShell mode="student">
      <TaskHeader task={task} eyebrow="Task Overview" />
      <div className="content-grid">
        <section className="panel span-2">
          <div className="panel-header"><h2>Task Background</h2></div>
          <div className="panel-body stack">
            <p>{task.description}</p>
            <div className="callout"><strong>Final Output:</strong> {task.finalOutputRequirement}</div>
            <div className="callout"><strong>Current Stage:</strong> {task.currentStage}</div>
            <div className="callout"><strong>Inquiry Question:</strong> {task.inquiryQuestion}</div>
          </div>
        </section>

        <section className="panel">
          <div className="panel-header"><h2>Next Step</h2></div>
          <div className="panel-body stack">
            <p>Start with material reading, build an initial personal viewpoint, then move into peer understanding and group collaboration.</p>
            <Link className="btn" href={`/student/tasks/${taskId}/materials`}><span>View Materials</span><ArrowRight size={16} /></Link>
          </div>
        </section>

        <section className="panel span-2">
          <div className="panel-header"><h3>Materials Overview</h3></div>
          <div className="panel-body card-grid">
            {materials.map((material) => (
              <article className="mini-card" key={material.id}><strong>{material.title}</strong><p>{material.description}</p><span className="badge">{material.type}</span></article>
            ))}
          </div>
        </section>

        <aside className="stack"><StageNav taskId={taskId} current="overview" /></aside>
      </div>
    </AppShell>
  );
}
