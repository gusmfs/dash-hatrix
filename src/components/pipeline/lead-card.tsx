import type { Lead } from "@/types";
import { StatusPill } from "@/components/ui/status-pill";
import { MapPin, Layers } from "lucide-react";

export function LeadCard({ lead }: { lead: Lead }) {
  return (
    <div className="rounded-md border border-[--border] bg-[--background] p-3 text-sm space-y-2 hover:border-orange-500/30 transition-colors">
      <p className="font-medium text-white leading-tight line-clamp-1">{lead.name}</p>
      <div className="flex flex-wrap gap-1.5 text-[11px] text-[--muted-foreground]">
        {lead.city && (
          <span className="flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            {lead.city}
          </span>
        )}
        {lead.niche && (
          <span className="flex items-center gap-1">
            <Layers className="h-3 w-3" />
            {lead.niche}
          </span>
        )}
      </div>
      {lead.score && (
        <p className="text-[11px] font-semibold text-orange-500">
          R${" "}
          {lead.score.toLocaleString("pt-BR")}
        </p>
      )}
    </div>
  );
}
