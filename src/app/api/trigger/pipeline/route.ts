import { NextResponse } from "next/server";
import { createPipelineJob } from "@/lib/queries/pipeline-jobs";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  // Permite chamada do cron do Vercel (verifica secret)
  const authHeader = request.headers.get("authorization");
  const isCron = authHeader === `Bearer ${process.env.CRON_SECRET}`;
  const body = await request.json().catch(() => ({}));
  const triggeredBy = isCron ? "vercel-cron" : (body.triggeredBy ?? "dashboard");

  // Verifica se pipeline está em pausa
  const supabase = await createClient();
  const { data: config } = await supabase
    .from("system_config")
    .select("value")
    .eq("key", "global_pause")
    .single();

  if (config?.value === true) {
    return NextResponse.json({ error: "Pipeline em pausa global" }, { status: 423 });
  }

  try {
    const job = await createPipelineJob(triggeredBy);
    return NextResponse.json({ job }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Falha ao criar job" }, { status: 500 });
  }
}
