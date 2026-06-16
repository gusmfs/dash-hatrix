import { AgentPageTemplate } from "@/components/agents/agent-page-template";
import { getAgentLogs, getAgentMetrics } from "@/lib/queries/agent-logs";

export default async function PitcherPage() {
  const [metrics, logs] = await Promise.all([
    getAgentMetrics("pitcher"),
    getAgentLogs("pitcher", 20),
  ]);

  return (
    <AgentPageTemplate
      agent="pitcher"
      title="Pitcher"
      description="Envio de mensagens e monitoramento de respostas"
      metrics={metrics}
      logs={logs}
    />
  );
}
