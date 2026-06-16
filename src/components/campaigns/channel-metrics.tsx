import { StatCard } from "@/components/ui/stat-card";
import type { ChannelMetrics } from "@/types";

const CHANNEL_LABELS: Record<string, string> = { whatsapp: "WhatsApp", email: "Email", instagram: "Instagram", sms: "SMS" };

export function ChannelMetricsCards({ metrics }: { metrics: ChannelMetrics[] }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {metrics.filter(m => m.sent > 0).map((m) => (
        <StatCard
          key={m.channel}
          label={CHANNEL_LABELS[m.channel] ?? m.channel}
          value={`${m.replyRate}%`}
          sub={`${m.sent} enviadas · ${m.replied} respondidas`}
          accent={m.replyRate < 12}
        />
      ))}
    </div>
  );
}
