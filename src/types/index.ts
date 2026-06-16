export * from "./database";

// Tipos compostos e de UI

export interface LeadWithCampaigns {
  lead: import("./database").Lead;
  campaigns: import("./database").Campaign[];
  replies: import("./database").Reply[];
}

export interface AgentMetrics {
  agent: import("./database").AgentName;
  totalRuns: number;
  successRate: number;
  lastRunAt?: string;
  lastRunStatus?: import("./database").LogStatus;
}

export interface PipelineMetrics {
  leadsToday: number;
  responseRate: number;
  lastCycleAt?: string;
  nextCycleAt?: string;
  pendingJobs: number;
}

export interface ChannelMetrics {
  channel: import("./database").CampaignChannel;
  sent: number;
  opened: number;
  replied: number;
  openRate: number;
  replyRate: number;
}

export interface ServiceStatus {
  name: string;
  status: "online" | "offline" | "degraded" | "unknown";
  latencyMs?: number;
  lastCheckedAt: string;
}

export interface LeadFilters {
  status?: import("./database").LeadStatus;
  city?: string;
  niche?: string;
  minScore?: number;
  dateFrom?: string;
  dateTo?: string;
  search?: string;
}
