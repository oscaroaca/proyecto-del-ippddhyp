import Image from "next/image";

type Props = {
  collapsed?: boolean;
};

export default function Brand({ collapsed = false }: Props) {
  return (
    <div className="flex items-center gap-3">
      {/* Icono (SVG o PNG) */}
      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl bg-white ring-1 ring-slate-200">
        {/* Opción A: si tienes la casita en SVG como archivo */}
        <Image
          src="/brand/casita.svg"
          alt="Instituto - logotipo"
          fill
          className="object-contain p-1"
          priority
        />
      </div>

      {/* Texto */}
      {!collapsed && (
        <div className="leading-tight">
          <div className="text-[12px] font-semibold text-slate-900">
            Instituto para la Protección
          </div>
          <div className="text-[12px] font-semibold text-slate-900">
            de Personas Defensoras
          </div>
          <div className="text-[12px] font-semibold text-slate-900">
            de Derechos Humanos y Periodistas
          </div>
        </div>
      )}
    </div>
  );
}