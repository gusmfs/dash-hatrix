-- Habilitar Realtime para stream de logs ao vivo no dashboard
ALTER PUBLICATION supabase_realtime ADD TABLE agent_logs;
ALTER PUBLICATION supabase_realtime ADD TABLE pipeline_jobs;
