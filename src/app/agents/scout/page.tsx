import { AgentPageTemplate } from "@/components/agents/agent-page-template";
import { getAgentLogs, getAgentMetrics } from "@/lib/queries/agent-logs";

export default async function ScoutPage() {
  const [metrics, logs] = await Promise.all([
    getAgentMetrics("scout"),
    getAgentLogs("scout", 20),
  ]);

  return (
    <AgentPageTemplate
      agent="scout"
      title="Scout"
      description="Prospecção automática de leads por nicho e cidade"
      metrics={metrics}
      logs={logs}
    />
  );
}
