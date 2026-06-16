import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <p className="text-6xl font-bold text-orange-500">404</p>
      <h2 className="mt-4 text-lg font-semibold text-white">Página não encontrada</h2>
      <Button asChild className="mt-6">
        <Link href="/">Voltar ao dashboard</Link>
      </Button>
    </div>
  );
}
