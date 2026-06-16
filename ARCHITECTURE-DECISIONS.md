# Architecture Decisions

## ADR-001 — Trigger de pipeline: Opção A (Supabase table polling)

**Data:** 2026-06-15  
**Status:** Accepted

### Contexto
O agent-hatrix não roda em servidor dedicado — é executado localmente via Claude Code.
O dashboard precisa de uma forma de sinalizar ao agente para iniciar um ciclo.

### Decisão
**Opção A:** O dashboard insere uma linha em `pipeline_jobs` com `status = 'pending'`.
O agente consulta essa tabela periodicamente e executa quando detecta job pendente.

### Justificativa
- Não requer infraestrutura extra (sem GitHub Actions runner, sem Railway)
- O Supabase já é o barramento de dados compartilhado entre os dois repos
- Para o MVP, a latência de polling (segundos a minutos) é aceitável
- A Opção B (GitHub Actions) seria adotada apenas se o pipeline precisar rodar 24/7 sem supervisão

### Consequências
- O agente local precisa de um comando `/poll-jobs` que verifica `pipeline_jobs` periodicamente
- O botão "Run Cycle" no dashboard faz POST em `/api/trigger/pipeline` → insere em `pipeline_jobs`
- Migração para Opção B possível sem mudança no dashboard (só muda quem consome a tabela)
