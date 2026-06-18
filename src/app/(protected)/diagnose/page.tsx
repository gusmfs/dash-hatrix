import { DiagnoseForm } from "@/components/diagnose/diagnose-form";

export default function DiagnosePage() {
  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-white">Diagnóstico avulso</h1>
        <p className="mt-0.5 text-sm text-[--muted-foreground]">
          Gere um diagnóstico de negócio manualmente via Anthropic
        </p>
      </div>
      <DiagnoseForm />
    </div>
  );
}
