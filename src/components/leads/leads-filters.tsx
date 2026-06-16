"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Search, X } from "lucide-react";
import { useCallback } from "react";

export function LeadsFilters() {
  const router = useRouter();
  const params = useSearchParams();

  const update = useCallback((key: string, value: string) => {
    const p = new URLSearchParams(params.toString());
    if (value) p.set(key, value); else p.delete(key);
    router.push(`/leads?${p.toString()}`);
  }, [params, router]);

  const clear = () => router.push("/leads");

  return (
    <div className="flex flex-wrap gap-3">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[--muted-foreground]" />
        <Input
          placeholder="Buscar por nome..."
          className="pl-9 w-52 bg-[--card] border-[--border]"
          defaultValue={params.get("search") ?? ""}
          onChange={(e) => update("search", e.target.value)}
        />
      </div>
      <Select defaultValue={params.get("status") ?? ""} onValueChange={(v) => update("status", v === "all" ? "" : v)}>
        <SelectTrigger className="w-44 bg-[--card] border-[--border]">
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Todos</SelectItem>
          <SelectItem value="prospectado">Prospectado</SelectItem>
          <SelectItem value="diagnosticado">Diagnosticado</SelectItem>
          <SelectItem value="proposta_enviada">Proposta enviada</SelectItem>
          <SelectItem value="respondido">Respondido</SelectItem>
          <SelectItem value="convertido">Convertido</SelectItem>
          <SelectItem value="descartado">Descartado</SelectItem>
        </SelectContent>
      </Select>
      <Input
        placeholder="Cidade"
        className="w-36 bg-[--card] border-[--border]"
        defaultValue={params.get("city") ?? ""}
        onChange={(e) => update("city", e.target.value)}
      />
      <Input
        placeholder="Nicho"
        className="w-36 bg-[--card] border-[--border]"
        defaultValue={params.get("niche") ?? ""}
        onChange={(e) => update("niche", e.target.value)}
      />
      {params.toString() && (
        <Button variant="ghost" size="sm" onClick={clear} className="text-[--muted-foreground]">
          <X className="h-4 w-4 mr-1" /> Limpar
        </Button>
      )}
    </div>
  );
}
