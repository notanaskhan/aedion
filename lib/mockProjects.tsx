import type { Project, ProjectStatus } from "@/app/types/project";

// RAG rules (must stay aligned with PRD)
function computeStatus(p: Project): ProjectStatus {
  const hasOverdue = p.milestones.some(m => m.status === "Overdue");
  if (hasOverdue || p.tickets.critical >= 3 || p.tickets.sla >= 2 || p.pr.p95h > 48) return "Red";
  if (p.tickets.aging >= 3 || p.pr.p95h > 24 || etaSlipDays(p) > 7) return "Amber";
  return "Green";
}

function etaSlipDays(p: Project): number {
  // Mock “slip”: if any overdue milestone, pretend slip equals overdue days of the latest one
  const overdue = p.milestones
    .filter(m => m.status === "Overdue")
    .map(m => Math.ceil((Date.now() - new Date(m.due).getTime()) / (1000 * 60 * 60 * 24)));
  return overdue.length ? Math.max(...overdue) : 0;
}

function computeRisk(p: Omit<Project, "status" | "riskScore">): Project {
  const base: Project = { ...p, status: "Green", riskScore: 0 };
  let score = 0;
  const overdueCount = base.milestones.filter(m => m.status === "Overdue").length;
  score += overdueCount * 2;
  score += Math.min(3, base.tickets.aging); // cap +3
  if (base.tickets.critical >= 3) score += 2;
  if (base.pr.p95h > 24) score += 1;
  if (base.pr.p95h > 48) score += 1;
  if (etaSlipDays(base) > 7) score += 1;

  base.riskScore = score;
  base.status = computeStatus(base);
  return base;
}

const daysFromNow = (days: number) =>
  new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString();
const daysAgo = (days: number) =>
  new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();

export const PROJECTS: Project[] = [
  computeRisk({
    id: "proj-orion",
    name: "Orion",
    owner: "Platform",
    tickets: { open: 38, critical: 3, aging: 4, sla: 1 },
    pr: { waiting: 7, p95h: 36 },
    milestones: [
      { id: "m1", title: "Auth rollout", due: daysAgo(3), status: "Overdue" },
      { id: "m2", title: "API v2 GA", due: daysFromNow(10), status: "Upcoming" },
    ],
    eta: daysFromNow(18),
    url: "https://jira.example.com/projects/ORION",
  }),
  computeRisk({
    id: "proj-nova",
    name: "Nova",
    owner: "App",
    tickets: { open: 22, critical: 1, aging: 1, sla: 0 },
    pr: { waiting: 3, p95h: 12 },
    milestones: [
      { id: "m1", title: "Mobile SSO", due: daysFromNow(5), status: "Upcoming" },
      { id: "m2", title: "Beta feedback", due: daysFromNow(14), status: "Upcoming" },
    ],
    eta: daysFromNow(21),
    url: "https://jira.example.com/projects/NOVA",
  }),
  computeRisk({
    id: "proj-atlas",
    name: "Atlas",
    owner: "Infra",
    tickets: { open: 44, critical: 2, aging: 3, sla: 1 },
    pr: { waiting: 6, p95h: 28 },
    milestones: [
      { id: "m1", title: "DB Sharding", due: daysFromNow(2), status: "Upcoming" },
      { id: "m2", title: "Failover DR", due: daysFromNow(9), status: "Upcoming" },
    ],
    eta: daysFromNow(28),
    url: "https://jira.example.com/projects/ATLAS",
  }),
  computeRisk({
    id: "proj-zephyr",
    name: "Zephyr",
    owner: "Security",
    tickets: { open: 19, critical: 0, aging: 1, sla: 0 },
    pr: { waiting: 4, p95h: 20 },
    milestones: [
      { id: "m1", title: "Secrets rotation", due: daysFromNow(3), status: "Upcoming" },
      { id: "m2", title: "SOC2 controls", due: daysFromNow(30), status: "Upcoming" },
    ],
    eta: daysFromNow(35),
    url: "https://jira.example.com/projects/ZEPHYR",
  }),
  computeRisk({
    id: "proj-mercury",
    name: "Mercury",
    owner: "Platform",
    tickets: { open: 27, critical: 0, aging: 0, sla: 0 },
    pr: { waiting: 1, p95h: 8 },
    milestones: [
      { id: "m1", title: "Telemetry v2", due: daysAgo(1), status: "Overdue" },
      { id: "m2", title: "Dashboards", due: daysFromNow(7), status: "Upcoming" },
    ],
    eta: daysFromNow(16),
    url: "https://jira.example.com/projects/MERCURY",
  }),
  computeRisk({
    id: "proj-aegis",
    name: "Aegis",
    owner: "Security",
    tickets: { open: 33, critical: 2, aging: 2, sla: 1 },
    pr: { waiting: 9, p95h: 50 },
    milestones: [
      { id: "m1", title: "Zero Trust MVP", due: daysAgo(2), status: "Overdue" },
      { id: "m2", title: "Phase 2 rollout", due: daysFromNow(20), status: "Upcoming" },
    ],
    eta: daysFromNow(26),
    url: "https://jira.example.com/projects/AEGIS",
  }),
];
