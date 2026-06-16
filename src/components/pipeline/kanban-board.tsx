import type { Lead, LeadStatus } from "@/types";
import { KanbanColumn } from "./kanban-column";

const COLUMNS: LeadStatus[] = [
  "prospectado",
  "diagnosticado",
  "proposta_enviada",
  "respondido",
  "convertido",
  "descartado",
];

export function KanbanBoard({ leadsByStatus }: { leadsByStatus: Record<string, Lead[]> }) {
  return (
    <div className="grid grid-cols-3 gap-4 xl:grid-cols-6">
      {COLUMNS.map((status) => (
        <KanbanColumn key={status} status={status} leads={leadsByStatus[status] ?? []} />
      ))}
    </div>
  );
}
