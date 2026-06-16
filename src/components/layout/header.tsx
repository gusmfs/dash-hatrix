import { getLatestJob } from "@/lib/queries/pipeline-jobs";
import { getAgentLogs } from "@/lib/queries/agent-logs";
import { cn } from "@/lib/utils";

async function SystemStatusBadge() {
  try {
    const [lastJob, recentLogs] = await Promise.all([
      getLatestJob(),
      getAgentLogs(undefined, 5),
    ]);

    const hasError = recentLogs.some((l) => l.status === "error");
    const isRunning = lastJob?.status === "running";

    const status = hasError ? "error" : isRunning ? "running" : "idle";
    const label = { error: "Erro detectado", running: "Executando", idle: "Operacional" }[status];
    const color = { error: "bg-red-500", running: "bg-yellow-500 animate-pulse", idle: "bg-emerald-500" }[status];

    return (
      <div className="flex items-center gap-2">
        <span className={cn("h-2 w-2 rounded-full", color)} />
        <span className="text-xs text-[--muted-foreground]">{label}</span>
      </div>
    );
  } catch {
    return (
      <div className="flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-[--muted-foreground]" />
        <span className="text-xs text-[--muted-foreground]">Sem conexão</span>
      </div>
    );
  }
}

export function Header() {
  return (
    <header className="flex h-14 items-center justify-between border-b border-[--border] bg-[--card] px-6">
      <div />
      <SystemStatusBadge />
    </header>
  );
}
