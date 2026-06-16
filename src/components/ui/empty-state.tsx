import { type LucideIcon, Inbox } from "lucide-react";

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description?: string;
}

export function EmptyState({ icon: Icon = Inbox, title, description }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <Icon className="h-10 w-10 text-[--muted-foreground] mb-3" />
      <p className="text-sm font-medium text-white">{title}</p>
      {description && <p className="mt-1 text-xs text-[--muted-foreground]">{description}</p>}
    </div>
  );
}
