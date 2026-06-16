import { GlobalPauseToggle } from "@/components/settings/global-pause-toggle";
import { createClient } from "@/lib/supabase/server";

const ENV_VARS = [
  { key: "NEXT_PUBLIC_SUPABASE_URL", label: "Supabase URL", public: true },
  { key: "NEXT_PUBLIC_SUPABASE_ANON_KEY", label: "Supabase Anon Key" },
  { key: "SUPABASE_SERVICE_ROLE_KEY", label: "Supabase Service Role" },
  { key: "ANTHROPIC_API_KEY", label: "Anthropic API Key" },
  { key: "RESEND_API_KEY", label: "Resend API Key" },
  { key: "CRON_SECRET", label: "Cron Secret" },
];

function maskValue(val: string | undefined): string {
  if (!val) return "⚠ não definida";
  if (val.length <= 8) return "****";
  return `${"*".repeat(val.length - 4)}${val.slice(-4)}`;
}

export default async function SettingsPage() {
  const supabase = await createClient();
  const { data: config } = await supabase.from("system_config").select("value").eq("key", "global_pause").single();
  const isPaused = config?.value === true;

  return (
    <div className="space-y-8 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="mt-0.5 text-sm text-[--muted-foreground]">Configurações e variáveis de ambiente</p>
      </div>

      <div className="space-y-3">
        <h2 className="text-sm font-semibold text-white">Controle do pipeline</h2>
        <GlobalPauseToggle isPaused={isPaused} />
      </div>

      <div className="space-y-3">
        <h2 className="text-sm font-semibold text-white">Variáveis de ambiente</h2>
        <div className="rounded-lg border border-[--border] divide-y divide-[--border]">
          {ENV_VARS.map(({ key, label }) => {
            const val = process.env[key];
            return (
              <div key={key} className="flex items-center justify-between px-4 py-3">
                <div>
                  <p className="text-sm text-white">{label}</p>
                  <p className="text-xs text-[--muted-foreground]">{key}</p>
                </div>
                <code className="text-xs font-mono text-orange-400 bg-orange-500/10 px-2 py-1 rounded">
                  {maskValue(val)}
                </code>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
