"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Megaphone,
  MessageSquare,
  ScrollText,
  Stethoscope,
  Search,
  Brain,
  Hammer,
  Mic,
  Server,
  Settings,
  Zap,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/", label: "Pipeline", icon: LayoutDashboard },
  { href: "/leads", label: "Leads", icon: Users },
  { href: "/campaigns", label: "Campanhas", icon: Megaphone },
  { href: "/replies", label: "Respostas", icon: MessageSquare },
  { href: "/logs", label: "Logs ao vivo", icon: ScrollText },
  { href: "/diagnose", label: "Diagnóstico", icon: Stethoscope },
  { type: "separator", label: "Agentes" },
  { href: "/agents/scout", label: "Scout", icon: Search },
  { href: "/agents/diagnoser", label: "Diagnoser", icon: Brain },
  { href: "/agents/builder", label: "Builder", icon: Hammer },
  { href: "/agents/pitcher", label: "Pitcher", icon: Mic },
  { type: "separator", label: "Sistema" },
  { href: "/services", label: "Serviços", icon: Server },
  { href: "/settings", label: "Settings", icon: Settings },
] as const;

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  }

  return (
    <aside className="flex h-full w-56 flex-col border-r border-[--border] bg-[--card]">
      {/* Logo */}
      <div className="flex h-14 items-center gap-2 border-b border-[--border] px-4">
        <Zap className="h-5 w-5 shrink-0 text-orange-500" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/hatrix-logo.png"
          alt="HATRIX"
          className="h-5 w-auto mix-blend-lighten"
        />
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-3">
        {NAV.map((item, i) => {
          if ("type" in item) {
            return (
              <p
                key={i}
                className="mt-4 mb-1 px-4 text-[10px] font-semibold uppercase tracking-widest text-[--muted-foreground]"
              >
                {item.label}
              </p>
            );
          }

          const Icon = item.icon;
          const active = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-2 text-sm transition-colors",
                active
                  ? "bg-orange-500/10 text-orange-500 font-medium"
                  : "text-[--muted-foreground] hover:bg-[--secondary] hover:text-white"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-[--border] px-4 py-3 space-y-2">
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-2 text-[11px] text-[--muted-foreground] hover:text-white transition-colors"
        >
          <LogOut className="h-3 w-3" />
          Sair
        </button>
        <p className="text-[11px] text-[--muted-foreground]">agent-hatrix · MVP</p>
      </div>
    </aside>
  );
}
