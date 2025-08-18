// lib/mockTeams.tsx
import type { Team, Member, TeamMetrics } from "@/app/types/team";

function avgLoadIndex(members: Member[]): number {
  const total = members.reduce((acc, m) => acc + (m.metrics.loadIndex || 0), 0);
  return members.length ? total / members.length : 0;
}

type TeamWithoutRisk = Omit<Team, "metrics"> & { metrics: Omit<TeamMetrics, "riskScore"> };

function computeRiskScore(team: TeamWithoutRisk): number {
  const { slaBreaches, aging, prP95 } = team.metrics;
  const avgLoad = avgLoadIndex(team.members);
  let score = 0;
  score += slaBreaches * 2;
  score += aging;
  if (prP95 > 24) score += 1;
  if (avgLoad > 6) score += 2;
  return score;
}

export const TEAMS: Team[] = (() => {
  // The key fix is the parentheses on the element type:
  const data: TeamWithoutRisk[] = [
    {
      id: "team-platform",
      name: "Platform",
      capacity: 5,
      members: [
        { id: "meera", name: "Meera", metrics: { assigned: 8, critical: 2, aging: 1, prWaiting: 1, loadIndex: 10 } },
        { id: "alex", name: "Alex", metrics: { assigned: 5, critical: 0, aging: 1, prWaiting: 0, loadIndex: 4 } },
      ],
      metrics: { open: 28, critical: 4, slaBreaches: 2, aging: 3, prWaiting: 6, prP95: 20, incidents7d: 1 },
    },
    {
      id: "team-infra",
      name: "Infra",
      capacity: 4,
      members: [
        { id: "jamal", name: "Jamal", metrics: { assigned: 6, critical: 1, aging: 1, prWaiting: 1, loadIndex: 7 } },
        { id: "priya", name: "Priya", metrics: { assigned: 7, critical: 0, aging: 0, prWaiting: 1, loadIndex: 5 } },
      ],
      metrics: { open: 22, critical: 2, slaBreaches: 0, aging: 2, prWaiting: 4, prP95: 18, incidents7d: 0 },
    },
    {
      id: "team-app",
      name: "App",
      capacity: 6,
      members: [
        { id: "li", name: "Li", metrics: { assigned: 9, critical: 1, aging: 2, prWaiting: 2, loadIndex: 8 } },
        { id: "alex-app", name: "Alex G.", metrics: { assigned: 5, critical: 0, aging: 0, prWaiting: 1, loadIndex: 4 } },
      ],
      metrics: { open: 40, critical: 3, slaBreaches: 1, aging: 3, prWaiting: 5, prP95: 26, incidents7d: 1 },
    },
    {
      id: "team-security",
      name: "Security",
      capacity: 3,
      members: [
        { id: "alice-sec", name: "Alice", metrics: { assigned: 12, critical: 4, aging: 3, prWaiting: 2, loadIndex: 14 } },
        { id: "meera-sec", name: "Meera S.", metrics: { assigned: 6, critical: 1, aging: 0, prWaiting: 0, loadIndex: 7 } },
      ],
      metrics: { open: 23, critical: 5, slaBreaches: 2, aging: 4, prWaiting: 8, prP95: 48, incidents7d: 1 },
    },
  ];

  // Attach riskScore and return as Team[]
  return data.map((t) => ({
    ...t,
    metrics: { ...t.metrics, riskScore: computeRiskScore(t) },
  }));
})();

export function teamsKPIs(teams: Team[]) {
  const totals = teams.reduce(
    (acc, t) => {
      acc.teams += 1;
      acc.open += t.metrics.open;
      acc.sla += t.metrics.slaBreaches;
      acc.aging += t.metrics.aging;
      acc.prP95 = Math.max(acc.prP95, t.metrics.prP95);
      return acc;
    },
    { teams: 0, open: 0, sla: 0, aging: 0, prP95: 0 }
  );
  return totals;
}

export function getTeamById(id: string): Team | undefined {
  return TEAMS.find((t) => t.id === id);
}
