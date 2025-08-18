export type ProjectStatus = "Green" | "Amber" | "Red";

export interface ProjectMilestone {
  id: string;
  title: string;
  due: string; // ISO
  status: "Done" | "Upcoming" | "Overdue";
}

export interface Project {
  id: string;
  name: string;
  owner: string; // person or team
  status: ProjectStatus;
  riskScore: number; // 0..8 (for sorting)
  tickets: { open: number; critical: number; aging: number; sla: number };
  pr: { waiting: number; p95h: number };
  milestones: ProjectMilestone[];
  eta: string; // ISO
  url: string; // link to board/epic (mock)
}
