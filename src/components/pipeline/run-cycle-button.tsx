"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Play, Loader2 } from "lucide-react";
import { toast } from "sonner";

export function RunCycleButton() {
  const [loading, setLoading] = useState(false);

  async function handleRun() {
    setLoading(true);
    try {
      const res = await fetch("/api/trigger/pipeline", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ triggeredBy: "dashboard-manual" }),
      });

      if (!res.ok) throw new Error("Falha ao enfileirar ciclo");
      toast.success("Ciclo enfileirado com sucesso", {
        description: "O agent-hatrix irá iniciar em instantes.",
      });
    } catch (err) {
      toast.error("Erro ao disparar pipeline", {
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
      className="bg-orange-500 hover:bg-orange-600 text-black font-semibold"
    >
      {loading ? (
        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
      ) : (
        <Play className="h-4 w-4 mr-2" />
      )}
      Run Cycle
    </Button>
  );
}
