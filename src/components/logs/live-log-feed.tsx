"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { StatusPill } from "@/components/ui/status-pill";
import { Button } from "@/components/ui/button";
import { Pause, Play, Filter } from "lucide-react";
import type { AgentLog } from "@/types";

export function LiveLogFeed({ initialLogs }: { initialLogs: AgentLog[] }) {
  const [logs, setLogs] = useState<AgentLog[]>(initialLogs);
  const [paused, setPaused] = useState(false);
  const [filter, setFilter] = useState<string>("");

  useEffect(() => {
    if (paused) return;
    const supabase = createClient();
    const channel = supabase
      .channel("agent_logs_realtime")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "agent_logs" },
        (payload) => {
          setLogs((prev) => [payload.new as AgentLog, ...prev.slice(0, 99)]);
        }
      )
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [paused]);

  const filtered = filter
    ? logs.filter((l) => l.agent === filter || l.status === filter || l.message.toLowerCase().includes(filter.toLowerCase()))
    : logs;

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 flex-1">
          <Filter className="h-4 w-4 text-[--muted-foreground]" />
          <input
            className="flex-1 bg-[--card] border border-[--border] rounded-md px-3 py-1.5 text-sm text-white placeholder-[--muted-foreground] outline-none focus:border-orange-500"
            placeholder="Filtrar por agente, status ou mensagem..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setPaused((p) => !p)}
          className="border-[--border] text-[--muted-foreground]"
        >
          {paused ? <><Play className="h-4 w-4 mr-1" /> Retomar</> : <><Pause className="h-4 w-4 mr-1" /> Pausar</>}
        </Button>
      </div>
      <div className="rounded-lg border border-[--border] divide-y divide-[--border] max-h-[calc(100vh-280px)] overflow-y-auto">
        {filtered.map((log) => (
          <div key={log.id} className="flex items-start gap-3 p-3 font-mono text-xs">
            <time className="text-[--muted-foreground] shrink-0 w-32">
              {new Date(log.created_at).toLocaleTimeString("pt-BR")}
            </time>
            <span className="text-orange-400 shrink-0 w-20">{log.agent}</span>
            <StatusPill status={log.status} />
            <span className="text-white break-all">{log.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
