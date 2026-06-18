import { ServiceCard } from "@/components/services/service-card";

const SERVICES = [
  { name: "Supabase", key: "supabase" },
  { name: "Anthropic", key: "anthropic" },
  { name: "Resend", key: "resend" },
  { name: "Apify", key: "apify" },
  { name: "Firecrawl", key: "firecrawl" },
  { name: "Evolution API", key: "evolution" },
  { name: "Lovable", key: "lovable" },
];

export default async function ServicesPage() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL ? "http://localhost:3000" : ""}/api/health`, {
    cache: "no-store",
  }).catch(() => null);
  const healthData = res?.ok ? await res.json() : {};

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Serviços</h1>
        <p className="mt-0.5 text-sm text-[--muted-foreground]">Status das conexões externas</p>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {SERVICES.map((s) => (
          <ServiceCard key={s.key} name={s.name} status={healthData[s.key] ?? { status: "unknown", latencyMs: null }} />
        ))}
      </div>
    </div>
  );
}
