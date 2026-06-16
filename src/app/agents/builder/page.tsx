import { AgentPageTemplate } from "@/components/agents/agent-page-template";
import { getAgentLogs, getAgentMetrics } from "@/lib/queries/agent-logs";

export default async function BuilderPage() {
  const [metrics, logs] = await Promise.all([
    getAgentMetrics("builder"),
    getAgentLogs("builder", 20),
  ]);

  return (
    <AgentPageTemplate
      agent="builder"
      title="Builder"
      description="Geração de propostas personalizadas por canal"
      metrics={metrics}
      logs={logs}
    />
  );
}
