"use client";

import type { Family } from "@/app/lib/manifest";
import { useProjectQuery } from "@/app/lib/hooks";
import { PrototypeFeed } from "@/app/components/prototype-feed";

export function GallerySidebar({ selectedFamilies, onClose }: {
  selectedFamilies: Family[];
  onClose: () => void;
}) {
  const { project } = useProjectQuery();
  return (
    <PrototypeFeed
      families={selectedFamilies.map(({ slug, name }) => ({ slug, name }))}
      project={project ?? "default"}
      onClose={onClose}
      fixed
    />
  );
}
