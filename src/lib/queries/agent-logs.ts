import { createClient } from "@/lib/supabase/server";
import type { AgentLog, AgentMetrics, AgentName } from "@/types";

export async function getAgentLogs(agent?: AgentName, limit = 50) {
  const supabase = await createClient();
  let query = supabase
    .from("agent_logs")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(limit);
  if (agent) query = query.eq("agent", agent);
  const { data, error } = await query;
  if (error) throw error;
  return data as AgentLog[];
}

export async function getAgentMetrics(agent: AgentName): Promise<AgentMetrics> {
  const logs = await getAgentLogs(agent, 100);
  const successes = logs.filter((l) => l.status === "success").length;
  const last = logs[0];

  return {
    agent,
    totalRuns: logs.length,
    successRate: logs.length > 0 ? Math.round((successes / logs.length) * 100) : 0,
    lastRunAt: last?.created_at,
    lastRunStatus: last?.status,
  };
}
