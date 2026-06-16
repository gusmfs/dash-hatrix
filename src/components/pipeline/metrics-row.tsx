import { StatCard } from "@/components/ui/stat-card";
import type { PipelineMetrics } from "@/types";

export function MetricsRow({ metrics }: { metrics: PipelineMetrics }) {
  const { leadsToday, responseRate, lastCycleAt, pendingJobs } = metrics;

  const lastCycle = lastCycleAt
    ? new Date(lastCycleAt).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })
    : "—";

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      <StatCard label="Leads hoje" value={leadsToday} accent />
      <StatCard
        label="Taxa de resposta"
        value={`${responseRate}%`}
        sub={responseRate < 12 ? "⚠ Abaixo do target" : "Dentro do target"}
        accent={responseRate < 12}
      />
      <StatCard label="Último ciclo" value={lastCycle} />
      <StatCard
        label="Jobs pendentes"
        value={pendingJobs}
        sub={pendingJobs > 0 ? "Aguardando agente" : "Fila vazia"}
      />
    </div>
  );
}
