import { cn } from "@/lib/utils";
import { CheckCircle, XCircle, AlertCircle, HelpCircle } from "lucide-react";

interface ServiceStatus { status: "online" | "offline" | "degraded" | "unknown"; latencyMs?: number | null; }

const STATUS_CONFIG = {
  online: { icon: CheckCircle, color: "text-emerald-500", bg: "border-emerald-500/20", label: "Online" },
  offline: { icon: XCircle, color: "text-red-500", bg: "border-red-500/20", label: "Offline" },
  degraded: { icon: AlertCircle, color: "text-yellow-500", bg: "border-yellow-500/20", label: "Degradado" },
  unknown: { icon: HelpCircle, color: "text-[--muted-foreground]", bg: "border-[--border]", label: "Desconhecido" },
};

export function ServiceCard({ name, status }: { name: string; status: ServiceStatus }) {
  const config = STATUS_CONFIG[status.status];
  const Icon = config.icon;
  return (
    <div className={cn("rounded-lg border bg-[--card] p-4 space-y-3", config.bg)}>
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-white">{name}</span>
        <Icon className={cn("h-5 w-5", config.color)} />
      </div>
      <div>
        <span className={cn("text-xs font-medium", config.color)}>{config.label}</span>
        {status.latencyMs != null && (
          <span className="text-xs text-[--muted-foreground] ml-2">{status.latencyMs}ms</span>
        )}
      </div>
    </div>
  );
}
