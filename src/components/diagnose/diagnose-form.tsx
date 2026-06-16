"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Stethoscope } from "lucide-react";

export function DiagnoseForm() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [form, setForm] = useState({ url: "", name: "", niche: "", city: "", notes: "" });

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setResult("");
    try {
      const res = await fetch("/api/diagnose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok || !res.body) throw new Error("Falha na requisição");
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        setResult((r) => r + decoder.decode(value));
      }
    } catch (err) {
      setResult("Erro: " + (err instanceof Error ? err.message : "desconhecido"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="space-y-4 rounded-lg border border-[--border] bg-[--card] p-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="name">Nome do negócio *</Label>
            <Input id="name" value={form.name} onChange={update("name")} placeholder="Ex: Restaurante Sabor & Arte" required className="bg-[--background] border-[--border]" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="url">URL / site</Label>
            <Input id="url" value={form.url} onChange={update("url")} placeholder="https://..." className="bg-[--background] border-[--border]" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="niche">Nicho</Label>
            <Input id="niche" value={form.niche} onChange={update("niche")} placeholder="Ex: Restaurante, Clínica..." className="bg-[--background] border-[--border]" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="city">Cidade</Label>
            <Input id="city" value={form.city} onChange={update("city")} placeholder="Ex: São Paulo" className="bg-[--background] border-[--border]" />
          </div>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="notes">Observações</Label>
          <textarea
            id="notes"
            value={form.notes}
            onChange={update("notes")}
            rows={3}
            placeholder="Contexto adicional sobre o negócio..."
            className="w-full rounded-md border border-[--border] bg-[--background] px-3 py-2 text-sm text-white placeholder-[--muted-foreground] outline-none focus:border-orange-500 resize-none"
          />
        </div>
        <Button type="submit" disabled={loading || !form.name} className="bg-orange-500 hover:bg-orange-600 text-black font-semibold w-full">
          {loading ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Gerando diagnóstico...</> : <><Stethoscope className="h-4 w-4 mr-2" /> Gerar diagnóstico</>}
        </Button>
      </form>
      {result && (
        <div className="rounded-lg border border-[--border] bg-[--card] p-6">
          <h2 className="text-sm font-semibold text-white mb-3">Resultado</h2>
          <pre className="text-sm text-[--muted-foreground] whitespace-pre-wrap font-sans">{result}</pre>
        </div>
      )}
    </div>
  );
}
