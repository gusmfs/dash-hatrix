import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string | number;
  sub?: string;
  accent?: boolean;
  className?: string;
}

export function StatCard({ label, value, sub, accent, className }: StatCardProps) {
  return (
    <div
      className={cn(
        "rounded-lg border border-[--border] bg-[--card] p-4",
        accent && "border-orange-500/30 bg-orange-500/5",
        className
      )}
    >
      <p className="text-xs text-[--muted-foreground] uppercase tracking-wide">{label}</p>
      <p className={cn("mt-1 text-2xl font-bold", accent ? "text-orange-500" : "text-white")}>
        {value}
      </p>
      {sub && <p className="mt-1 text-xs text-[--muted-foreground]">{sub}</p>}
    </div>
  );
}
