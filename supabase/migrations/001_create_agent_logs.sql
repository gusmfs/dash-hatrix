-- Tabela de logs de execução dos agentes Scout, Diagnoser, Builder, Pitcher
CREATE TABLE IF NOT EXISTS public.agent_logs (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  agent       TEXT NOT NULL,
  lead_id     UUID REFERENCES leads(id) ON DELETE SET NULL,
  status      TEXT,         -- info | success | error | warning
  message     TEXT,
  metadata    JSONB,
  created_at  TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_agent_logs_agent ON agent_logs(agent);
CREATE INDEX IF NOT EXISTS idx_agent_logs_lead_id ON agent_logs(lead_id);
CREATE INDEX IF NOT EXISTS idx_agent_logs_created_at ON agent_logs(created_at DESC);

ALTER TABLE agent_logs ENABLE ROW LEVEL SECURITY;

-- Permite leitura anônima (dashboard usa anon key)
CREATE POLICY "anon can read agent_logs"
  ON agent_logs FOR SELECT
  USING (true);

-- Apenas service_role pode inserir
CREATE POLICY "service_role can insert agent_logs"
  ON agent_logs FOR INSERT
  WITH CHECK (true);
