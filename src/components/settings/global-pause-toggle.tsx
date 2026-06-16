"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { PauseCircle, PlayCircle, Loader2 } from "lucide-react";
import { toast } from "sonner";

export function GlobalPauseToggle({ isPaused }: { isPaused: boolean }) {
  const [paused, setPaused] = useState(isPaused);
  const [loading, setLoading] = useState(false);

  async function toggle() {
    setLoading(true);
    try {
      const res = await fetch("/api/settings/pause", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ paused: !paused }),
      });
      if (!res.ok) throw new Error();
      setPaused((p) => !p);
      toast.success(!paused ? "Pipeline pausado" : "Pipeline reativado");
    } catch {
      toast.error("Erro ao alterar estado do pipeline");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex items-center justify-between rounded-lg border border-[--border] bg-[--card] px-4 py-3">
      <div>
        <p className="text-sm font-medium text-white">Modo pause global</p>
        <p className="text-xs text-[--muted-foreground]">
          {paused ? "Novos envios bloqueados — análises continuam" : "Pipeline operando normalmente"}
        </p>
      </div>
      <Button
        onClick={toggle}
        disabled={loading}
        variant={paused ? "outline" : "destructive"}
        size="sm"
        className={paused ? "border-emerald-500/50 text-emerald-500 hover:bg-emerald-500/10" : ""}
      >
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : paused ? (
          <><PlayCircle className="h-4 w-4 mr-1" /> Reativar</>
        ) : (
          <><PauseCircle className="h-4 w-4 mr-1" /> Pausar</>
        )}
      </Button>
    </div>
  );
}
