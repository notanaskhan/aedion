"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import { TEAMS, getTeamById } from "@/lib/mockTeams";
import TeamKpiRow from "@/components/teams/TeamKpiRow";
import TeamsTable from "@/components/teams/TeamsTable";
import TeamDrawer from "@/components/teams/TeamDrawer";

export default function TeamsPage() {
  const [sortBy, setSortBy] = React.useState<"risk" | "sla" | "critical" | "pr">("risk");
  const [selected, setSelected] = React.useState<string | null>(null);

  const searchParams = useSearchParams();
  React.useEffect(() => {
    const id = searchParams.get("open");
    if (id && getTeamById(id)) {
      setSelected(id);
    }
  }, [searchParams]);

  const open = selected !== null;
  const team = selected ? getTeamById(selected) ?? null : null;

  return (
    <div className="p-3 md:p-6 space-y-6">
      <TeamKpiRow teams={TEAMS} />

      <TeamsTable
        teams={TEAMS}
        sortBy={sortBy}
        onSortChange={setSortBy}
        onSelect={(id) => setSelected(id)}
      />

      <TeamDrawer
        team={team}
        open={open}
        onClose={() => setSelected(null)}
      />
    </div>
  );
}
