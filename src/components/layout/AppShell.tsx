"use client";

import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { SidebarProvider } from "./sidebar-context";

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className="min-h-screen w-full bg-slate-100">
        <div className="flex min-h-screen w-full">
          <Sidebar />
          <div className="flex w-full flex-col">
            <Topbar />
            <main className="flex-1 w-full p-6">
              <div className="w-full">{children}</div>
            </main>
          </div>
        </div>
      </div>
    </SidebarProvider>
  );
}