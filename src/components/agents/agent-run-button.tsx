"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Play, Loader2 } from "lucide-react";
import { toast } from "sonner";
import type { AgentName } from "@/types";

const AGENT_LABELS: Record<AgentName, string> = {
  scout: "Scout",
  diagnoser: "Diagnoser",
  builder: "Builder",
  pitcher: "Pitcher",
  "diagnose-manual": "Diagnóstico",
};

export function AgentRunButton({ agent }: { agent: AgentName }) {
  const [loading, setLoading] = useState(false);

  async function handleRun() {
    setLoading(true);
    try {
      const res = await fetch(`/api/trigger/${agent}`, { method: "POST" });
      if (!res.ok) throw new Error("Falha ao enfileirar agente");
      toast.success(`${AGENT_LABELS[agent]} enfileirado`, {
        description: "O agente será executado em breve.",
      });
    } catch (err) {
      toast.error("Erro ao disparar agente", {
        description: err instanceof Error ? err.message : "Tente novamente.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Button
      onClick={handleRun}
      disabled={loading}
      variant="outline"
      className="border-orange-500/50 text-orange-500 hover:bg-orange-500/10"
    >
      {loading ? (
        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
      ) : (
        <Play className="h-4 w-4 mr-2" />
      )}
      Rodar {AGENT_LABELS[agent]}
    </Button>
  );
}
