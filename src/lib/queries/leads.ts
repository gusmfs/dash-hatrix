import { createClient } from "@/lib/supabase/server";
import type { Lead, LeadFilters, LeadStatus } from "@/types";

export async function getLeads(filters?: LeadFilters) {
  const supabase = await createClient();
  let query = supabase.from("leads").select("*").order("created_at", { ascending: false });

  if (filters?.status) query = query.eq("status", filters.status);
  if (filters?.city) query = query.ilike("city", `%${filters.city}%`);
  if (filters?.niche) query = query.ilike("niche", `%${filters.niche}%`);
  if (filters?.minScore) query = query.gte("score", filters.minScore);
  if (filters?.dateFrom) query = query.gte("created_at", filters.dateFrom);
  if (filters?.dateTo) query = query.lte("created_at", filters.dateTo);
  if (filters?.search) query = query.ilike("name", `%${filters.search}%`);

  const { data, error } = await query;
  if (error) throw error;
  return data as Lead[];
}

export async function getLeadById(id: string) {
  const supabase = await createClient();
  const { data, error } = await supabase.from("leads").select("*").eq("id", id).single();
  if (error) throw error;
  return data as Lead;
}

export async function getLeadsByStatus(status: LeadStatus) {
  return getLeads({ status });
}

export async function getLeadsGroupedByStatus() {
  const leads = await getLeads();
  return leads.reduce(
    (acc, lead) => {
      const key = lead.status;
      if (!acc[key]) acc[key] = [];
      acc[key].push(lead);
      return acc;
    },
    {} as Record<LeadStatus, Lead[]>
  );
}

export async function getLeadMetrics() {
  const supabase = await createClient();
  const today = new Date().toISOString().split("T")[0];

  const [{ count: leadsToday }, { count: totalLeads }, replied] = await Promise.all([
    supabase
      .from("leads")
      .select("*", { count: "exact", head: true })
      .gte("created_at", today),
    supabase.from("leads").select("*", { count: "exact", head: true }),
    supabase
      .from("leads")
      .select("*", { count: "exact", head: true })
      .eq("status", "respondido"),
  ]);

  const responseRate =
    totalLeads && replied.count ? Math.round((replied.count / totalLeads) * 100) : 0;

  return { leadsToday: leadsToday ?? 0, totalLeads: totalLeads ?? 0, responseRate };
}

export async function updateLeadStatus(id: string, status: LeadStatus) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("leads")
    .update({ status, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data as Lead;
}
