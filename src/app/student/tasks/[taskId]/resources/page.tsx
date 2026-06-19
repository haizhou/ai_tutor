import { ResourcesLibraryClient, ResourceItem } from "@/components/resources/ResourcesLibraryClient";
import { StudentWorkspaceShell } from "@/components/layout/StudentWorkspaceShell";
import {
  artifactVersions,
  evidenceEpisodes,
  getArtifactVersion,
  getCurrentStudent,
  getUser,
  personalArtifacts,
  sharedEvidence,
  taskMaterials
} from "@/lib/mock-data";

interface PageProps {
  params: Promise<{ taskId: string }>;
}

export default async function ResourcesPage({ params }: PageProps) {
  const { taskId } = await params;
  const student = getCurrentStudent();

  const materialItems: ResourceItem[] = taskMaterials
    .filter((material) => material.taskId === taskId)
    .map((material) => ({
      id: material.id,
      title: material.title,
      kind: "materials",
      description: material.description,
      meta: material.type,
      owner: "Teacher",
      pinned: true
    }));

  const artifactItems: ResourceItem[] = personalArtifacts
    .filter((artifact) => artifact.taskId === taskId)
    .map((artifact) => {
      const owner = getUser(artifact.studentId);
      const version = getArtifactVersion(artifact.currentVersionId) ?? artifactVersions.find((item) => item.artifactId === artifact.id);
      return {
        id: artifact.id,
        title: artifact.title,
        kind: artifact.studentId === student.id ? "mine" : "peers",
        description: version?.content ?? "Artifact content pending",
        meta: `v${version?.versionNumber ?? 1} · ${artifact.status}`,
        owner: owner?.name ?? "Student",
        pinned: artifact.studentId === student.id
      };
    });

  const evidenceItems: ResourceItem[] = sharedEvidence.map((item) => ({
    id: item.id,
    title: item.title,
    kind: "evidence",
    description: item.relatedClaim,
    meta: item.verificationStatus,
    owner: getUser(item.addedById)?.name ?? "Group",
    pinned: item.verificationStatus === "USED"
  }));

  const episodeItems: ResourceItem[] = evidenceEpisodes.map((episode) => ({
    id: episode.id,
    title: episode.title,
    kind: "episodes",
    description: episode.description,
    meta: episode.type,
    owner: episode.studentId ? getUser(episode.studentId)?.name ?? "Student" : "System",
    pinned: true
  }));

  return (
    <StudentWorkspaceShell activeArea="resources" taskId={taskId}>
      <ResourcesLibraryClient items={[...materialItems, ...artifactItems, ...evidenceItems, ...episodeItems]} />
    </StudentWorkspaceShell>
  );
}
