import { getReplies } from "@/lib/queries/replies";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { EmptyState } from "@/components/ui/empty-state";
import { MessageSquare } from "lucide-react";

export default async function RepliesPage() {
  const replies = await getReplies();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Respostas</h1>
        <p className="mt-0.5 text-sm text-[--muted-foreground]">{replies.length} respostas recebidas</p>
      </div>
      {replies.length === 0 ? (
        <EmptyState icon={MessageSquare} title="Nenhuma resposta ainda" />
      ) : (
        <div className="rounded-lg border border-[--border] overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="border-[--border] hover:bg-transparent">
                <TableHead className="text-[--muted-foreground]">Canal</TableHead>
                <TableHead className="text-[--muted-foreground]">Mensagem</TableHead>
                <TableHead className="text-[--muted-foreground]">Sentimento</TableHead>
                <TableHead className="text-[--muted-foreground]">Recebido em</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {replies.map((r) => (
                <TableRow key={r.id} className="border-[--border] hover:bg-[--secondary]">
                  <TableCell className="text-white">{r.channel}</TableCell>
                  <TableCell className="text-[--muted-foreground] max-w-xs truncate">{r.content}</TableCell>
                  <TableCell className="text-[--muted-foreground]">{r.sentiment ?? "—"}</TableCell>
                  <TableCell className="text-[--muted-foreground]">{new Date(r.received_at).toLocaleDateString("pt-BR")}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
