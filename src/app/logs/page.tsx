import { getAgentLogs } from "@/lib/queries/agent-logs";
import { LiveLogFeed } from "@/components/logs/live-log-feed";

export default async function LogsPage() {
  const initialLogs = await getAgentLogs(undefined, 50);
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Logs ao vivo</h1>
        <p className="mt-0.5 text-sm text-[--muted-foreground]">Stream em tempo real dos agentes</p>
      </div>
      <LiveLogFeed initialLogs={initialLogs} />
    </div>
  );
}
