"use client";

import React from "react";
import type { Ticket } from "@/app/types/ticket";
import { MOCK_ASSIGNEES, MOCK_TEAMS } from "@/lib/mockTickets";

export type TicketFilters = {
  query: string;
  status: Ticket["status"] | "All";
  severity: Ticket["severity"] | "All";
  team: string | "All";
  assignee: string | "All";
};

type Props = {
  value: TicketFilters;
  onChange: (next: TicketFilters) => void;
};

const statuses: Array<Ticket["status"]> = ["Open","In Progress","Blocked","Resolved","Closed"];
const severities: Array<Ticket["severity"]> = ["Critical","High","Medium","Low"];

export default function FilterBar({ value, onChange }: Props) {
  const set = <K extends keyof TicketFilters>(key: K, v: TicketFilters[K]) =>
    onChange({ ...value, [key]: v });

  return (
    <div className="flex flex-wrap gap-2 items-center rounded-2xl border border-white/10 bg-white/5 p-3">
      <input
        className="px-3 py-2 rounded-xl bg-transparent border border-white/10 outline-none flex-1 min-w-[200px]"
        placeholder="Search by title or ID…"
        value={value.query}
        onChange={(e) => set("query", e.target.value)}
      />
      <select className="px-3 py-2 rounded-xl bg-transparent border border-white/10" value={value.status} onChange={e => set("status", e.target.value as any)}>
        <option>All</option>
        {statuses.map(s => <option key={s} value={s}>{s}</option>)}
      </select>
      <select className="px-3 py-2 rounded-xl bg-transparent border border-white/10" value={value.severity} onChange={e => set("severity", e.target.value as any)}>
        <option>All</option>
        {severities.map(s => <option key={s} value={s}>{s}</option>)}
      </select>
      <select className="px-3 py-2 rounded-xl bg-transparent border border-white/10" value={value.team} onChange={e => set("team", e.target.value as any)}>
        <option>All</option>
        {MOCK_TEAMS.map(t => <option key={t} value={t}>{t}</option>)}
      </select>
      <select className="px-3 py-2 rounded-xl bg-transparent border border-white/10" value={value.assignee} onChange={e => set("assignee", e.target.value as any)}>
        <option>All</option>
        {MOCK_ASSIGNEES.map(a => <option key={a} value={a}>{a}</option>)}
      </select>
    </div>
  );
}
