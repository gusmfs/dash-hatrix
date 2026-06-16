import { createClient } from "@/lib/supabase/server";
import type { PipelineJob, JobStatus } from "@/types";

export async function getPipelineJobs(limit = 20) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("pipeline_jobs")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) throw error;
  return data as PipelineJob[];
}

export async function getLatestJob(): Promise<PipelineJob | null> {
  const jobs = await getPipelineJobs(1);
  return jobs[0] ?? null;
}

export async function createPipelineJob(triggeredBy: string): Promise<PipelineJob> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("pipeline_jobs")
    .insert({ status: "pending" as JobStatus, triggered_by: triggeredBy })
    .select()
    .single();
  if (error) throw error;
  return data as PipelineJob;
}

export async function getPendingJobsCount(): Promise<number> {
  const supabase = await createClient();
  const { count, error } = await supabase
    .from("pipeline_jobs")
    .select("*", { count: "exact", head: true })
    .eq("status", "pending");
  if (error) throw error;
  return count ?? 0;
}
