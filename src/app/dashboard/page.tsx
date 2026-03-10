import Card from "@/components/ui/Card";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

function Kpi({
  title,
  value,
  trend,
  subtitle,
}: {
  title: string;
  value: string;
  trend: "up" | "down";
  subtitle: string;
}) {
  const up = trend === "up";
  const TrendIcon = up ? ArrowUpRight : ArrowDownRight;

  return (
    <Card
      title={title}
      right={
        <div
          className={[
            "inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold",
            up ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700",
          ].join(" ")}
        >
          <TrendIcon className="h-3.5 w-3.5" />
          {up ? "+4.2%" : "-2.1%"}
        </div>
      }
    >
      <div className="space-y-1">
        <div className="text-3xl font-semibold tracking-tight text-slate-900">{value}</div>
        <div className="text-sm text-slate-500">{subtitle}</div>
      </div>
    </Card>
  );
}

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <Kpi title="KPI 1" value="128" trend="up" subtitle="Movimientos hoy" />
        <Kpi title="KPI 2" value="92%" trend="up" subtitle="Cumplimiento citas" />
        <Kpi title="KPI 3" value="14" trend="down" subtitle="Alertas activas" />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card title="Actividad reciente">
            <div className="space-y-3 text-sm">
              {[
                "Se creó un movimiento para contenedor MSKU1234567",
                "Se actualizó cita en terminal LBCT",
                "Se generó alerta por retraso en gate-out",
              ].map((t, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="mt-1 h-2 w-2 rounded-full bg-slate-400" />
                  <div className="text-slate-700">{t}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <Card title="Atajos">
          <div className="grid gap-2">
            <button className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-left text-sm hover:bg-slate-50">
              Crear movimiento
              <div className="text-xs text-slate-500">Alta rápida</div>
            </button>
            <button className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-left text-sm hover:bg-slate-50">
              Ver contenedores
              <div className="text-xs text-slate-500">Tracking</div>
            </button>
            <button className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-left text-sm hover:bg-slate-50">
              Reportes
              <div className="text-xs text-slate-500">KPIs y export</div>
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
}