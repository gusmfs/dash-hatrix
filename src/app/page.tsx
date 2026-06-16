import { Suspense } from "react";
import { getLeadsGroupedByStatus, getLeadMetrics } from "@/lib/queries/leads";
import { getLatestJob, getPendingJobsCount } from "@/lib/queries/pipeline-jobs";
import { KanbanBoard } from "@/components/pipeline/kanban-board";
import { MetricsRow } from "@/components/pipeline/metrics-row";
import { RunCycleButton } from "@/components/pipeline/run-cycle-button";
import { PageSkeleton } from "@/components/ui/loading-skeleton";

async function PipelineDashboard() {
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
