"use client";

import React from "react";
import type { Team } from "@/app/types/team";

type SortKey = "risk" | "sla" | "critical" | "pr";

type Props = {
  teams: Team[];
  onSelect: (teamId: string) => void;
  sortBy: SortKey;                      // required (no undefined)
  onSortChange?: (s: SortKey) => void;  // no undefined in the callback
};

function RiskBadge({ score }: { score: number }) {
  const tone =
    score >= 5
      ? "bg-red-500/15 text-red-300 border-red-500/30"
      : score >= 3
      ? "bg-amber-500/15 text-amber-300 border-amber-500/30"
      : "bg-emerald-500/15 text-emerald-300 border-emerald-500/30";
  const label = score >= 5 ? "High" : score >= 3 ? "Medium" : "Low";
  return <span className={`px-2 py-0.5 rounded-full text-xs border ${tone}`}>{label}</span>;
}

export default function TeamsTable({
  teams,
  onSelect,
  sortBy,
  onSortChange,
}: Props) {
  const sorted = React.useMemo(() => {
    const arr = [...teams];
    switch (sortBy) {
      case "sla":
        return arr.sort((a, b) => b.metrics.slaBreaches - a.metrics.slaBreaches);
      case "critical":
        return arr.sort((a, b) => b.metrics.critical - a.metrics.critical);
      case "pr":
        return arr.sort((a, b) => b.metrics.prP95 - a.metrics.prP95);
      case "risk":
      default:
        return arr.sort((a, b) => b.metrics.riskScore - a.metrics.riskScore);
    }
  }, [teams, sortBy]);

  return (
    <div className="rounded-2xl border border-white/10 overflow-hidden">
      <div className="flex items-center gap-2 p-3 bg-white/5 border-b border-white/10">
        <span className="text-sm opacity-70">Sort by:</span>
        <select
          className="px-2 py-1 rounded-md bg-transparent border border-white/15 text-xs"
          value={sortBy}
          onChange={(e) => onSortChange?.(e.target.value as SortKey)}
        >
          <option value="risk">Risk</option>
          <option value="sla">SLA breaches</option>
          <option value="critical">Critical</option>
          <option value="pr">PR P95</option>
        </select>
      </div>

      <table className="w-full text-sm">
        <thead className="bg-white/5">
          <tr className="text-left">
            <th className="px-4 py-3 font-medium">Team</th>
            <th className="px-4 py-3 font-medium">Open</th>
            <th className="px-4 py-3 font-medium">Critical</th>
            <th className="px-4 py-3 font-medium">SLA</th>
            <th className="px-4 py-3 font-medium">Aging</th>
            <th className="px-4 py-3 font-medium">PRs</th>
            <th className="px-4 py-3 font-medium">PR P95</th>
            <th className="px-4 py-3 font-medium">Risk</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/10">
          {sorted.map((t) => (
            <tr
              key={t.id}
              className="hover:bg-white/5 transition cursor-pointer"
              onClick={() => onSelect(t.id)}
            >
              <td className="px-4 py-3 font-medium">{t.name}</td>
              <td className="px-4 py-3">{t.metrics.open}</td>
              <td className="px-4 py-3">{t.metrics.critical}</td>
              <td className="px-4 py-3">{t.metrics.slaBreaches}</td>
              <td className="px-4 py-3">{t.metrics.aging}</td>
              <td className="px-4 py-3">{t.metrics.prWaiting}</td>
              <td className="px-4 py-3">{t.metrics.prP95}h</td>
              <td className="px-4 py-3">
                <RiskBadge score={t.metrics.riskScore} />
              </td>
            </tr>
          ))}
          {sorted.length === 0 && (
            <tr>
              <td className="px-4 py-10 text-center text-sm opacity-70" colSpan={8}>
                No teams to display.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
