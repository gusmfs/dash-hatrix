import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import type { Lead, LeadFilters } from "@/types";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const supabase = await createClient();

  let query = supabase.from("leads").select("*").order("created_at", { ascending: false });

  const status = searchParams.get("status");
  const city = searchParams.get("city");
  const niche = searchParams.get("niche");
  if (status) query = query.eq("status", status);
  if (city) query = query.ilike("city", `%${city}%`);
  if (niche) query = query.ilike("niche", `%${niche}%`);

  const { data, error } = await query;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  const leads = data as Lead[];
  const headers = ["id", "name", "city", "niche", "score", "status", "channel", "created_at"];
  const rows = leads.map((l) =>
    headers.map((h) => {
      const val = l[h as keyof Lead];
      return typeof val === "string" && val.includes(",") ? `"${val}"` : (val ?? "");
    }).join(",")
  );

  const csv = [headers.join(","), ...rows].join("\n");
  const date = new Date().toISOString().split("T")[0];

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="leads-${date}.csv"`,
    },
  });
}
