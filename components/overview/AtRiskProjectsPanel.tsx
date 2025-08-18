"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import type { Project } from "@/app/types/project";

function StatusBadge({ status }: { status: Project["status"] }) {
  const cls =
    status === "Red"
      ? "bg-red-500/10 text-red-600 border-red-500/30 dark:text-red-300"
      : status === "Amber"
      ? "bg-amber-500/10 text-amber-600 border-amber-500/30 dark:text-amber-300"
      : "bg-emerald-500/10 text-emerald-600 border-emerald-500/30 dark:text-emerald-300";
  return <span className={`px-2 py-0.5 rounded-full text-xs border ${cls}`}>{status}</span>;
}

const AtRiskProjectsPanel: React.FC<{ projects: Project[] }> = ({ projects }) => {
  const router = useRouter();
  const top = React.useMemo(
    () => [...projects].sort((a, b) => b.riskScore - a.riskScore).slice(0, 3),
    [projects]
  );

  return (
    <section className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-md text-neutral-900
                        dark:bg-white/5 dark:text-neutral-100">
      <h3 className="mb-3 text-sm font-medium text-neutral-700 dark:text-neutral-300">Top At-Risk Projects</h3>

      <ul className="space-y-2">
        {top.map((p) => {
          const overdue = p.milestones.filter((m) => m.status === "Overdue").length;
          return (
            <li key={p.id}>
              <button
                type="button"
                onClick={() => router.push(`/projects?open=${encodeURIComponent(p.id)}`)}
                className="w-full rounded-xl border border-white/10 bg-transparent px-3 py-2 text-left transition
                           hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2
                           focus-visible:outline-white/30 dark:hover:bg-white/10"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="truncate font-medium">{p.name}</span>
                    <StatusBadge status={p.status} />
                  </div>
                  <div className="flex shrink-0 items-center gap-3 text-xs">
                    <span className="rounded-full border border-red-500/30 bg-red-500/10 px-2 py-0.5 text-red-600 dark:text-red-300">
                      Critical: {p.tickets.critical}
                    </span>
                    <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-amber-600 dark:text-amber-300">
                      Overdue: {overdue}
                    </span>
                  </div>
                </div>
              </button>
            </li>
          );
        })}
        {top.length === 0 && (
          <li className="text-sm text-neutral-600 dark:text-neutral-400">All clear. No at-risk projects.</li>
        )}
      </ul>
    </section>
  );
};

export default AtRiskProjectsPanel;
