// src/components/Dashboard.tsx
"use client";

import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";
import KpiCard from "@/components/KpiCard";
import { AnimatedGridPattern } from "@/components/magicui/animated-grid-pattern";
import { ShimmerButton } from "@/components/magicui/shimmer-button";

export default function Dashboard() {
  return (
    <div className="relative flex h-dvh w-full overflow-hidden">
      <AnimatedGridPattern className="pointer-events-none absolute inset-0 opacity-30" />
      <Sidebar />
      <section className="relative z-10 flex min-w-0 flex-1 flex-col">
        <TopBar />
        <main className="p-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <KpiCard label="Open Tickets" value={128} />
            <KpiCard label="PR P95 Wait (hrs)" value={16.8} />
            <KpiCard label="Incidents (7d)" value={4} />
            <KpiCard label="Blockers >48h" value={7} />
          </div>

          <div className="flex gap-3">
            <ShimmerButton>Create ticket</ShimmerButton>
            <ShimmerButton>New project</ShimmerButton>
          </div>
        </main>
      </section>
    </div>
  );
}
