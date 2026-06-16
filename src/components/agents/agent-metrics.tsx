import { StatCard } from "@/components/ui/stat-card";
import { StatusPill } from "@/components/ui/status-pill";
import type { AgentMetrics as AgentMetricsType } from "@/types";

export function AgentMetrics({ metrics }: { metrics: AgentMetricsType }) {
  const lastRun = metrics.lastRunAt
    ? new Date(metrics.lastRunAt).toLocaleString("pt-BR")
    : "Nunca";

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      <StatCard label="Execuções totais" value={metrics.totalRuns} />
      <StatCard
        label="Taxa de sucesso"
        value={`${metrics.successRate}%`}
        accent={metrics.successRate < 80}
      />
      <StatCard label="Último run" value={lastRun} />
      <div className="rounded-lg border border-[--border] bg-[--card] p-4">
        <p className="text-xs text-[--muted-foreground] uppercase tracking-wide">Status</p>
        <div className="mt-2">
          {metrics.lastRunStatus ? (
            <StatusPill status={metrics.lastRunStatus} />
          ) : (
            <span className="text-sm text-[--muted-foreground]">—</span>
          )}
        </div>
      </div>
    </div>
  );
}
