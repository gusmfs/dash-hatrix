import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { StatusPill } from "@/components/ui/status-pill";
import { EmptyState } from "@/components/ui/empty-state";
import { Megaphone } from "lucide-react";
import type { Campaign } from "@/types";

const CHANNEL_LABELS: Record<string, string> = { whatsapp: "WhatsApp", email: "Email", instagram: "Instagram", sms: "SMS" };

export function CampaignsTable({ campaigns }: { campaigns: Campaign[] }) {
  if (!campaigns.length) return <EmptyState icon={Megaphone} title="Nenhuma campanha ainda" />;
  return (
    <div className="rounded-lg border border-[--border] overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="border-[--border] hover:bg-transparent">
            <TableHead className="text-[--muted-foreground]">Canal</TableHead>
            <TableHead className="text-[--muted-foreground]">Status</TableHead>
            <TableHead className="text-[--muted-foreground]">Enviado em</TableHead>
            <TableHead className="text-[--muted-foreground]">Aberto</TableHead>
            <TableHead className="text-[--muted-foreground]">Respondido</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {campaigns.map((c) => (
            <TableRow key={c.id} className="border-[--border] hover:bg-[--secondary]">
              <TableCell className="text-white">{CHANNEL_LABELS[c.channel] ?? c.channel}</TableCell>
              <TableCell><StatusPill status={c.status} /></TableCell>
              <TableCell className="text-[--muted-foreground]">{c.sent_at ? new Date(c.sent_at).toLocaleDateString("pt-BR") : "—"}</TableCell>
              <TableCell className="text-[--muted-foreground]">{c.opened_at ? "✓" : "—"}</TableCell>
              <TableCell className="text-[--muted-foreground]">{c.replied_at ? "✓" : "—"}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
