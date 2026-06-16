import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

async function checkSupabase() {
  const start = Date.now();
  try {
    const supabase = await createClient();
    const { error } = await supabase.from("leads").select("id").limit(1);
    return { status: error ? "offline" : "online", latencyMs: Date.now() - start };
  } catch {
    return { status: "offline", latencyMs: null };
  }
}

async function checkEnvKey(key: string) {
  const start = Date.now();
  const val = process.env[key];
  return { status: val ? "online" : "offline", latencyMs: val ? Date.now() - start : null };
}

export async function GET() {
  const [supabase, anthropic, resend, apify, firecrawl, evolution, lovable] = await Promise.all([
    checkSupabase(),
    checkEnvKey("ANTHROPIC_API_KEY"),
    checkEnvKey("RESEND_API_KEY"),
    checkEnvKey("APIFY_API_KEY").catch(() => ({ status: "unknown", latencyMs: null })),
    checkEnvKey("FIRECRAWL_API_KEY").catch(() => ({ status: "unknown", latencyMs: null })),
    checkEnvKey("EVOLUTION_API_KEY").catch(() => ({ status: "unknown", latencyMs: null })),
    checkEnvKey("LOVABLE_API_KEY").catch(() => ({ status: "unknown", latencyMs: null })),
  ]);

  return NextResponse.json({ supabase, anthropic, resend, apify, firecrawl, evolution, lovable });
}
