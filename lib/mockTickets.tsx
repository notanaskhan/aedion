import { Ticket } from "@/app/types/ticket";

export const MOCK_TEAMS = ["Platform", "Infra", "App", "Security"];
export const MOCK_ASSIGNEES = ["Meera", "Jamal", "Li", "Priya", "Alex"];

export const MOCK_TICKETS: Ticket[] = [
  {
    id: "ABC-123",
    title: "Payment service timeout under load",
    severity: "Critical",
    status: "Blocked",
    assignee: "Meera",
    team: "Platform",
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(), // 3d ago
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 12).toISOString(),
    slaBreached: true,
    url: "https://jira.example.com/browse/ABC-123",
  },
  {
    id: "ABC-124",
    title: "Update Terraform providers",
    severity: "Medium",
    status: "In Progress",
    assignee: "Jamal",
    team: "Infra",
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(), // 4h ago
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 6).toISOString(),
    slaBreached: false,
    url: "https://jira.example.com/browse/ABC-124",
  },
  {
    id: "ABC-125",
    title: "OAuth callback bug on mobile",
    severity: "High",
    status: "Open",
    assignee: "Li",
    team: "App",
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10).toISOString(), // 10d
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 11).toISOString(),
    slaBreached: false,
    url: "https://jira.example.com/browse/ABC-125",
  },
  {
    id: "ABC-126",
    title: "Rotate credentials for staging cluster",
    severity: "Low",
    status: "Open",
    assignee: "Priya",
    team: "Security",
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 20).toISOString(), // 20h
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
    slaBreached: false,
    url: "https://jira.example.com/browse/ABC-126",
  },
  {
    id: "ABC-127",
    title: "Refactor auth guard in frontend",
    severity: "Medium",
    status: "In Progress",
    assignee: "Alex",
    team: "App",
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(), // 3d
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
    slaBreached: false,
    url: "https://jira.example.com/browse/ABC-127",
  },
  {
    id: "ABC-128",
    title: "DB index tuning for orders table",
    severity: "High",
    status: "Open",
    assignee: "Meera",
    team: "Platform",
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 9).toISOString(), // 9d
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10).toISOString(),
    slaBreached: true,
    url: "https://jira.example.com/browse/ABC-128",
  },
];
