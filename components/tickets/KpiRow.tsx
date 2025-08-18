"use client";

import { NumberTicker } from "@/components/magicui/number-ticker";
import { Ticket } from "@/app/types/ticket";

type Props = {
  tickets: Ticket[];
  agingThresholdDays?: number; // default 7
};

export default function KpiRow({ tickets, agingThresholdDays = 7 }: Props) {
  const open = tickets.filter(t => t.status === "Open" || t.status === "In Progress" || t.status === "Blocked");
  const critical = open.filter(t => t.severity === "Critical");
  const slaBreaches = open.filter(t => t.slaBreached);
  const aging = open.filter(t => {
    const days = Math.floor((Date.now() - new Date(t.updatedAt).getTime()) / (1000 * 60 * 60 * 24));
    return days > agingThresholdDays;
  });

  const Card = ({ label, value, alert }: { label: string; value: number; alert?: boolean }) => (
    <div className="rounded-2xl border border-neutral-200/60 bg-white/70 p-4 text-neutral-900 backdrop-blur-md
                    dark:border-white/10 dark:bg-white/5 dark:text-neutral-100">
      <div className="text-xs text-neutral-600 dark:text-neutral-400">{label}</div>
      <div className="mt-1 text-3xl font-semibold flex items-baseline gap-2">
        <span className="leading-none"><NumberTicker value={value} /></span>
        {alert && value > 0 ? (
          <span className="text-[10px] px-2 py-0.5 rounded-full border border-red-400/30 bg-red-600/15 text-red-500 dark:text-red-300">
            attention
          </span>
        ) : null}
      </div>
    </div>
  );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      <Card label="Open Tickets" value={open.length} />
      <Card label="Critical Tickets" value={critical.length} alert />
      <Card label="SLA Breaches" value={slaBreaches.length} alert />
      <Card label={`Aging >${agingThresholdDays}d`} value={aging.length} alert />
    </div>
  );
}
