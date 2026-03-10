"use client";

import { Bell, Search, Menu } from "lucide-react";
import { useSidebar } from "./sidebar-context";

export default function Topbar() {
  const { toggle } = useSidebar();

  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="flex w-full items-center justify-between px-6 py-3">
        {/* Left: hamburger + breadcrumb */}
        <div className="flex items-center gap-3">
          <button
            aria-label="Abrir/cerrar menú"
            title="Menú"
            onClick={toggle}
            className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white hover:bg-slate-50"
          >
            <Menu className="h-5 w-5 text-slate-700" />
          </button>

          <div className="text-sm text-slate-600">
            <span className="text-slate-500">Sistema</span>
            <span className="mx-2 text-slate-300">/</span>
            <span className="font-semibold text-slate-900">Panel</span>
          </div>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 md:flex">
            <Search className="h-4 w-4 text-slate-400" />
            <input
              className="w-64 bg-transparent text-sm outline-none placeholder:text-slate-400"
              placeholder="Buscar..."
            />
          </div>

          <button
            aria-label="Notificaciones"
            title="Notificaciones"
            className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white hover:bg-slate-50"
          >
            <Bell className="h-4 w-4 text-slate-600" />
          </button>

          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2">
            <div className="h-7 w-7 rounded-full bg-slate-200" />
            <div className="text-xs leading-4">
              <div className="font-semibold text-slate-900">Usuario</div>
              <div className="text-slate-500">admin</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}