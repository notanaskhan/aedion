/*"use client";

import React from "react";
import KpiRow from "@/components/tickets/KpiRow";
import { MOCK_TICKETS } from "@/lib/mockTickets";

export default function OverviewPage() {
  // For now, reuse ticket KPIs to keep it simple and useful.
  return (
    <div className="p-3 md:p-6 space-y-6">
      <div className="space-y-1">
        <h1 className="text-xl md:text-2xl font-semibold">Overview</h1>
        <p className="text-sm text-muted-foreground">
          Quick health snapshot across tickets. (We can add PRs, incidents, and projects later.)
        </p>
      </div>
      <KpiRow tickets={MOCK_TICKETS} />
      
    </div>
  );
}
*/
"use client";

"use client";

"use client";

"use client";

import * as React from "react";
import ProjectKpiRow from "@/components/projects/ProjectKpiRow";
import AtRiskProjectsPanel from "@/components/overview/AtRiskProjectsPanel";
import AtRiskTeamsPanel from "@/components/overview/AtRiskTeamsPanel";
import DailyDigest from "@/components/overview/DailyDigest";

import { PROJECTS } from "@/lib/mockProjects";
import { TEAMS } from "@/lib/mockTeams";

const OverviewPage: React.FC = () => {
  return (
    <div className="p-3 md:p-6 space-y-5">
      {/* Portfolio KPIs */}
      <ProjectKpiRow projects={PROJECTS} />

      {/* Risk panels */}
      {/*<div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <AtRiskProjectsPanel projects={PROJECTS} />
        <AtRiskTeamsPanel teams={TEAMS} />
      </div>
        */}
      {/* Animated Daily Digest */}
      <DailyDigest projects={PROJECTS} teams={TEAMS} />
    </div>
  );
};

export default OverviewPage;
