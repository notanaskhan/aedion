"use client";

import { NumberTicker } from "@/components/magicui/number-ticker";
import type { Project } from "@/app/types/project";

export default function ProjectKpiRow({ projects }: { projects: Project[] }) {
  const totals = projects.reduce(
    (acc, p) => {
      acc.projects += 1;
      if (p.status !== "Green") acc.atRisk += 1;
      acc.overdue += p.milestones.filter(m => m.status === "Overdue").length;
      acc.critical += p.tickets.critical;
      return acc;
    },
    { projects: 0, atRisk: 0, overdue: 0, critical: 0 }
  );

  const Card = ({ label, value }: { label: string; value: number | string }) => (
    <div className="rounded-2xl border border-neutral-200/60 bg-white/70 p-4 text-neutral-900 backdrop-blur-md
                    dark:border-white/10 dark:bg-white/5 dark:text-neutral-100">
      <div className="text-xs text-neutral-600 dark:text-neutral-400">{label}</div>
      <div className="mt-1 text-3xl font-semibold leading-none">
        {typeof value === "number" ? <NumberTicker value={value} /> : value}
      </div>
    </div>
  );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      <Card label="Active Projects" value={totals.projects} />
      <Card label="At-Risk (R/A)" value={totals.atRisk} />
      <Card label="Overdue Milestones" value={totals.overdue} />
      <Card label="Critical Tickets" value={totals.critical} />
    </div>
  );
}
