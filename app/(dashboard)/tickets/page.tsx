"use client";

import React from "react";
import { useSearchParams } from "next/navigation";

import KpiRow from "@/components/tickets/KpiRow";
import FilterBar from "@/components/tickets/FilterBar";
import type { TicketFilters } from "@/components/tickets/FilterBar";
import TicketsTable from "@/components/tickets/TicketsTable";

import type { Ticket } from "@/app/types/ticket";
import { MOCK_TICKETS, MOCK_ASSIGNEES } from "@/lib/mockTickets";

export default function TicketsPage() {
  const [tickets, setTickets] = React.useState<Ticket[]>(MOCK_TICKETS);

  const [filters, setFilters] = React.useState<TicketFilters>({
    query: "",
    status: "All",
    severity: "All",
    team: "All",
    assignee: "All",
  });

  // Read ?project= from the URL to constrain results to a project (e.g., from Projects drawer deep-link)
  const searchParams = useSearchParams();
  const projectParam = searchParams.get("project");

  const filtered = React.useMemo(() => {
    const q = filters.query.trim().toLowerCase();

    return tickets.filter((t) => {
      const matchQuery =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.id.toLowerCase().includes(q);

      const matchStatus =
        filters.status === "All" || t.status === filters.status;

      const matchSeverity =
        filters.severity === "All" || t.severity === filters.severity;

      const matchTeam = filters.team === "All" || t.team === filters.team;

      const matchAssignee =
        filters.assignee === "All" || t.assignee === filters.assignee;

      // NEW: honor ?project= if present
      const matchProject =
        !projectParam ||
        (t.project &&
          t.project.toLowerCase() === projectParam.toLowerCase());

      return (
        matchQuery &&
        matchStatus &&
        matchSeverity &&
        matchTeam &&
        matchAssignee &&
        matchProject
      );
    });
  }, [tickets, filters, projectParam]);

  const handleAssign = React.useCallback(
    (ticketId: string, assignee: string) => {
      setTickets((prev) =>
        prev.map((t) => (t.id === ticketId ? { ...t, assignee } : t))
      );
    },
    []
  );

  return (
    <div className="p-3 md:p-6 space-y-6">

      <KpiRow tickets={filtered} />

      <FilterBar value={filters} onChange={setFilters} />

      <TicketsTable
        tickets={filtered}
        assignees={MOCK_ASSIGNEES}
        onAssign={handleAssign}
      />
    </div>
  );
}
