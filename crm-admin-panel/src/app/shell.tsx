//app/shell.tsx
"use client";

import { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="relative flex h-dvh bg-gray-50 dark:bg-[#0a0a0a]">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="flex flex-1 flex-col">
        <header className="sticky top-0 z-20 h-14 max-w-full border-b border-gray-200 bg-white/95 backdrop-blur-2xl dark:border-[#1e1e1e]/50 dark:bg-[#0f0f0f]/95">
          <div className="flex h-full max-w-full items-center px-4">
            <Header onMenuToggle={() => setSidebarOpen((v) => !v)} />
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-2 sm:p-4">{children}</main>
      </div>
    </div>
  );
}
