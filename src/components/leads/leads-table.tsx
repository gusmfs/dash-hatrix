import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { StatusPill } from "@/components/ui/status-pill";
import { EmptyState } from "@/components/ui/empty-state";
import { Users } from "lucide-react";
import type { Lead } from "@/types";

export function LeadsTable({ leads }: { leads: Lead[] }) {
  if (leads.length === 0) return <EmptyState icon={Users} title="Nenhum lead encontrado" description="Ajuste os filtros ou execute o Scout." />;

  return (
    <div className="rounded-lg border border-[--border] overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="border-[--border] hover:bg-transparent">
            <TableHead className="text-[--muted-foreground]">Nome</TableHead>
            <TableHead className="text-[--muted-foreground]">Cidade</TableHead>
            <TableHead className="text-[--muted-foreground]">Nicho</TableHead>
            <TableHead className="text-[--muted-foreground]">Score</TableHead>
            <TableHead className="text-[--muted-foreground]">Status</TableHead>
            <TableHead className="text-[--muted-foreground]">Canal</TableHead>
            <TableHead className="text-[--muted-foreground]">Criado em</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {leads.map((lead) => (
            <TableRow key={lead.id} className="border-[--border] hover:bg-[--secondary]">
              <TableCell className="font-medium text-white">{lead.name}</TableCell>
              <TableCell className="text-[--muted-foreground]">{lead.city ?? "—"}</TableCell>
              <TableCell className="text-[--muted-foreground]">{lead.niche ?? "—"}</TableCell>
              <TableCell className="text-white">
                {lead.score ? `R$ ${lead.score.toLocaleString("pt-BR")}` : "—"}
              </TableCell>
              <TableCell><StatusPill status={lead.status} /></TableCell>
              <TableCell className="text-[--muted-foreground]">{lead.channel ?? "—"}</TableCell>
              <TableCell className="text-[--muted-foreground]">
                {new Date(lead.created_at).toLocaleDateString("pt-BR")}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
