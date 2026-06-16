"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <AlertTriangle className="h-10 w-10 text-red-400 mb-4" />
      <h2 className="text-lg font-semibold text-white">Algo deu errado</h2>
      <p className="mt-1 text-sm text-[--muted-foreground] max-w-sm">{error.message}</p>
      <Button onClick={reset} variant="outline" className="mt-6">
        Tentar novamente
      </Button>
    </div>
  );
}
