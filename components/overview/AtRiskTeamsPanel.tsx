"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import type { Team } from "@/app/types/team";

function RiskBadge({ score }: { score: number }) {
  const tone =
    score >= 5
      ? "bg-red-500/10 text-red-600 border-red-500/30 dark:text-red-300"
      : score >= 3
      ? "bg-amber-500/10 text-amber-600 border-amber-500/30 dark:text-amber-300"
      : "bg-emerald-500/10 text-emerald-600 border-emerald-500/30 dark:text-emerald-300";
  const label = score >= 5 ? "High" : score >= 3 ? "Medium" : "Low";
  return <span className={`px-2 py-0.5 rounded-full text-xs border ${tone}`}>{label}</span>;
}

const AtRiskTeamsPanel: React.FC<{ teams: Team[] }> = ({ teams }) => {
  const router = useRouter();
  const top = React.useMemo(
    () => [...teams].sort((a, b) => b.metrics.riskScore - a.metrics.riskScore).slice(0, 3),
    [teams]
  );

  return (
    <section className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-md text-neutral-900 dark:bg-white/5 dark:text-neutral-100">
      <h3 className="mb-3 text-sm font-medium text-neutral-700 dark:text-neutral-300">Top At-Risk Teams</h3>

      <ul className="space-y-2">
        {top.map((t) => (
          <li key={t.id}>
            <button
              type="button"
              onClick={() => router.push(`/teams?open=${encodeURIComponent(t.id)}`)}
              className="w-full rounded-xl border border-white/10 bg-transparent px-3 py-2 text-left transition
                         hover:bg-white/10 dark:hover:bg-white/10
                         focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/30"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="truncate font-medium">{t.name}</span>
                  <RiskBadge score={t.metrics.riskScore} />
                </div>
                <div className="flex shrink-0 items-center gap-3 text-xs">
                  <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-amber-600 dark:text-amber-300">
                    SLA: {t.metrics.slaBreaches}
                  </span>
                  <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-2 py-0.5 text-blue-600 dark:text-blue-300">
                    Aging: {t.metrics.aging}
                  </span>
                </div>
              </div>
            </button>
          </li>
        ))}
        {top.length === 0 && (
          <li className="text-sm text-neutral-600 dark:text-neutral-400">All clear. No at-risk teams.</li>
        )}
      </ul>
    </section>
  );
};

export default AtRiskTeamsPanel;
