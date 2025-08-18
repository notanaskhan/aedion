"use client";

import { NumberTicker } from "@/components/magicui/number-ticker";
import { teamsKPIs } from "@/lib/mockTeams";
import type { Team } from "@/app/types/team";

export default function TeamKpiRow({ teams }: { teams: Team[] }) {
  const kpi = teamsKPIs(teams);

  const Card = ({ label, value }: { label: string; value: number | string }) => (
    <div className="rounded-2xl border border-neutral-200/60 bg-white/70 p-4 text-neutral-900 backdrop-blur-md
                    dark:border-white/10 dark:bg-white/5 dark:text-neutral-100">
      <div className="text-xs text-neutral-600 dark:text-neutral-400">{label}</div>
      <div className="mt-1 text-3xl font-semibold flex items-baseline gap-2">
        {typeof value === "number" ? (
          <span className="leading-none"><NumberTicker value={value} /></span>
        ) : (
          <span>{value}</span>
        )}
      </div>
    </div>
  );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      <Card label="Teams" value={kpi.teams} />
      <Card label="Open Tickets" value={kpi.open} />
      <Card label="SLA Breaches" value={kpi.sla} />
      <Card label="PR P95 (hrs)" value={kpi.prP95} />
    </div>
  );
}
