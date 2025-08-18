"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import { PROJECTS } from "@/lib/mockProjects";
import ProjectKpiRow from "@/components/projects/ProjectKpiRow";
import ProjectsTable from "@/components/projects/ProjectsTable";
import ProjectDrawer from "@/components/projects/ProjectDrawer";
import type { Project } from "@/app/types/project";

export default function ProjectsPage() {
  const [sortBy, setSortBy] = React.useState<"risk" | "overdue" | "critical" | "eta" | "pr">("risk");
  const [filters, setFilters] = React.useState<{ status: "All" | "Green" | "Amber" | "Red"; owner: "All" | string }>({
    status: "All",
    owner: "All",
  });
  const [selected, setSelected] = React.useState<string | null>(null);

  const searchParams = useSearchParams();
  React.useEffect(() => {
    const id = searchParams.get("open");
    if (id && PROJECTS.some(p => p.id === id)) {
      setSelected(id);
    }
  }, [searchParams]);

  const project: Project | null = selected ? PROJECTS.find(p => p.id === selected) ?? null : null;

  return (
    <div className="p-3 md:p-6 space-y-6">
      <ProjectKpiRow projects={PROJECTS} />

      <ProjectsTable
        projects={PROJECTS}
        sortBy={sortBy}
        onSortChange={setSortBy}
        filters={filters}
        onFiltersChange={setFilters}
        onSelect={setSelected}
      />

      <ProjectDrawer
        project={project}
        open={!!project}
        onClose={() => setSelected(null)}
      />
    </div>
  );
}
