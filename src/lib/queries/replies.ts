import { createClient } from "@/lib/supabase/server";
import type { Reply } from "@/types";

export async function getReplies(leadId?: string) {
  const supabase = await createClient();
  let query = supabase.from("replies").select("*").order("received_at", { ascending: false });
  if (leadId) query = query.eq("lead_id", leadId);
  const { data, error } = await query;
  if (error) throw error;
  return data as Reply[];
}

export async function markReplyAsHotLead(id: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("replies")
    .update({ is_hot_lead: true })
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data as Reply;
}
