"use client";

import React from "react";
import { Ticket } from "@/app/types/ticket";
import { daysSince } from "@/lib/date";

type Props = {
  tickets: Ticket[];
  onAssign: (id: string, assignee: string) => void;
  assignees: string[];
};

function Badge({ children, tone = "slate" }: { children: React.ReactNode; tone?: "red" | "amber" | "slate" }) {
  const toneClass =
    tone === "red" ? "bg-red-500/15 text-red-300 border-red-500/30" :
    tone === "amber" ? "bg-amber-500/15 text-amber-300 border-amber-500/30" :
    "bg-white/10 text-white/70 border-white/20";
  return <span className={`px-2 py-0.5 rounded-full text-xs border ${toneClass}`}>{children}</span>;
}

export default function TicketsTable({ tickets, assignees, onAssign }: Props) {
  return (
    <div className="rounded-2xl border border-white/10 overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-white/5">
          <tr className="text-left">
            <th className="px-4 py-3 font-medium">ID</th>
            <th className="px-4 py-3 font-medium">Title</th>
            <th className="px-4 py-3 font-medium">Severity</th>
            <th className="px-4 py-3 font-medium">Status</th>
            <th className="px-4 py-3 font-medium">Assignee</th>
            <th className="px-4 py-3 font-medium">Updated</th>
            <th className="px-4 py-3 font-medium">Flags</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/10">
          {tickets.map((t) => {
            const age = daysSince(t.updatedAt);
            const aging = age > 7;
            return (
              <tr key={t.id} className="hover:bg-white/5 transition">
                <td className="px-4 py-3">
                  <a className="underline underline-offset-2" href={t.url} target="_blank" rel="noreferrer">{t.id}</a>
                </td>
                <td className="px-4 py-3 max-w-0">
                  <div className="truncate">{t.title}</div>
                  <div className="text-xs opacity-60">{t.team}</div>
                </td>
                <td className="px-4 py-3">
                  <Badge tone={t.severity === "Critical" ? "red" : t.severity === "High" ? "amber" : "slate"}>{t.severity}</Badge>
                </td>
                <td className="px-4 py-3">
                  <Badge>{t.status}</Badge>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span>{t.assignee}</span>
                    <select
                      className="px-2 py-1 rounded-md bg-transparent border border-white/15 text-xs"
                      value={t.assignee}
                      onChange={(e) => onAssign(t.id, e.target.value)}
                    >
                      {assignees.map(a => <option key={a} value={a}>{a}</option>)}
                    </select>
                  </div>
                </td>
                <td className="px-4 py-3">{age}d ago</td>
                <td className="px-4 py-3 space-x-2">
                  {t.slaBreached && <Badge tone="amber">SLA breach</Badge>}
                  {aging && <Badge tone="red">Aging</Badge>}
                </td>
              </tr>
            );
          })}
          {tickets.length === 0 && (
            <tr>
              <td className="px-4 py-10 text-center text-sm opacity-70" colSpan={7}>
                No tickets match your filters.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
