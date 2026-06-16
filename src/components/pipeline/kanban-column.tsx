import type { Lead, LeadStatus } from "@/types";
import { LeadCard } from "./lead-card";
import { EmptyState } from "@/components/ui/empty-state";
import { Inbox } from "lucide-react";

const COLUMN_LABELS: Record<LeadStatus, string> = {
  prospectado: "Prospectado",
  diagnosticado: "Diagnosticado",
  proposta_enviada: "Proposta enviada",
  respondido: "Respondido",
  convertido: "Convertido",
  descartado: "Descartado",
};

const COLUMN_ACCENT: Partial<Record<LeadStatus, string>> = {
  convertido: "border-t-emerald-500",
  respondido: "border-t-orange-500",
  descartado: "border-t-[--muted]",
};

interface KanbanColumnProps {
  status: LeadStatus;
  leads: Lead[];
}

export function KanbanColumn({ status, leads }: KanbanColumnProps) {
  return (
    <div
      className={`flex flex-col rounded-lg border border-[--border] border-t-2 bg-[--card] ${COLUMN_ACCENT[status] ?? "border-t-[--border]"}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2.5 border-b border-[--border]">
        <span className="text-xs font-semibold text-white">{COLUMN_LABELS[status]}</span>
        <span className="rounded-full bg-[--secondary] px-2 py-0.5 text-[10px] font-medium text-[--muted-foreground]">
          {leads.length}
        </span>
      </div>

      {/* Cards */}
      <div className="flex-1 overflow-y-auto p-2 space-y-2 min-h-[120px] max-h-[calc(100vh-280px)]">
        {leads.length === 0 ? (
          <EmptyState icon={Inbox} title="Nenhum lead" />
        ) : (
          leads.map((lead) => <LeadCard key={lead.id} lead={lead} />)
        )}
      </div>
    </div>
  );
}
