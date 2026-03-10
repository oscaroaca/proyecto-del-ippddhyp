"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Home, Users, Settings } from "lucide-react";
import { useSidebar } from "./sidebar-context";
import { Palette } from "lucide-react"; // el icono que prefieras
import Brand from "./Brand";

const items = [
  { href: "/", label: "Inicio", icon: Home },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/users", label: "Usuarios", icon: Users },
  { href: "/settings", label: "Configuración", icon: Settings },
  { href: "/settings/theme", label: "Tema", icon: Palette },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { collapsed } = useSidebar();

  return (
    <aside
      className={[
        "border-r border-slate-200 bg-white/80 transition-all duration-200",
        collapsed ? "w-20" : "w-72",
        "hidden md:block",
        ].join(" ")}
    >
      <div className="flex h-full flex-col">
        {/*
        <div className="px-5 py-5">
            <Brand collapsed={collapsed} />
        </div>
        */}
        <div className="px-5 py-5">
            {/* Altura fija para evitar salto */}
            <div className="h-14">
                <div className="flex h-14 items-center gap-3">
                {/* Casita (siempre en el mismo lugar) */}
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-slate-900 text-white">
                    {/* Aquí irá tu casita SVG */}
                    <span className="text-base font-semibold">DX</span>
                </div>

                {/* Texto (no se desmonta; se anima) */}
                <div
                    className={[
                    "overflow-hidden whitespace-nowrap transition-all duration-200 ease-out",
                    collapsed ? "w-0 opacity-0 -translate-x-2" : "w-[140px] opacity-100 translate-x-0",
                    ].join(" ")}
                >
                    <div className="text-[12px] font-semibold leading-4 text-slate-900">
                    DEXONE
                    </div>
                    <div className="text-[12px] font-semibold leading-4 text-slate-900">
                    Sistema ERP
                    </div>
                    <div className="text-[12px] font-semibold leading-4 text-slate-900">
                    Logistica & Despacho
                    </div>
                </div>
                </div>
            </div>
        </div>

        <div className="px-3">
          {!collapsed && (
            <div className="my-2 px-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Menú
            </div>
          )}

          <nav className="space-y-1">
            {items.map((it) => {
              const active = pathname === it.href;
              const Icon = it.icon;

              return (
                <Link
                  key={it.href}
                  href={it.href}
                  title={it.label}
                  className={[
                        "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition",
                        active ? "sidebar-link--active" : "sidebar-link-hover hover:bg-gray-200/60",
                        collapsed ? "justify-center" : "",
                    ].join(" ")}
                    style={
                        active
                        ? { backgroundColor: "var(--primary)", color: "var(--primary-foreground)" }
                        : undefined
                    }
                >
                  <Icon
                    className={[
                      "h-4 w-4",
                      active ? "sidebar-link--active" : "sidebar-link-hover hover:bg-gray-200/60",
                    ].join(" ")}
                  />
                  {!collapsed && <span className="font-medium">{it.label}</span>}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto border-t border-slate-200 px-5 py-4">
          {!collapsed ? (
            <div className="text-xs text-slate-500">
              v0.1 • <span className="font-medium text-slate-700">UI Starter</span>
            </div>
          ) : (
            <div className="text-xs text-slate-500 text-center">v0.1</div>
          )}
        </div>
      </div>
    </aside>
  );
}