import { Suspense } from "react";
import { getLeadsGroupedByStatus, getLeadMetrics } from "@/lib/queries/leads";
import { getLatestJob, getPendingJobsCount } from "@/lib/queries/pipeline-jobs";
import { KanbanBoard } from "@/components/pipeline/kanban-board";
import { MetricsRow } from "@/components/pipeline/metrics-row";
import { RunCycleButton } from "@/components/pipeline/run-cycle-button";
import { PageSkeleton } from "@/components/ui/loading-skeleton";

function SetupRequired() {
  return (
    <div className="rounded-lg border border-yellow-500/30 bg-yellow-500/5 p-6 space-y-3">
      <h2 className="text-sm font-semibold text-yellow-400">⚠ Configuração necessária</h2>
      <p className="text-sm text-[--muted-foreground]">
        As variáveis de ambiente do Supabase não estão configuradas. O dashboard não consegue
        conectar ao banco de dados.
      </p>
      <div className="space-y-1 font-mono text-xs text-[--muted-foreground]">
        <p>NEXT_PUBLIC_SUPABASE_URL</p>
        <p>NEXT_PUBLIC_SUPABASE_ANON_KEY</p>
        <p>SUPABASE_SERVICE_ROLE_KEY</p>
      </div>
      <p className="text-xs text-[--muted-foreground]">
        Adicione em{" "}
        <span className="text-orange-400">
          vercel.com/gusmfs-projects/dash-hatrix/settings/environment-variables
        </span>{" "}
        e faça um novo deploy.
      </p>
    </div>
  );
}

async function PipelineDashboard() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return <SetupRequired />;
  }

  try {
    const [leadsByStatus, metrics, lastJob, pendingJobs] = await Promise.all([
      getLeadsGroupedByStatus(),
      getLeadMetrics(),
      getLatestJob(),
      getPendingJobsCount(),
    ]);

    const pipelineMetrics = {
      leadsToday: metrics.leadsToday,
      responseRate: metrics.responseRate,
      lastCycleAt: lastJob?.created_at,
      pendingJobs,
    };

    return (
      <div className="space-y-6">
        <MetricsRow metrics={pipelineMetrics} />
        <KanbanBoard leadsByStatus={leadsByStatus} />
      </div>
    );
  } catch {
    return <SetupRequired />;
  }
}

export default function HomePage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Pipeline</h1>
          <p className="mt-0.5 text-sm text-[--muted-foreground]">
            Kanban de leads por estágio do funil
          </p>
        </div>
        <RunCycleButton />
      </div>
      <Suspense fallback={<PageSkeleton />}>
        <PipelineDashboard />
      </Suspense>
    </div>
  );
}
