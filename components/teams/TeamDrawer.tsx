"use client";

import React from "react";
import type { Team } from "@/app/types/team";

function KPI({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-xl border border-neutral-200/60 bg-white/70 p-3 text-neutral-900 dark:border-white/10 dark:bg-white/5 dark:text-neutral-100">
      <div className="text-xs text-neutral-600 dark:text-neutral-400">{label}</div>
      <div className="text-lg font-semibold">{value}</div>
    </div>
  );
}

function MemberRow({ name, m }: { name: string; m: Team["members"][number]["metrics"] }) {
  return (
    <tr className="border-b border-white/10">
      <td className="px-2 py-2">{name}</td>
      <td className="px-2 py-2">{m.assigned}</td>
      <td className="px-2 py-2">{m.critical}</td>
      <td className="px-2 py-2">{m.aging}</td>
      <td className="px-2 py-2">{m.prWaiting}</td>
      <td className="px-2 py-2">{m.loadIndex}</td>
    </tr>
  );
}

function aiSummary(team: Team): string[] {
  const bullets: string[] = [];
  const t = team.metrics;

  if (t.slaBreaches > 0) bullets.push(`${team.name} has ${t.slaBreaches} SLA ${t.slaBreaches === 1 ? "breach" : "breaches"} this week.`);
  if (t.critical > 0) bullets.push(`${t.critical} critical tickets open; consider rebalancing.`);
  if (t.prP95 > 24) bullets.push(`PR review wait P95 is ${t.prP95}h; oldest reviewers should be nudged.`);
  const mostLoaded = [...team.members].sort((a, b) => b.metrics.loadIndex - a.metrics.loadIndex)[0];
  if (mostLoaded && mostLoaded.metrics.loadIndex > 10) bullets.push(`${mostLoaded.name} appears overloaded (Load ${mostLoaded.metrics.loadIndex}). Reassign one critical ticket.`);
  if (bullets.length === 0) bullets.push(`${team.name} looks healthy. Keep current distribution and monitor PRs.`);

  return bullets;
}

export default function TeamDrawer({
  team,
  open,
  onClose,
}: {
  team: Team | null;
  open: boolean;
  onClose: () => void;
}) {
  const visible = open && team;

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity ${visible ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={onClose}
      />

      {/* Panel with mode-aware contrast */}
      <aside
        className={`fixed right-0 top-0 z-50 h-dvh w-full max-w-xl transform border-l transition-transform
        bg-white/90 text-neutral-900 border-neutral-200/60 backdrop-blur-xl
        dark:bg-neutral-950/85 dark:text-neutral-100 dark:border-white/10
        ${visible ? "translate-x-0" : "translate-x-full"}`}
        aria-hidden={!visible}
      >
        <div className="flex items-center justify-between p-4 border-b border-neutral-200/60 dark:border-white/10">
          <div>
            <div className="text-sm text-neutral-600 dark:text-neutral-400">Team</div>
            <h2 className="text-xl font-semibold">{team?.name}</h2>
          </div>
          <button
            onClick={onClose}
            className="px-3 py-1.5 rounded-md border border-neutral-300/70 bg-white/70 text-neutral-900 hover:bg-white
            dark:border-white/15 dark:bg-white/10 dark:text-neutral-100 dark:hover:bg-white/15"
          >
            Close
          </button>
        </div>

        <div className="p-4 space-y-4">
          {/* KPIs */}
          <div className="grid grid-cols-2 gap-3">
            <KPI label="Open" value={team?.metrics.open ?? "-"} />
            <KPI label="Critical" value={team?.metrics.critical ?? "-"} />
            <KPI label="SLA Breaches" value={team?.metrics.slaBreaches ?? "-"} />
            <KPI label="Aging" value={team?.metrics.aging ?? "-"} />
            <KPI label="PR Waiting" value={team?.metrics.prWaiting ?? "-"} />
            <KPI label="PR P95 (h)" value={team?.metrics.prP95 ?? "-"} />
          </div>

          {/* Member load grid */}
          <div className="rounded-xl border border-neutral-200/60 bg-white/70 text-neutral-900 overflow-hidden dark:border-white/10 dark:bg-white/5 dark:text-neutral-100">
            <table className="w-full text-sm">
              <thead className="bg-neutral-100/70 text-neutral-700 dark:bg-white/5 dark:text-neutral-300">
                <tr className="text-left">
                  <th className="px-2 py-2 font-medium">Member</th>
                  <th className="px-2 py-2 font-medium">Assigned</th>
                  <th className="px-2 py-2 font-medium">Critical</th>
                  <th className="px-2 py-2 font-medium">Aging</th>
                  <th className="px-2 py-2 font-medium">PRs</th>
                  <th className="px-2 py-2 font-medium">Load</th>
                </tr>
              </thead>
              <tbody>
                {team?.members.map((m) => (
                  <MemberRow key={m.id} name={m.name} m={m.metrics} />
                ))}
              </tbody>
            </table>
          </div>

          {/* AI health summary (mock) */}
          <div className="rounded-xl border border-neutral-200/60 bg-white/70 p-3 text-neutral-900 dark:border-white/10 dark:bg-white/5 dark:text-neutral-100">
            <div className="text-sm font-medium mb-2">AI Health Summary</div>
            <ul className="list-disc pl-5 space-y-1 text-sm">
              {team ? aiSummary(team).map((b, i) => <li key={i}>{b}</li>) : null}
            </ul>
          </div>
        </div>
      </aside>
    </>
  );
}
