import { AppShell } from "@/components/layout/AppShell";
import {
  contributionLinks,
  disagreements,
  discussionMessages,
  getTask,
  getUser,
  groupDecisions,
  groups,
  sharedArtifacts,
  sharedEvidence,
  workspaces
} from "@/lib/mock-data";

interface PageProps {
  params: Promise<{ taskId: string; groupId: string }>;
}

export default async function TeacherGroupPage({ params }: PageProps) {
  const { taskId, groupId } = await params;
  const task = getTask(taskId)!;
  const group = groups.find((item) => item.id === groupId)!;
  const workspace = workspaces.find((item) => item.taskId === taskId && item.groupId === groupId)!;
  const sharedArtifact = sharedArtifacts.find((item) => item.workspaceId === workspace.id)!;

  return (
    <AppShell mode="teacher">
      <div className="topbar">
        <div>
          <div className="eyebrow">小组过程观察</div>
          <h1>{group.name}</h1>
          <p>{task.title} · {workspace.sharedQuestion}</p>
        </div>
        <span className="badge green">{workspace.status}</span>
      </div>

      <div className="workspace-grid">
        <aside className="panel">
          <div className="panel-header">
            <h3>成员</h3>
          </div>
          <div className="panel-body list">
            {group.memberIds.map((memberId) => (
              <div className="list-item" key={memberId}>
                <strong>{getUser(memberId)?.name}</strong>
              </div>
            ))}
          </div>
        </aside>

        <section className="stack">
          <div className="panel">
            <div className="panel-header">
              <h2>共同产出</h2>
            </div>
            <div className="panel-body">
              <div className="doc-area">
                {sharedArtifact.content.split("\n").map((line, index) => (
                  <p key={`${index}-${line}`}>{line}</p>
                ))}
              </div>
            </div>
          </div>

          <div className="panel">
            <div className="panel-header">
              <h3>讨论轨迹</h3>
            </div>
            <div className="panel-body list">
              {discussionMessages
                .filter((message) => message.workspaceId === workspace.id)
                .map((message) => (
                  <div className="list-item" key={message.id}>
                    <span className="badge violet">{message.moveType}</span>
                    <p>{message.content}</p>
                    <div className="muted">{getUser(message.authorId)?.name}</div>
                  </div>
                ))}
            </div>
          </div>
        </section>

        <aside className="stack">
          <div className="panel">
            <div className="panel-header">
              <h3>证据</h3>
            </div>
            <div className="panel-body list">
              {sharedEvidence
                .filter((item) => item.workspaceId === workspace.id)
                .map((item) => (
                  <div className="list-item" key={item.id}>
                    <span className="badge green">{item.verificationStatus}</span>
                    <h3>{item.title}</h3>
                    <p>{item.relatedClaim}</p>
                  </div>
                ))}
            </div>
          </div>

          <div className="panel">
            <div className="panel-header">
              <h3>分歧与决定</h3>
            </div>
            <div className="panel-body list">
              {disagreements
                .filter((item) => item.workspaceId === workspace.id)
                .map((item) => (
                  <div className="list-item" key={item.id}>
                    <span className="badge gold">{item.status}</span>
                    <p>{item.title}</p>
                  </div>
                ))}
              {groupDecisions
                .filter((item) => item.workspaceId === workspace.id)
                .map((item) => (
                  <div className="list-item" key={item.id}>
                    <span className="badge green">DECISION</span>
                    <p>{item.title}</p>
                  </div>
                ))}
            </div>
          </div>

          <div className="panel">
            <div className="panel-header">
              <h3>贡献链接</h3>
            </div>
            <div className="panel-body list">
              {contributionLinks
                .filter((item) => item.workspaceId === workspace.id)
                .map((item) => (
                  <div className="list-item" key={item.id}>
                    <span className="badge">{getUser(item.contributorId)?.name}</span>
                    <p>{item.description}</p>
                  </div>
                ))}
            </div>
          </div>
        </aside>
      </div>
    </AppShell>
  );
}
