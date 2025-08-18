export type TicketSeverity = "Critical" | "High" | "Medium" | "Low";
export type TicketStatus = "Open" | "In Progress" | "Blocked" | "Resolved" | "Closed";

export interface Ticket {
  id: string;
  title: string;
  severity: TicketSeverity;
  status: TicketStatus;
  assignee: string;   // display name
  team: string;       // e.g., "Platform", "Infra", "App", "Security"
  updatedAt: string;  // ISO date
  createdAt: string;  // ISO date
  slaBreached: boolean;
  url: string;    
  project?: string; // NEW (optional)    // link to Jira (mock for now)
}
