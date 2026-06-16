# TODO — dash_hatrix Dashboard Implementation

> **Status:** Planning  
> **Stack:** Next.js 15 (App Router) · Supabase · Anthropic SDK · Tailwind CSS · shadcn/ui · Vercel  
> **Repo de dados:** agent-hatrix (Supabase compartilhado, sem importar agentes)

---

## Índice de Fases

| Fase | Descrição | Tasks |
|------|-----------|-------|
| 1 | Setup inicial do projeto | #1–#7 |
| 2 | Camada de dados e tipos | #8–#12 |
| 3 | Layout base e navegação | #13–#17 |
| 4 | Página principal — kanban do pipeline | #18–#21 |
| 5 | Páginas de agentes | #22–#26 |
| 6 | Tabela de leads | #27–#30 |
| 7 | Página de campanhas | #31–#33 |
| 8 | Logs em tempo real | #34–#36 |
| 9 | Página de diagnóstico avulso | #37–#39 |
| 10 | Página de serviços e health checks | #40–#42 |
| 11 | Página de settings | #43–#44 |
| 12 | Funcionalidades extras | #45–#52 |

---

## FASE 1 — Setup inicial do projeto

### Task #1 — Criar projeto Next.js 15 com App Router
**Fase:** 1  
**Depende de:** —  
**Arquivos criados:**
- `package.json`
- `next.config.ts`
- `tsconfig.json`
- `src/app/layout.tsx`
- `src/app/page.tsx`
- `.gitignore`

**Arquivos modificados:** —  
**Critério de conclusão:** `npm run dev` sobe sem erros, `/` retorna 200, TypeScript compilando sem erros  
**Estimativa de tokens:** Baixa

---

### Task #2 — Configurar Tailwind CSS v4
**Fase:** 1  
**Depende de:** #1  
**Arquivos criados:**
- `src/app/globals.css`

**Arquivos modificados:**
- `package.json`
- `next.config.ts`
- `src/app/layout.tsx`

**Critério de conclusão:** Classe `text-orange-500` aplicável em qualquer componente e visível no browser  
**Estimativa de tokens:** Baixa

---

### Task #3 — Instalar e configurar shadcn/ui com tema dark personalizado (laranja/dark)
**Fase:** 1  
**Depende de:** #2  
**Arquivos criados:**
- `components.json`
- `src/lib/utils.ts`
- `src/components/ui/button.tsx` (gerado pelo shadcn CLI)

**Arquivos modificados:**
- `src/app/globals.css` (variáveis CSS do tema: background `#0a0a0a`, accent `#f97316`)
- `package.json`

**Critério de conclusão:** `npx shadcn@latest add button` funciona; componente Button renderiza com tema dark/laranja  
**Estimativa de tokens:** Baixa

---

### Task #4 — Configurar variáveis de ambiente
**Fase:** 1  
**Depende de:** #1  
**Arquivos criados:**
- `.env.local` (não comitado)
- `.env.example` (comitado — valores mascarados)

**Arquivos modificados:** —  

**Variáveis a definir:**
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
ANTHROPIC_API_KEY=
RESEND_API_KEY=
TRIGGER_SECRET=
```

**Critério de conclusão:** `process.env.NEXT_PUBLIC_SUPABASE_URL` disponível em Server e Client components; `.env.local` no `.gitignore`  
**Estimativa de tokens:** Baixa

---

### Task #5 — Decisão de arquitetura: trigger do pipeline (Opção A vs B)

> Esta task é de DECISÃO, não de código. Deve ser executada antes da Fase 5.

**Fase:** 1  
**Depende de:** —  

**Opção A — Trigger via Supabase (recomendada para MVP):**
- Dashboard insere linha em `pipeline_jobs` com `status = 'pending'`
- Claude Code no agent-hatrix consulta a tabela periodicamente e executa
- Sem servidor extra; sem GitHub Actions
- Limitação: latência até o próximo poll do agente

**Opção B — Webhook via GitHub Actions:**
- `/api/trigger/pipeline` dispara `repository_dispatch` via GitHub API
- GitHub Actions chama `claude -p /run-pipeline` no agent-hatrix via self-hosted runner
- Mais complexo; requer runner sempre ligado

**Ação:** Registrar a decisão em `ARCHITECTURE-DECISIONS.md`  
**Arquivos criados:**
- `ARCHITECTURE-DECISIONS.md`

**Critério de conclusão:** Arquivo com decisão documentada (Opção A ou B) e justificativa  
**Estimativa de tokens:** Baixa

---

### Task #6 — Deploy inicial no Vercel (preview environment)
**Fase:** 1  
**Depende de:** #1, #4  
**Arquivos criados:** —  
**Arquivos modificados:** —  

**Passos:**
1. Linkar repositório ao projeto Vercel via `vercel link`
2. Adicionar variáveis de ambiente no dashboard Vercel
3. Fazer push para `main` e confirmar build bem-sucedido

**Critério de conclusão:** URL de preview do Vercel carrega a home sem erros de build  
**Estimativa de tokens:** Baixa

---

### Task #7 — Configurar ESLint, Prettier e regras de importação
**Fase:** 1  
**Depende de:** #1  
**Arquivos criados:**
- `.eslintrc.json`
- `.prettierrc`

**Arquivos modificados:**
- `package.json` (scripts: `lint`, `format`)

**Critério de conclusão:** `npm run lint` passa sem erros; `npm run format` formata arquivos consistentemente  
**Estimativa de tokens:** Baixa

---

## FASE 2 — Camada de dados e tipos

### Task #8 — Criar tabela `agent_logs` no Supabase
**Fase:** 2  
**Depende de:** #4  
**Arquivos criados:**
- `supabase/migrations/001_create_agent_logs.sql`

**SQL:**
```sql
CREATE TABLE public.agent_logs (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  agent       TEXT NOT NULL,
  lead_id     UUID REFERENCES leads(id),
  status      TEXT,
  message     TEXT,
  metadata    JSONB,
  created_at  TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_agent_logs_agent ON agent_logs(agent);
CREATE INDEX idx_agent_logs_created_at ON agent_logs(created_at DESC);
ALTER TABLE agent_logs ENABLE ROW LEVEL SECURITY;
```

**Arquivos modificados:** —  
**Critério de conclusão:** Tabela visível no Supabase Studio com RLS habilitado; query `SELECT * FROM agent_logs LIMIT 1` funciona via anon key  
**Estimativa de tokens:** Baixa

---

### Task #9 — Criar tabela `pipeline_jobs` no Supabase (se Opção A for escolhida em #5)
**Fase:** 2  
**Depende de:** #5, #8  
**Arquivos criados:**
- `supabase/migrations/002_create_pipeline_jobs.sql`

**SQL:**
```sql
CREATE TABLE public.pipeline_jobs (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  status      TEXT DEFAULT 'pending',  -- pending | running | done | failed
  triggered_by TEXT,
  result      JSONB,
  created_at  TIMESTAMPTZ DEFAULT now(),
  updated_at  TIMESTAMPTZ DEFAULT now()
);
```

**Critério de conclusão:** Tabela criada; inserção de linha com `status = 'pending'` funciona via anon key  
**Estimativa de tokens:** Baixa

---

### Task #10 — Definir tipos TypeScript espelhando todas as tabelas
**Fase:** 2  
**Depende de:** #8  
**Arquivos criados:**
- `src/types/database.ts` (tipos manuais)
- `src/types/index.ts` (re-exports + tipos compostos)

**Tipos a definir:**
```typescript
Lead, Campaign, Reply, Alert, AgentLog, PipelineJob
LeadStatus, AgentName, CampaignChannel
```

**Critério de conclusão:** Nenhum `any` explícito nos tipos; todos usáveis em componentes sem erro de compilação  
**Estimativa de tokens:** Baixa

---

### Task #11 — Configurar cliente Supabase (server e client)
**Fase:** 2  
**Depende de:** #4, #10  
**Arquivos criados:**
- `src/lib/supabase/server.ts` (usa `createServerClient` com cookies)
- `src/lib/supabase/client.ts` (usa `createBrowserClient`)
- `src/lib/supabase/middleware.ts` (refresh de sessão)

**Arquivos modificados:**
- `src/middleware.ts` (importa helper de sessão)
- `package.json` (adiciona `@supabase/ssr`)

**Critério de conclusão:** Server Component consegue fazer `supabase.from('leads').select()` sem erro; Client Component idem  
**Estimativa de tokens:** Média

---

### Task #12 — Criar helpers de query para cada entidade
**Fase:** 2  
**Depende de:** #11  
**Arquivos criados:**
- `src/lib/queries/leads.ts`
- `src/lib/queries/campaigns.ts`
- `src/lib/queries/replies.ts`
- `src/lib/queries/agent-logs.ts`
- `src/lib/queries/pipeline-jobs.ts`

**Funções por arquivo (exemplo para leads):**
```typescript
getLeads(filters?), getLeadById(id), getLeadsByStatus(status), getLeadMetrics()
```

**Critério de conclusão:** Cada helper retorna dados tipados; chamadas sem `any`; erro capturado e retornado estruturado  
**Estimativa de tokens:** Média

---

## FASE 3 — Layout base e navegação

### Task #13 — Criar layout raiz com sidebar e header
**Fase:** 3  
**Depende de:** #3, #11  
**Arquivos criados:**
- `src/components/layout/sidebar.tsx`
- `src/components/layout/header.tsx`
- `src/components/layout/app-shell.tsx`

**Arquivos modificados:**
- `src/app/layout.tsx` (importa AppShell)

**Links do sidebar:**
```
/ Home (Pipeline)
/leads Leads
/campaigns Campanhas
/replies Respostas
/logs Logs ao vivo
/diagnose Diagnóstico
/agents/scout Scout
/agents/diagnoser Diagnoser
/agents/builder Builder
/agents/pitcher Pitcher
/services Serviços
/settings Settings
```

**Critério de conclusão:** Sidebar visível em todas as rotas; link ativo highlighted; responsivo (colapsa em mobile)  
**Estimativa de tokens:** Média

---

### Task #14 — Adicionar badge de status global no header
**Fase:** 3  
**Depende de:** #12, #13  
**Arquivos criados:**
- `src/components/layout/status-badge.tsx`
- `src/app/api/status/route.ts`

**Lógica:** Header mostra pill verde/vermelho baseado em último `pipeline_jobs` e último `agent_log` das últimas 24h  
**Critério de conclusão:** Badge muda de cor de acordo com estado real do banco; refresh a cada 30s  
**Estimativa de tokens:** Média

---

### Task #15 — Criar componentes base reutilizáveis
**Fase:** 3  
**Depende de:** #3  
**Arquivos criados:**
- `src/components/ui/stat-card.tsx` (card de métrica)
- `src/components/ui/data-table.tsx` (tabela genérica com paginação)
- `src/components/ui/status-pill.tsx` (pill colorida por status)
- `src/components/ui/empty-state.tsx`
- `src/components/ui/loading-skeleton.tsx`

**Critério de conclusão:** Cada componente tem Storybook entry OU pode ser testado manualmente em `/` sem erro  
**Estimativa de tokens:** Média

---

### Task #16 — Configurar tema dark Hatrix (CSS variables + shadcn override)
**Fase:** 3  
**Depende de:** #3  
**Arquivos modificados:**
- `src/app/globals.css`

**Tokens de cor:**
```css
--background: #0a0a0a
--foreground: #f5f5f5
--accent: #f97316        /* laranja */
--accent-hover: #ea580c
--card: #111111
--border: #1f1f1f
--muted: #888888
```

**Critério de conclusão:** Toda a UI usa dark mode por padrão; botões primários são laranja; não há flash de tema claro  
**Estimativa de tokens:** Baixa

---

### Task #17 — Configurar rotas e loading/error boundaries
**Fase:** 3  
**Depende de:** #13  
**Arquivos criados:**
- `src/app/loading.tsx` (global)
- `src/app/error.tsx` (global)
- `src/app/not-found.tsx`
- Placeholder `page.tsx` para todas as rotas obrigatórias

**Rotas placeholder a criar:**
```
/leads /campaigns /replies /logs /diagnose
/agents/scout /agents/diagnoser /agents/builder /agents/pitcher
/services /settings
```

**Critério de conclusão:** Todas as rotas retornam 200 com placeholder; erros de fetch exibem `error.tsx` sem crash  
**Estimativa de tokens:** Baixa

---

## FASE 4 — Página principal (kanban do pipeline)

### Task #18 — Kanban de leads por estágio
**Fase:** 4  
**Depende de:** #12, #15, #17  
**Arquivos criados:**
- `src/app/page.tsx` (implementação completa)
- `src/components/pipeline/kanban-board.tsx`
- `src/components/pipeline/kanban-column.tsx`
- `src/components/pipeline/lead-card.tsx`

**Colunas:** `prospectado → diagnosticado → proposta_enviada → respondido → convertido → descartado`  
**Critério de conclusão:** Leads do Supabase aparecem nas colunas corretas; contagem por coluna visível; carrega em < 2s  
**Estimativa de tokens:** Alta

---

### Task #19 — Botão "Run Cycle" com feedback visual
**Fase:** 4  
**Depende de:** #5, #18  
**Arquivos criados:**
- `src/app/api/trigger/pipeline/route.ts`
- `src/components/pipeline/run-cycle-button.tsx`

**Fluxo (Opção A):** Botão → POST `/api/trigger/pipeline` → insere em `pipeline_jobs` → toast de confirmação  
**Critério de conclusão:** Clique no botão insere linha em `pipeline_jobs` com `status = 'pending'`; toast aparece; botão fica disabled durante request  
**Estimativa de tokens:** Média

---

### Task #20 — Cards de métricas do dia na home
**Fase:** 4  
**Depende de:** #12, #18  
**Arquivos criados:**
- `src/components/pipeline/metrics-row.tsx`

**Métricas:** Leads hoje · Taxa de resposta · Último ciclo executado · Próximo ciclo  
**Critério de conclusão:** Métricas calculadas com dados reais do Supabase; atualizam sem refresh completo da página  
**Estimativa de tokens:** Média

---

### Task #21 — Polling automático do kanban (refresh a cada 60s)
**Fase:** 4  
**Depende de:** #18  
**Arquivos modificados:**
- `src/components/pipeline/kanban-board.tsx`

**Critério de conclusão:** Kanban atualiza automaticamente a cada 60s via `router.refresh()` ou SWR; sem piscar na tela  
**Estimativa de tokens:** Baixa

---

## FASE 5 — Páginas de agentes

### Task #22 — Template base de página de agente
**Fase:** 5  
**Depende de:** #12, #15, #17  
**Arquivos criados:**
- `src/components/agents/agent-page-template.tsx`
- `src/components/agents/agent-run-button.tsx`
- `src/components/agents/agent-log-list.tsx`
- `src/components/agents/agent-metrics.tsx`

**Critério de conclusão:** Template renderizável com props `{ agentName, description, metrics }` sem erro  
**Estimativa de tokens:** Média

---

### Task #23 — Página /agents/scout
**Fase:** 5  
**Depende de:** #22  
**Arquivos criados:**
- `src/app/agents/scout/page.tsx`
- `src/app/api/trigger/scout/route.ts`

**Conteúdo:** Últimas 20 execuções · leads prospectados por dia · botão "Rodar Scout agora" · status do último run  
**Critério de conclusão:** Página carrega dados reais de `agent_logs` onde `agent = 'scout'`; botão insere job  
**Estimativa de tokens:** Média

---

### Task #24 — Página /agents/diagnoser
**Fase:** 5  
**Depende de:** #22  
**Arquivos criados:**
- `src/app/agents/diagnoser/page.tsx`
- `src/app/api/trigger/diagnoser/route.ts`

**Conteúdo:** Leads diagnosticados · taxa de conversão pós-diagnóstico · log de execuções  
**Critério de conclusão:** Mesmos critérios de #23 para `agent = 'diagnoser'`  
**Estimativa de tokens:** Média

---

### Task #25 — Página /agents/builder
**Fase:** 5  
**Depende de:** #22  
**Arquivos criados:**
- `src/app/agents/builder/page.tsx`
- `src/app/api/trigger/builder/route.ts`

**Conteúdo:** Propostas geradas · canais usados · tempo médio de geração  
**Critério de conclusão:** Mesmos critérios de #23 para `agent = 'builder'`  
**Estimativa de tokens:** Média

---

### Task #26 — Página /agents/pitcher
**Fase:** 5  
**Depende de:** #22  
**Arquivos criados:**
- `src/app/agents/pitcher/page.tsx`
- `src/app/api/trigger/pitcher/route.ts`

**Conteúdo:** Mensagens enviadas · taxa de resposta · canal com melhor performance  
**Critério de conclusão:** Mesmos critérios de #23 para `agent = 'pitcher'`  
**Estimativa de tokens:** Média

---

## FASE 6 — Tabela de leads

### Task #27 — Tabela de leads com colunas e paginação
**Fase:** 6  
**Depende de:** #12, #15, #17  
**Arquivos criados:**
- `src/app/leads/page.tsx`
- `src/components/leads/leads-table.tsx`
- `src/components/leads/lead-row.tsx`

**Colunas:** Nome · Cidade · Nicho · Score · Status · Canal · Criado em · Ações  
**Critério de conclusão:** Tabela exibe todos os leads paginados (25/página); colunas ordináveis  
**Estimativa de tokens:** Alta

---

### Task #28 — Filtros na tabela de leads
**Fase:** 6  
**Depende de:** #27  
**Arquivos criados:**
- `src/components/leads/leads-filters.tsx`

**Filtros:** Status · Cidade · Nicho · Score mínimo · Data de criação (range)  
**Implementação:** URL search params (filtros persistem no link)  
**Critério de conclusão:** Aplicar filtro altera a query ao Supabase e atualiza a tabela sem reload completo  
**Estimativa de tokens:** Média

---

### Task #29 — Ações por lead (modal de detalhes + ações rápidas)
**Fase:** 6  
**Depende de:** #27  
**Arquivos criados:**
- `src/components/leads/lead-detail-modal.tsx`
- `src/app/api/leads/[id]/route.ts`

**Ações disponíveis:** Ver diagnóstico · Forçar diagnóstico (chama /diagnose) · Marcar como descartado · Ver campanhas do lead  
**Critério de conclusão:** Modal abre com dados completos do lead; ação "descartado" persiste no Supabase  
**Estimativa de tokens:** Alta

---

### Task #30 — Export CSV de leads
**Fase:** 6  
**Depende de:** #27  
**Arquivos criados:**
- `src/app/api/leads/export/route.ts`
- `src/components/leads/export-button.tsx`

**Critério de conclusão:** Botão "Exportar CSV" baixa arquivo com todos os leads (respeitando filtros ativos)  
**Estimativa de tokens:** Baixa

---

## FASE 7 — Página de campanhas

### Task #31 — Tabela de campanhas com métricas
**Fase:** 7  
**Depende de:** #12, #15, #17  
**Arquivos criados:**
- `src/app/campaigns/page.tsx`
- `src/components/campaigns/campaigns-table.tsx`

**Colunas:** Lead · Canal · Status · Enviado em · Aberto · Respondido  
**Critério de conclusão:** Tabela carrega dados reais de `campaigns`; colunas ordináveis  
**Estimativa de tokens:** Média

---

### Task #32 — Métricas agregadas de campanhas por canal
**Fase:** 7  
**Depende de:** #31  
**Arquivos criados:**
- `src/components/campaigns/channel-metrics.tsx`

**Métricas:** Taxa de abertura e resposta por canal (WhatsApp, Email, Instagram)  
**Critério de conclusão:** Cards de métricas calculados com query ao Supabase; formato percentual  
**Estimativa de tokens:** Média

---

### Task #33 — Export CSV de campanhas + página /replies
**Fase:** 7  
**Depende de:** #31  
**Arquivos criados:**
- `src/app/api/campaigns/export/route.ts`
- `src/app/replies/page.tsx`
- `src/components/replies/replies-table.tsx`

**Critério de conclusão:** Export funciona; `/replies` lista respostas com link para o lead correspondente  
**Estimativa de tokens:** Média

---

## FASE 8 — Logs em tempo real

### Task #34 — Habilitar Supabase Realtime na tabela agent_logs
**Fase:** 8  
**Depende de:** #8  
**Arquivos modificados:**
- `supabase/migrations/003_enable_realtime.sql`

```sql
ALTER PUBLICATION supabase_realtime ADD TABLE agent_logs;
```

**Critério de conclusão:** Inserção manual em `agent_logs` via Supabase Studio é recebida pelo client sem polling  
**Estimativa de tokens:** Baixa

---

### Task #35 — Página /logs com stream em tempo real
**Fase:** 8  
**Depende de:** #34, #11, #17  
**Arquivos criados:**
- `src/app/logs/page.tsx`
- `src/components/logs/live-log-feed.tsx`
- `src/hooks/use-realtime-logs.ts`

**Funcionalidades:** Stream de logs ao vivo · filtro por agente · auto-scroll · botão "pausar stream"  
**Critério de conclusão:** Nova linha em `agent_logs` aparece no dashboard em < 1s sem refresh  
**Estimativa de tokens:** Alta

---

### Task #36 — Filtros e busca no feed de logs
**Fase:** 8  
**Depende de:** #35  
**Arquivos modificados:**
- `src/components/logs/live-log-feed.tsx`

**Filtros:** Por agente · Por status (error/success/info) · Busca por texto na mensagem  
**Critério de conclusão:** Filtros aplicados em tempo real no stream (client-side filtering)  
**Estimativa de tokens:** Baixa

---

## FASE 9 — Página de diagnóstico avulso

### Task #37 — Formulário de input para diagnóstico avulso
**Fase:** 9  
**Depende de:** #17  
**Arquivos criados:**
- `src/app/diagnose/page.tsx`
- `src/components/diagnose/diagnose-form.tsx`

**Campos:** URL do negócio · Nome da empresa · Nicho · Cidade · Observações adicionais  
**Critério de conclusão:** Formulário validado com zod; submissão envia dados ao endpoint  
**Estimativa de tokens:** Média

---

### Task #38 — API route que chama Anthropic SDK para diagnóstico
**Fase:** 9  
**Depende de:** #37  
**Arquivos criados:**
- `src/app/api/diagnose/route.ts`

**Fluxo:**
1. Recebe dados do formulário
2. Chama `anthropic.messages.create()` com prompt do Diagnoser
3. Faz streaming da resposta via `ReadableStream`
4. Salva resultado em `agent_logs` com `agent = 'diagnose-manual'`

**Critério de conclusão:** Diagnóstico gerado em streaming visível na UI; resultado salvo no banco  
**Estimativa de tokens:** Alta

---

### Task #39 — Exibição do resultado do diagnóstico com streaming
**Fase:** 9  
**Depende de:** #38  
**Arquivos criados:**
- `src/components/diagnose/diagnose-result.tsx`

**Critério de conclusão:** Texto aparece progressivamente (streaming); botão "copiar" e "salvar lead" disponíveis após conclusão  
**Estimativa de tokens:** Média

---

## FASE 10 — Página de serviços e health checks

### Task #40 — API route de health check para cada serviço
**Fase:** 10  
**Depende de:** #4  
**Arquivos criados:**
- `src/app/api/health/route.ts`

**Serviços verificados:** Supabase · Anthropic · Resend · Evolution API · Apify · Firecrawl · Lovable  
**Lógica:** Ping leve em cada serviço (SELECT 1 no Supabase, check de API key nas demais)  
**Critério de conclusão:** `GET /api/health` retorna JSON com status de cada serviço em < 3s  
**Estimativa de tokens:** Média

---

### Task #41 — Página /services com cards de status
**Fase:** 10  
**Depende de:** #40, #17  
**Arquivos criados:**
- `src/app/services/page.tsx`
- `src/components/services/service-card.tsx`
- `src/components/services/services-grid.tsx`

**Conteúdo de cada card:** Nome · Status (online/offline/degradado) · Latência · Última verificação  
**Critério de conclusão:** Página exibe status real de todos os serviços; refresh manual disponível  
**Estimativa de tokens:** Média

---

### Task #42 — Auto-refresh dos health checks a cada 5 minutos
**Fase:** 10  
**Depende de:** #41  
**Arquivos modificados:**
- `src/app/services/page.tsx`

**Critério de conclusão:** Cards atualizam automaticamente a cada 5 min sem intervenção do usuário  
**Estimativa de tokens:** Baixa

---

## FASE 11 — Página de settings

### Task #43 — Exibição de variáveis de ambiente mascaradas
**Fase:** 11  
**Depende de:** #17  
**Arquivos criados:**
- `src/app/settings/page.tsx`
- `src/app/api/settings/route.ts`
- `src/components/settings/env-var-row.tsx`

**Regra:** Apenas últimos 4 caracteres visíveis (ex: `****...9k3f`); nunca expõe valor completo  
**Critério de conclusão:** Página lista todas as env vars definidas com valores mascarados; Server Component (nunca expõe ao client)  
**Estimativa de tokens:** Média

---

### Task #44 — Modo "pause global" (bloqueia novos envios)
**Fase:** 11  
**Depende de:** #9, #43  
**Arquivos criados:**
- `src/app/api/settings/pause/route.ts`
- `src/components/settings/global-pause-toggle.tsx`

**Implementação:** Toggle insere/remove linha em tabela `system_config` com chave `global_pause`; Pitcher verifica antes de enviar  
**Supabase migration:**
```sql
CREATE TABLE public.system_config (
  key   TEXT PRIMARY KEY,
  value JSONB
);
```
**Critério de conclusão:** Toggle ativo bloqueia inserção em `pipeline_jobs`; estado persiste entre sessões  
**Estimativa de tokens:** Média

---

## FASE 12 — Funcionalidades extras

### Task #45 — Cron job no Vercel para pipeline automático
**Fase:** 12  
**Depende de:** #19  
**Arquivos criados:**
- `vercel.json`

```json
{
  "crons": [{
    "path": "/api/trigger/pipeline",
    "schedule": "0 9 * * 1-5"
  }]
}
```

**Arquivos modificados:**
- `src/app/api/trigger/pipeline/route.ts` (adicionar verificação de `CRON_SECRET` header)

**Critério de conclusão:** Cron visível no dashboard do Vercel; rota protegida por secret token  
**Estimativa de tokens:** Baixa

---

### Task #46 — Notificação por email quando taxa de resposta cai abaixo de 12%
**Fase:** 12  
**Depende de:** #45, #4  
**Arquivos criados:**
- `src/app/api/cron/check-metrics/route.ts`
- `src/lib/email/templates/low-response-rate.tsx`

**Fluxo:** Cron diário calcula taxa de resposta das últimas 24h; se < 12%, envia email via Resend  
**Critério de conclusão:** Email enviado para `oigostavo@gmail.com` com taxa real; não dispara em múltiplos envios no mesmo dia  
**Estimativa de tokens:** Média

---

### Task #47 — Notificação quando lead premium (>R$15k) é detectado
**Fase:** 12  
**Depende de:** #34  
**Arquivos criados:**
- `src/hooks/use-premium-lead-alert.ts`
- `src/lib/email/templates/premium-lead.tsx`
- `src/app/api/webhooks/new-lead/route.ts`

**Fluxo:** Realtime listener em `leads` filtra `score >= 15000`; dispara email + toast em tela  
**Critério de conclusão:** Inserção de lead com score alto dispara email e notificação visual em < 5s  
**Estimativa de tokens:** Média

---

### Task #48 — Toast de notificações in-app
**Fase:** 12  
**Depende de:** #3  
**Arquivos criados:**
- `src/components/ui/toast-provider.tsx`

**Critério de conclusão:** `useToast()` disponível em qualquer componente; toasts desaparecem após 5s  
**Estimativa de tokens:** Baixa

---

### Task #49 — Página /replies para respostas recebidas
**Fase:** 12  
**Depende de:** #33  

> Já coberta parcialmente em Task #33. Esta task adiciona detalhes.

**Arquivos modificados:**
- `src/app/replies/page.tsx`
- `src/components/replies/replies-table.tsx`

**Adições:** Filtro por canal · Tag de sentimento (positivo/negativo/neutro) · Ação "marcar como lead quente"  
**Critério de conclusão:** Respostas exibidas com canal e sentimento; ação persiste no Supabase  
**Estimativa de tokens:** Média

---

### Task #50 — Export CSV de campanhas (complement de #33)
**Fase:** 12  
**Depende de:** #33  

> Já iniciado em Task #33. Esta task complementa com filtros e formato.

**Arquivos modificados:**
- `src/app/api/campaigns/export/route.ts`

**Formato:** CSV com colunas: lead_name, canal, status, enviado_em, taxa_abertura, taxa_resposta  
**Critério de conclusão:** Download de CSV com dados reais; nome do arquivo inclui data  
**Estimativa de tokens:** Baixa

---

### Task #51 — Dark mode toggle (opcional, mas mantém consistência)
**Fase:** 12  
**Depende de:** #16  
**Arquivos criados:**
- `src/components/layout/theme-toggle.tsx`

**Critério de conclusão:** Toggle salva preferência em cookie; UI muda sem flash  
**Estimativa de tokens:** Baixa

---

### Task #52 — Audit final: performance, acessibilidade e segurança
**Fase:** 12  
**Depende de:** todas as tasks anteriores  
**Arquivos modificados:** variados conforme achados

**Checklist:**
- [ ] Nenhuma env var exposta ao client sem `NEXT_PUBLIC_`
- [ ] Todas as API routes com autenticação ou secret check
- [ ] `loading.tsx` em todas as rotas com fetch pesado
- [ ] Imagens com `next/image`
- [ ] Sem `console.log` em produção
- [ ] Lighthouse score > 80 em Performance e Acessibilidade
- [ ] Sem queries N+1 (usar joins ou batching)

**Critério de conclusão:** Todos os itens do checklist marcados; Vercel deploy de produção sem warnings críticos  
**Estimativa de tokens:** Alta

---

## Mapa de Dependências

```
#1 ──► #2 ──► #3 ──► #15 ──► #18 ──► #19 ──► #45
              │               └──► #20
              └──► #16             └──► #21
#1 ──► #4 ──► #11 ──► #12 ──► #18
        │      └──► #35 ──► #36
        └──► #6
#4 ──► #8 ──► #9
        └──► #10 ──► #11
#5 ──► #9 (se Opção A)
#13 ──► #14
        └──► #17 ──► #22 ──► #23..#26
                    └──► #27 ──► #28 ──► #29 ──► #30
                    └──► #31 ──► #32 ──► #33
                    └──► #37 ──► #38 ──► #39
                    └──► #40 ──► #41 ──► #42
                    └──► #43 ──► #44
```

---

## Resumo por Estimativa de Tokens

| Estimativa | Tasks |
|------------|-------|
| Baixa (< 2k tokens) | #1, #2, #4, #5, #6, #7, #9, #17, #21, #30, #34, #36, #42, #45, #48, #50, #51 |
| Média (2k–5k tokens) | #3, #8, #10, #12, #14, #19, #20, #22–#26, #28, #31–#33, #37, #40–#41, #43–#44, #46–#47, #49 |
| Alta (> 5k tokens) | #11, #13, #15, #18, #27, #29, #35, #38–#39, #52 |

---

## Notas de Implementação

1. **Worktrees:** Para tasks de alta complexidade (#18, #27, #35, #38), usar `git worktree` para isolar o desenvolvimento sem bloquear a branch principal.
2. **Opção A vs B:** A Opção A (trigger via Supabase) é recomendada para o MVP por não requerer infraestrutura extra. Migrar para B se latência se tornar problema.
3. **Ordem recomendada de execução:** Fases 1→2→3 em sequência estrita. Fases 4–11 podem ser parcialmente paralelizadas após Fase 3 completa.
4. **Sem autenticação no MVP:** O dashboard assume acesso interno (sem login). Adicionar auth (Clerk/Supabase Auth) como task futura se necessário.
