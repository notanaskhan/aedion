"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LayoutDashboard, Bug, Users, FolderKanban } from "lucide-react";

type NavItem = {
  name: string;
  href: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
};

const navItems: NavItem[] = [
  { name: "Overview", href: "/overview", icon: LayoutDashboard },
  { name: "Tickets", href: "/tickets", icon: Bug },
  { name: "Teams", href: "/teams", icon: Users },
  { name: "Projects", href: "/projects", icon: FolderKanban },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex w-64 flex-col border-r bg-background/60 backdrop-blur-xl">
      {/* Logo/title → link to Overview (home) */}
      <Link href="/overview" className="flex items-center gap-3 px-5 py-5">
        <div className="grid size-10 place-items-center rounded-2xl bg-primary/10 font-bold">AI</div>
        <div className="text-sm leading-tight">
          <div className="font-semibold">Chief of Staff</div>
          <div className="text-muted-foreground">for IT Teams</div>
        </div>
      </Link>

      <nav className="flex-1 p-3">
        <ul className="space-y-1.5">
          {navItems.map(({ name, href, icon: Icon }) => {
            const active = pathname === href;
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={cn(
                    "group flex items-center gap-3 rounded-xl px-3 py-2.5 transition hover:bg-accent/60 hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
                    active && "bg-accent text-accent-foreground shadow-sm"
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  <Icon className="size-5 opacity-80" aria-hidden />
                  <span className="text-sm font-medium">{name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
