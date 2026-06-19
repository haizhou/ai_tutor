import { ResourcesLibraryClient, ResourceItem } from "@/components/resources/ResourcesLibraryClient";
import { AppShell } from "@/components/layout/AppShell";
import {
  artifactVersions,
  evidenceEpisodes,
  getArtifactVersion,
  getUser,
  personalArtifacts,
  sharedEvidence,
  taskMaterials
} from "@/lib/mock-data";

export default function TeacherResourcesPage() {
  const materialItems: ResourceItem[] = taskMaterials.map((material) => ({
    id: material.id,
    title: material.title,
    kind: "materials",
    description: material.description,
    meta: material.type,
    owner: "Teacher",
    pinned: true
  }));

  const artifactItems: ResourceItem[] = personalArtifacts.map((artifact) => {
    const owner = getUser(artifact.studentId);
    const version = getArtifactVersion(artifact.currentVersionId) ?? artifactVersions.find((item) => item.artifactId === artifact.id);

    return {
      id: artifact.id,
      title: artifact.title,
      kind: "peers",
      description: version?.content ?? "Artifact content pending",
      meta: `v${version?.versionNumber ?? 1} / ${artifact.status}`,
      owner: owner?.name ?? "Student",
      pinned: artifact.status === "PUBLISHED"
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
    <AppShell mode="teacher">
      <ResourcesLibraryClient items={[...materialItems, ...artifactItems, ...evidenceItems, ...episodeItems]} />
    </AppShell>
  );
}
