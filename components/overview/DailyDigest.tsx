"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { AnimatedList } from "@/components/magicui/animated-list";
import type { Project } from "@/app/types/project";
import type { Team } from "@/app/types/team";

type DigestItem =
  | { kind: "project"; id: string; name: string; summary: string; icon: string; color: string }
  | { kind: "team"; id: string; name: string; summary: string; icon: string; color: string };

function DigestCard({ item, onClick }: { item: DigestItem; onClick: () => void }) {
  return (
    <figure
      onClick={onClick}
      className={cn(
        "relative mx-auto min-h-fit w-full cursor-pointer overflow-hidden rounded-2xl p-4",
        "transition-all duration-200 ease-in-out hover:scale-[103%]",
        "bg-white [box-shadow:0_0_0_1px_rgba(0,0,0,.03),0_2px_4px_rgba(0,0,0,.05),0_12px_24px_rgba(0,0,0,.05)]",
        "transform-gpu dark:bg-transparent dark:backdrop-blur-md dark:[border:1px_solid_rgba(255,255,255,.1)] dark:[box-shadow:0_-20px_80px_-20px_#ffffff1f_inset]"
      )}
    >
      <div className="flex flex-row items-center gap-3">
        <div
          className="flex size-10 items-center justify-center rounded-2xl"
          style={{ backgroundColor: (item as any).color }}
        >
          <span className="text-lg">{(item as any).icon}</span>
        </div>
        <div className="flex flex-col overflow-hidden">
          <figcaption className="flex flex-row items-center whitespace-pre text-lg font-medium dark:text-white">
            <span className="truncate text-sm sm:text-lg">{item.name}</span>
            <span className="mx-1">·</span>
            <span className="text-xs text-gray-500">{item.kind === "project" ? "Project" : "Team"}</span>
          </figcaption>
          <p className="text-sm font-normal dark:text-white/60 truncate">{item.summary}</p>
        </div>
      </div>
    </figure>
  );
}

export default function DailyDigest({ projects, teams }: { projects: Project[]; teams: Team[] }) {
  const router = useRouter();

  // Build digest from top-risk items (mix projects + teams, prefer higher risk first)
  const items = React.useMemo(() => {
    const proj = [...projects]
      .sort((a, b) => b.riskScore - a.riskScore)
      .slice(0, 4)
      .map<DigestItem>((p) => {
        const overdue = p.milestones.filter((m) => m.status === "Overdue").length;
        const summaryParts = [];
        if (overdue) summaryParts.push(`${overdue} overdue`);
        if (p.tickets.critical) summaryParts.push(`${p.tickets.critical} critical`);
        if (p.tickets.aging) summaryParts.push(`${p.tickets.aging} aging`);
        if (p.pr.p95h > 24) summaryParts.push(`PR P95 ${p.pr.p95h}h`);
        const summary =
          summaryParts.length > 0
            ? `${p.status === "Red" ? "Likely slip" : "Monitor"}: ${summaryParts.join(", ")}.`
            : "On track; monitor PRs.";
        return {
          kind: "project",
          id: p.id,
          name: p.name,
          summary,
          icon: p.status === "Red" ? "🧯" : p.status === "Amber" ? "⏳" : "✅",
          color: p.status === "Red" ? "#FF3D71" : p.status === "Amber" ? "#FFB800" : "#00C9A7",
        };
      });

    const team = [...teams]
      .sort((a, b) => b.metrics.riskScore - a.metrics.riskScore)
      .slice(0, 3)
      .map<DigestItem>((t) => {
        const s = t.metrics;
        const summaryParts = [];
        if (s.slaBreaches) summaryParts.push(`${s.slaBreaches} SLA`);
        if (s.aging) summaryParts.push(`${s.aging} aging`);
        if (s.prP95 > 24) summaryParts.push(`PR P95 ${s.prP95}h`);
        const summary = summaryParts.length ? `Attention: ${summaryParts.join(", ")}.` : "Looks healthy.";
        return {
          kind: "team",
          id: t.id,
          name: t.name,
          summary,
          icon: s.riskScore >= 5 ? "🚨" : s.riskScore >= 3 ? "⚠️" : "🟢",
          color: s.riskScore >= 5 ? "#FF3D71" : s.riskScore >= 3 ? "#FFB800" : "#00C9A7",
        };
      });

    // Interleave top items: project, team, project, team...
    const merged: DigestItem[] = [];
    for (let i = 0; i < Math.max(proj.length, team.length); i++) {
      if (proj[i]) merged.push(proj[i]);
      if (team[i]) merged.push(team[i]);
    }
    return merged.slice(0, 6);
  }, [projects, teams]);

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-neutral-200/60 bg-white/70 p-4 text-neutral-900 backdrop-blur-md
                      dark:border-white/10 dark:bg-white/5 dark:text-neutral-100">
        <div className="text-sm font-medium mb-2">Daily Risk Digest</div>
        <div className="text-sm text-neutral-600 dark:text-neutral-400">All clear. Monitor PR queues today.</div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-neutral-200/60 bg-white/70 p-2 text-neutral-900 backdrop-blur-md
                    dark:border-white/10 dark:bg-white/5 dark:text-neutral-100">
      <div className="px-2 pt-2 pb-1 text-sm font-medium">Daily Risk Digest</div>
      <div className="relative flex h-[420px] w-full flex-col overflow-hidden p-2">
        <AnimatedList>
          {items.map((item, idx) => (
            <DigestCard
              key={`${item.kind}-${item.id}-${idx}`}
              item={item}
              onClick={() =>
                item.kind === "project"
                  ? router.push(`/projects?open=${encodeURIComponent(item.id)}`)
                  : router.push(`/teams?open=${encodeURIComponent(item.id)}`)
              }
            />
          ))}
        </AnimatedList>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/5 bg-gradient-to-t from-background" />
      </div>
    </div>
  );
}
