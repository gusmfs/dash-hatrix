import { cn } from "@/lib/utils";
import type { LeadStatus, LogStatus, JobStatus } from "@/types";

type Status = LeadStatus | LogStatus | JobStatus | string;

const COLORS: Record<string, string> = {
  // Lead statuses
  prospectado: "bg-blue-500/15 text-blue-400",
  diagnosticado: "bg-purple-500/15 text-purple-400",
  proposta_enviada: "bg-yellow-500/15 text-yellow-400",
  respondido: "bg-orange-500/15 text-orange-400",
  convertido: "bg-emerald-500/15 text-emerald-400",
  descartado: "bg-[--muted]/50 text-[--muted-foreground]",
  // Log statuses
  info: "bg-blue-500/15 text-blue-400",
  success: "bg-emerald-500/15 text-emerald-400",
  error: "bg-red-500/15 text-red-400",
  warning: "bg-yellow-500/15 text-yellow-400",
  // Job statuses
  pending: "bg-yellow-500/15 text-yellow-400",
  running: "bg-blue-500/15 text-blue-400",
  done: "bg-emerald-500/15 text-emerald-400",
  failed: "bg-red-500/15 text-red-400",
};

const LABELS: Record<string, string> = {
  prospectado: "Prospectado",
  diagnosticado: "Diagnosticado",
  proposta_enviada: "Proposta enviada",
  respondido: "Respondido",
  convertido: "Convertido",
  descartado: "Descartado",
};

export function StatusPill({ status }: { status: Status }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
        COLORS[status] ?? "bg-[--muted]/50 text-[--muted-foreground]"
      )}
    >
      {LABELS[status] ?? status}
    </span>
  );
}
