"use client";

import React from "react";
import type { Project } from "@/app/types/project";

type SortKey = "risk" | "overdue" | "critical" | "eta" | "pr";
type Filters = { status: "All" | "Green" | "Amber" | "Red"; owner: "All" | string };

type Props = {
  projects: Project[];
  sortBy: SortKey;
  onSortChange?: (s: SortKey) => void;
  filters: Filters;
  onFiltersChange?: (f: Filters) => void;
  onSelect: (projectId: string) => void;
};

function StatusBadge({ status }: { status: Project["status"] }) {
  const cls =
    status === "Red"
      ? "bg-red-500/15 text-red-300 border-red-500/30"
      : status === "Amber"
      ? "bg-amber-500/15 text-amber-300 border-amber-500/30"
      : "bg-emerald-500/15 text-emerald-300 border-emerald-500/30";
  return <span className={`px-2 py-0.5 rounded-full text-xs border ${cls}`}>{status}</span>;
}

export default function ProjectsTable({
  projects,
  sortBy,
  onSortChange,
  filters,
  onFiltersChange,
  onSelect,
}: Props) {
  const owners = React.useMemo(
    () => Array.from(new Set(projects.map(p => p.owner))).sort(),
    [projects]
  );

  const filtered = projects.filter(p => {
    const okStatus = filters.status === "All" || p.status === filters.status;
    const okOwner = filters.owner === "All" || p.owner === filters.owner;
    return okStatus && okOwner;
  });

  const sorted = React.useMemo(() => {
    const arr = [...filtered];
    switch (sortBy) {
      case "overdue":
        return arr.sort(
          (a, b) =>
            b.milestones.filter(m => m.status === "Overdue").length -
            a.milestones.filter(m => m.status === "Overdue").length
        );
      case "critical":
        return arr.sort((a, b) => b.tickets.critical - a.tickets.critical);
      case "eta":
        return arr.sort((a, b) => new Date(a.eta).getTime() - new Date(b.eta).getTime());
      case "pr":
        return arr.sort((a, b) => b.pr.p95h - a.pr.p95h);
      case "risk":
      default:
        return arr.sort((a, b) => b.riskScore - a.riskScore);
    }
  }, [filtered, sortBy]);

  return (
    <div className="rounded-2xl border border-white/10 overflow-hidden">
      <div className="flex flex-wrap items-center gap-3 p-3 bg-white/5 border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="text-sm opacity-70">Sort by:</span>
          <select
            className="px-2 py-1 rounded-md bg-transparent border border-white/15 text-xs"
            value={sortBy}
            onChange={(e) => onSortChange?.(e.target.value as SortKey)}
          >
            <option value="risk">Risk</option>
            <option value="overdue">Overdue</option>
            <option value="critical">Critical</option>
            <option value="eta">ETA</option>
            <option value="pr">PR P95</option>
          </select>
        </div>

        <div className="ml-auto flex items-center gap-2">
          <select
            className="px-2 py-1 rounded-md bg-transparent border border-white/15 text-xs"
            value={filters.status}
            onChange={(e) => onFiltersChange?.({ ...filters, status: e.target.value as Filters["status"] })}
          >
            <option value="All">All Status</option>
            <option value="Green">Green</option>
            <option value="Amber">Amber</option>
            <option value="Red">Red</option>
          </select>

          <select
            className="px-2 py-1 rounded-md bg-transparent border border-white/15 text-xs"
            value={filters.owner}
            onChange={(e) => onFiltersChange?.({ ...filters, owner: e.target.value })}
          >
            <option value="All">All Owners</option>
            {owners.map(o => <option key={o} value={o}>{o}</option>)}
          </select>
        </div>
      </div>

      <table className="w-full text-sm">
        <thead className="bg-white/5">
          <tr className="text-left">
            <th className="px-4 py-3 font-medium">Project</th>
            <th className="px-4 py-3 font-medium">Owner</th>
            <th className="px-4 py-3 font-medium">Status</th>
            <th className="px-4 py-3 font-medium">Open</th>
            <th className="px-4 py-3 font-medium">Critical</th>
            <th className="px-4 py-3 font-medium">Aging</th>
            <th className="px-4 py-3 font-medium">Overdue</th>
            <th className="px-4 py-3 font-medium">Next Milestone</th>
            <th className="px-4 py-3 font-medium">ETA</th>
            <th className="px-4 py-3 font-medium">Risk</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/10">
          {sorted.map(p => {
            const overdue = p.milestones.filter(m => m.status === "Overdue").length;
            const next = p.milestones
              .filter(m => m.status !== "Done")
              .sort((a, b) => new Date(a.due).getTime() - new Date(b.due).getTime())[0];

            return (
              <tr key={p.id} className="hover:bg-white/5 transition cursor-pointer" onClick={() => onSelect(p.id)}>
                <td className="px-4 py-3 font-medium">{p.name}</td>
                <td className="px-4 py-3">{p.owner}</td>
                <td className="px-4 py-3"><StatusBadge status={p.status} /></td>
                <td className="px-4 py-3">{p.tickets.open}</td>
                <td className="px-4 py-3">{p.tickets.critical}</td>
                <td className="px-4 py-3">{p.tickets.aging}</td>
                <td className="px-4 py-3">{overdue}</td>
                <td className="px-4 py-3">{next ? `${next.title} (${new Date(next.due).toLocaleDateString()})` : "—"}</td>
                <td className="px-4 py-3">{new Date(p.eta).toLocaleDateString()}</td>
                <td className="px-4 py-3">{p.riskScore}</td>
              </tr>
            );
          })}
          {sorted.length === 0 && (
            <tr>
              <td className="px-4 py-10 text-center text-sm opacity-70" colSpan={10}>
                No projects match your filters.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
