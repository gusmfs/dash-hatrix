import { AgentPageTemplate } from "@/components/agents/agent-page-template";
import { getAgentLogs, getAgentMetrics } from "@/lib/queries/agent-logs";

export default async function DiagnoserPage() {
  const [metrics, logs] = await Promise.all([
    getAgentMetrics("diagnoser"),
    getAgentLogs("diagnoser", 20),
  ]);

  return (
    <AgentPageTemplate
      agent="diagnoser"
      title="Diagnoser"
      description="Diagnóstico automatizado de negócios detectados pelo Scout"
      metrics={metrics}
      logs={logs}
    />
  );
}
