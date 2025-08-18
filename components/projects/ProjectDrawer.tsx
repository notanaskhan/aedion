"use client";

import React from "react";
import type { Project } from "@/app/types/project";
import { useRouter } from "next/navigation";

function KPI({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-xl border border-neutral-200/60 bg-white/70 p-3 text-neutral-900 dark:border-white/10 dark:bg-white/5 dark:text-neutral-100">
      <div className="text-xs text-neutral-600 dark:text-neutral-400">{label}</div>
      <div className="text-lg font-semibold">{value}</div>
    </div>
  );
}

function RiskDrivers({ p }: { p: Project }) {
  const bullets: string[] = [];
  const overdueCount = p.milestones.filter(m => m.status === "Overdue").length;
  if (overdueCount) bullets.push(`${overdueCount} overdue milestone${overdueCount > 1 ? "s" : ""}`);
  if (p.tickets.critical) bullets.push(`${p.tickets.critical} critical ticket${p.tickets.critical > 1 ? "s" : ""}`);
  if (p.tickets.aging) bullets.push(`${p.tickets.aging} aging ticket${p.tickets.aging > 1 ? "s" : ""} (>7d)`);
  if (p.pr.p95h > 24) bullets.push(`PR review wait P95 ${p.pr.p95h}h`);
  if (!bullets.length) bullets.push("No major risks detected this week.");
  return (
    <ul className="list-disc pl-5 space-y-1 text-sm">
      {bullets.map((b, i) => <li key={i}>{b}</li>)}
    </ul>
  );
}

function AISummary({ p }: { p: Project }) {
  const items: string[] = [];
  if (p.status === "Red") items.push(`${p.name} is Red; prioritize overdue milestones and reduce critical load.`);
  if (p.status === "Amber") items.push(`${p.name} is Amber; watch aging tickets and PR delays.`);
  if (p.tickets.critical >= 3) items.push("Reassign one critical ticket from the busiest team.");
  if (p.pr.p95h > 24) items.push("Set reviewers for top 2 oldest PRs.");
  if (!items.length) items.push(`${p.name} looks healthy; proceed as planned and monitor PRs.`);
  return (
    <ul className="list-disc pl-5 space-y-1 text-sm">
      {items.map((b, i) => <li key={i}>{b}</li>)}
    </ul>
  );
}

export default function ProjectDrawer({
  project,
  open,
  onClose,
}: {
  project: Project | null;
  open: boolean;
  onClose: () => void;
}) {
  const visible = open && project;
  const router = useRouter();

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity ${visible ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={onClose}
      />
      <aside
        className={`fixed right-0 top-0 z-50 h-dvh w-full max-w-2xl transform border-l transition-transform
        bg-white/90 text-neutral-900 border-neutral-200/60 backdrop-blur-xl
        dark:bg-neutral-950/85 dark:text-neutral-100 dark:border-white/10
        ${visible ? "translate-x-0" : "translate-x-full"}`}
        aria-hidden={!visible}
      >
        <div className="flex items-center justify-between p-4 border-b border-neutral-200/60 dark:border-white/10">
          <div>
            <div className="text-sm text-neutral-600 dark:text-neutral-400">Project</div>
            <h2 className="text-xl font-semibold">{project?.name}</h2>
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
            <KPI label="Open" value={project?.tickets.open ?? "-"} />
            <KPI label="Critical" value={project?.tickets.critical ?? "-"} />
            <KPI label="Aging" value={project?.tickets.aging ?? "-"} />
            <KPI label="SLA Breaches" value={project?.tickets.sla ?? "-"} />
            <KPI label="PR Waiting" value={project?.pr.waiting ?? "-"} />
            <KPI label="PR P95 (h)" value={project?.pr.p95h ?? "-"} />
            <KPI label="Overdue" value={project ? project.milestones.filter(m => m.status === "Overdue").length : "-"} />
            <KPI label="ETA" value={project ? new Date(project.eta).toLocaleDateString() : "-"} />
          </div>

          {/* Milestones */}
          <div className="rounded-xl border border-neutral-200/60 bg-white/70 text-neutral-900 overflow-hidden dark:border-white/10 dark:bg-white/5 dark:text-neutral-100">
            <div className="px-3 py-2 border-b border-neutral-200/60 dark:border-white/10 text-sm font-medium">
              Milestones
            </div>
            <ul className="divide-y divide-white/10">
              {project?.milestones
                .slice()
                .sort((a, b) => {
                  const rank = (s: string) => (s === "Overdue" ? 0 : s === "Upcoming" ? 1 : 2);
                  const r = rank(a.status) - rank(b.status);
                  return r !== 0 ? r : new Date(a.due).getTime() - new Date(b.due).getTime();
                })
                .map(m => {
                  const daysLate = Math.max(0, Math.ceil((Date.now() - new Date(m.due).getTime()) / (1000 * 60 * 60 * 24)));
                  const badge =
                    m.status === "Overdue"
                      ? <span className="ml-2 rounded-full border border-red-400/30 bg-red-600/15 text-red-500 dark:text-red-300 px-2 py-0.5 text-xs">Overdue {daysLate}d</span>
                      : m.status === "Upcoming"
                      ? <span className="ml-2 rounded-full border border-amber-400/30 bg-amber-600/15 text-amber-500 dark:text-amber-300 px-2 py-0.5 text-xs">Upcoming</span>
                      : <span className="ml-2 rounded-full border border-emerald-400/30 bg-emerald-600/15 text-emerald-500 dark:text-emerald-300 px-2 py-0.5 text-xs">Done</span>;
                  return (
                    <li key={m.id} className="px-3 py-2">
                      <div className="flex items-center justify-between">
                        <div className="font-medium">{m.title}{badge}</div>
                        <div className="text-sm opacity-75">{new Date(m.due).toLocaleDateString()}</div>
                      </div>
                    </li>
                  );
                })}
            </ul>
          </div>

          {/* Risk drivers */}
          <div className="rounded-xl border border-neutral-200/60 bg-white/70 p-3 text-neutral-900 dark:border-white/10 dark:bg-white/5 dark:text-neutral-100">
            <div className="text-sm font-medium mb-2">Risk Drivers</div>
            {project ? <RiskDrivers p={project} /> : null}
          </div>

          {/* AI Summary (mock) */}
          <div className="rounded-xl border border-neutral-200/60 bg-white/70 p-3 text-neutral-900 dark:border-white/10 dark:bg-white/5 dark:text-neutral-100">
            <div className="text-sm font-medium mb-2">AI Project Brief</div>
            {project ? <AISummary p={project} /> : null}
          </div>

          {/* Quick actions */}
          <div className="flex gap-2">
            <button
              onClick={() => project && router.push(`/tickets?project=${encodeURIComponent(project.name)}`)}
              className="px-3 py-2 rounded-lg border border-neutral-300/70 bg-white/70 text-neutral-900 hover:bg-white
                         dark:border-white/15 dark:bg-white/10 dark:text-neutral-100 dark:hover:bg-white/15 text-sm"
            >
              View tickets
            </button>
            <button
              onClick={() => alert("Mock: Pinged reviewers of 2 oldest PRs")}
              className="px-3 py-2 rounded-lg border border-neutral-300/70 bg-white/70 text-neutral-900 hover:bg-white
                         dark:border-white/15 dark:bg-white/10 dark:text-neutral-100 dark:hover:bg-white/15 text-sm"
            >
              Ping reviewers (mock)
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
