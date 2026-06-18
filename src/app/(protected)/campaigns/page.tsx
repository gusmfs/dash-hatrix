import { getCampaigns, getChannelMetrics } from "@/lib/queries/campaigns";
import { CampaignsTable } from "@/components/campaigns/campaigns-table";
import { ChannelMetricsCards } from "@/components/campaigns/channel-metrics";

export default async function CampaignsPage() {
  const [campaigns, metrics] = await Promise.all([getCampaigns(), getChannelMetrics()]);
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Campanhas</h1>
        <p className="mt-0.5 text-sm text-[--muted-foreground]">{campaigns.length} campanhas enviadas</p>
      </div>
      <ChannelMetricsCards metrics={metrics} />
      <CampaignsTable campaigns={campaigns} />
    </div>
  );
}
