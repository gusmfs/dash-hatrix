import { ServiceCard } from "./service-card";
import type { ServiceStatus } from "@/types";

export function ServicesGrid({ services }: { services: Array<{ name: string; status: ServiceStatus }> }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {services.map((s) => <ServiceCard key={s.name} name={s.name} status={s.status} />)}
    </div>
  );
}
