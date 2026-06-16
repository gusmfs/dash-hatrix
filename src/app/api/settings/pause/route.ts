import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const { paused } = await request.json();
  const supabase = await createClient();
  const { error } = await supabase
    .from("system_config")
    .upsert({ key: "global_pause", value: Boolean(paused), updated_at: new Date().toISOString() });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ paused: Boolean(paused) });
}
