import { AgentMetrics } from "./agent-metrics";
import { AgentLogList } from "./agent-log-list";
import { AgentRunButton } from "./agent-run-button";
import type { AgentMetrics as AgentMetricsType, AgentLog, AgentName } from "@/types";

interface AgentPageTemplateProps {
  agent: AgentName;
  title: string;
  description: string;
  metrics: AgentMetricsType;
  logs: AgentLog[];
}

export function AgentPageTemplate({
  agent,
  title,
  description,
  metrics,
  logs,
}: AgentPageTemplateProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">{title}</h1>
          <p className="mt-0.5 text-sm text-[--muted-foreground]">{description}</p>
        </div>
        <AgentRunButton agent={agent} />
      </div>

      <AgentMetrics metrics={metrics} />

      <div>
        <h2 className="text-sm font-semibold text-white mb-3">Histórico de execuções</h2>
        <AgentLogList logs={logs} />
      </div>
    </div>
  );
}
