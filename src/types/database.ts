export type LeadStatus =
  | "prospectado"
  | "diagnosticado"
  | "proposta_enviada"
  | "respondido"
  | "convertido"
  | "descartado";

export type CampaignChannel = "whatsapp" | "email" | "instagram" | "sms";

export type AgentName = "scout" | "diagnoser" | "builder" | "pitcher" | "diagnose-manual";

export type LogStatus = "info" | "success" | "error" | "warning";

export type JobStatus = "pending" | "running" | "done" | "failed";

export interface Lead {
  id: string;
  name: string;
  url?: string;
  city?: string;
  niche?: string;
  score?: number;
  status: LeadStatus;
  channel?: CampaignChannel;
  diagnosis?: string;
  metadata?: Record<string, unknown>;
  created_at: string;
  updated_at?: string;
}

export interface Campaign {
  id: string;
  lead_id: string;
  channel: CampaignChannel;
  status: "sent" | "delivered" | "opened" | "replied" | "failed";
  subject?: string;
  body?: string;
  sent_at?: string;
  opened_at?: string;
  replied_at?: string;
  metadata?: Record<string, unknown>;
  created_at: string;
}

export interface Reply {
  id: string;
  lead_id: string;
  campaign_id?: string;
  channel: CampaignChannel;
  content: string;
  sentiment?: "positive" | "negative" | "neutral";
  is_hot_lead?: boolean;
  received_at: string;
  created_at: string;
}

export interface Alert {
  id: string;
  type: string;
  message: string;
  lead_id?: string;
  resolved: boolean;
  created_at: string;
}

export interface AgentLog {
  id: string;
  agent: AgentName;
  lead_id?: string;
  status: LogStatus;
  message: string;
  metadata?: Record<string, unknown>;
  created_at: string;
}

export interface PipelineJob {
  id: string;
  status: JobStatus;
  triggered_by?: string;
  result?: Record<string, unknown>;
  created_at: string;
  updated_at: string;
}

export interface SystemConfig {
  key: string;
  value: unknown;
  updated_at: string;
}
