import React from "react";
import "@/app/globals.css";
import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex h-dvh w-full overflow-hidden">
      {/* Glassy gradient background lives here so it persists */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(1000px_600px_at_80%_-10%,hsl(var(--primary)/0.08),transparent),radial-gradient(800px_400px_at_10%_110%,hsl(var(--muted-foreground)/0.08),transparent)]" />

      {/* Persistent sidebar */}
      <Sidebar />

      {/* Main column with TopBar + canvas */}
      <section className="relative z-10 flex min-w-0 flex-1 flex-col">
        <TopBar />
        <main className="flex-1 overflow-auto">{children}</main>
      </section>
    </div>
  );
}
