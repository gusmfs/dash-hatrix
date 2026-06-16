import { StatusPill } from "@/components/ui/status-pill";
import { EmptyState } from "@/components/ui/empty-state";
import { ScrollText } from "lucide-react";
import type { AgentLog } from "@/types";

export function AgentLogList({ logs }: { logs: AgentLog[] }) {
  if (logs.length === 0) {
    return <EmptyState icon={ScrollText} title="Nenhum log encontrado" />;
  }

  return (
    <div className="rounded-lg border border-[--border] divide-y divide-[--border]">
      {logs.map((log) => (
        <div key={log.id} className="flex items-start gap-3 p-3">
          <StatusPill status={log.status} />
          <div className="flex-1 min-w-0">
            <p className="text-sm text-white break-words">{log.message}</p>
            {log.lead_id && (
              <p className="text-[11px] text-[--muted-foreground] mt-0.5">
                Lead: {log.lead_id}
              </p>
            )}
          </div>
          <time className="text-[11px] text-[--muted-foreground] shrink-0">
            {new Date(log.created_at).toLocaleString("pt-BR")}
          </time>
        </div>
      ))}
    </div>
  );
}
