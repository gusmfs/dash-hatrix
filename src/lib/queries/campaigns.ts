import { createClient } from "@/lib/supabase/server";
import type { Campaign, ChannelMetrics, CampaignChannel } from "@/types";

export async function getCampaigns(leadId?: string) {
  const supabase = await createClient();
  let query = supabase.from("campaigns").select("*").order("created_at", { ascending: false });
  if (leadId) query = query.eq("lead_id", leadId);
  const { data, error } = await query;
  if (error) throw error;
  return data as Campaign[];
}

export async function getCampaignById(id: string) {
  const supabase = await createClient();
  const { data, error } = await supabase.from("campaigns").select("*").eq("id", id).single();
  if (error) throw error;
  return data as Campaign;
}

export async function getChannelMetrics(): Promise<ChannelMetrics[]> {
  const campaigns = await getCampaigns();
  const channels: CampaignChannel[] = ["whatsapp", "email", "instagram", "sms"];

  return channels.map((channel) => {
    const channelCampaigns = campaigns.filter((c) => c.channel === channel);
    const sent = channelCampaigns.length;
    const opened = channelCampaigns.filter((c) =>
      ["opened", "replied"].includes(c.status)
    ).length;
    const replied = channelCampaigns.filter((c) => c.status === "replied").length;

    return {
      channel,
      sent,
      opened,
      replied,
      openRate: sent > 0 ? Math.round((opened / sent) * 100) : 0,
      replyRate: sent > 0 ? Math.round((replied / sent) * 100) : 0,
    };
  });
}
