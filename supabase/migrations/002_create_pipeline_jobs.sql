-- Tabela de jobs do pipeline (trigger via dashboard → consome via agent-hatrix)
CREATE TABLE IF NOT EXISTS public.pipeline_jobs (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  status        TEXT DEFAULT 'pending',  -- pending | running | done | failed
  triggered_by  TEXT,
  result        JSONB,
  created_at    TIMESTAMPTZ DEFAULT now(),
  updated_at    TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_pipeline_jobs_status ON pipeline_jobs(status);
CREATE INDEX IF NOT EXISTS idx_pipeline_jobs_created_at ON pipeline_jobs(created_at DESC);

ALTER TABLE pipeline_jobs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "anon can read pipeline_jobs"
  ON pipeline_jobs FOR SELECT
  USING (true);

CREATE POLICY "anon can insert pipeline_jobs"
  ON pipeline_jobs FOR INSERT
  WITH CHECK (true);

CREATE POLICY "service_role can update pipeline_jobs"
  ON pipeline_jobs FOR UPDATE
  USING (true);
