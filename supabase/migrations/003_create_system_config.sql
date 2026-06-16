-- Configurações globais do sistema (ex: pause global)
CREATE TABLE IF NOT EXISTS public.system_config (
  key    TEXT PRIMARY KEY,
  value  JSONB,
  updated_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE system_config ENABLE ROW LEVEL SECURITY;

CREATE POLICY "anon can read system_config"
  ON system_config FOR SELECT
  USING (true);

CREATE POLICY "anon can upsert system_config"
  ON system_config FOR ALL
  USING (true);

-- Seed: pause global desligado por padrão
INSERT INTO system_config (key, value)
VALUES ('global_pause', 'false'::jsonb)
ON CONFLICT (key) DO NOTHING;
