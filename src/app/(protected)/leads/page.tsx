import { getLeads } from "@/lib/queries/leads";
import { LeadsTable } from "@/components/leads/leads-table";
import { LeadsFilters } from "@/components/leads/leads-filters";
import type { LeadFilters } from "@/types";

interface Props {
  searchParams: Promise<{ status?: string; city?: string; niche?: string; minScore?: string; search?: string }>;
}

export default async function LeadsPage({ searchParams }: Props) {
  const params = await searchParams;
  const filters: LeadFilters = {
    status: params.status as LeadFilters["status"],
    city: params.city,
    niche: params.niche,
    minScore: params.minScore ? Number(params.minScore) : undefined,
    search: params.search,
  };

  const leads = await getLeads(filters);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Leads</h1>
          <p className="mt-0.5 text-sm text-[--muted-foreground]">{leads.length} leads encontrados</p>
        </div>
      </div>
      <LeadsFilters />
      <LeadsTable leads={leads} />
    </div>
  );
}
