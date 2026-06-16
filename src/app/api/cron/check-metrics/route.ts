import { NextResponse } from "next/server";
import { getLeadMetrics } from "@/lib/queries/leads";
import { sendLowResponseRateAlert } from "@/lib/email/send";
import { createClient } from "@/lib/supabase/server";

// Vercel Cron: roda em dias úteis às 18h (verifica taxa do dia)
export async function GET(request: Request) {
  const authHeader = request.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const metrics = await getLeadMetrics();
  const today = new Date().toISOString().split("T")[0];

  if (metrics.responseRate < 12) {
    // Garante que não envia mais de um alerta por dia
    const supabase = await createClient();
    const { data: existing } = await supabase
      .from("agent_logs")
      .select("id")
      .eq("agent", "diagnose-manual")
      .ilike("message", `%alerta-taxa%${today}%`)
      .limit(1);

    if (!existing || existing.length === 0) {
      await sendLowResponseRateAlert(metrics.responseRate);
      await supabase.from("agent_logs").insert({
        agent: "diagnose-manual",
        status: "warning",
        message: `alerta-taxa-${today}: ${metrics.responseRate}%`,
      });
    }
  }

  return NextResponse.json({ responseRate: metrics.responseRate, alertSent: metrics.responseRate < 12 });
}
