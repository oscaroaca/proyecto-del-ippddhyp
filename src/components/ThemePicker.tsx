'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { COLOR_FAMILIES, SHADES } from '@/theme/colors';
import type { ColorFamily, Shade, ThemeSelection } from '@/theme/theme';
import { DEFAULT_THEME } from '@/theme/theme';
import { applyTheme, getHex } from '@/theme/types';

type Props = {
  clientId?: string; // opcional: si tienes multi-tenant, pásalo aquí
  storageKeyPrefix?: string; // por si quieres cambiar el key
};

const safeKey = (clientId?: string, prefix = 'theme') =>
  clientId ? `${prefix}:${clientId}` : `${prefix}:default`;

function SwatchRow({
  family,
  selectedShade,
  onPickShade,
}: {
  family: ColorFamily;
  selectedShade: Shade;
  onPickShade: (shade: Shade) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {SHADES.map((s) => {
        const hex = getHex(family, s);
        const isSelected = s === selectedShade;
        return (
          <button
            key={s}
            type="button"
            onClick={() => onPickShade(s)}
            className={[
              'h-8 w-8 rounded-lg border transition',
              isSelected ? 'ring-2 ring-offset-2' : 'hover:scale-[1.03]',
            ].join(' ')}
            style={{
              backgroundColor: hex,
              borderColor: 'rgba(0,0,0,0.08)',
              // ring con variable, para ver en vivo el ring también:
              // (si todavía no está seteado, no pasa nada)
              // @ts-ignore
              ringColor: 'var(--ring)',
            }}
            title={`${family}-${s} (${hex})`}
            aria-label={`${family}-${s}`}
          />
        );
      })}
    </div>
  );
}

function FamilyGrid({
  value,
  onChange,
}: {
  value: ColorFamily;
  onChange: (family: ColorFamily) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
      {COLOR_FAMILIES.map((family) => {
        const isActive = family === value;
        const a = getHex(family, '400');
        const b = getHex(family, '600');
        const c = getHex(family, '800');

        return (
          <button
            key={family}
            type="button"
            onClick={() => onChange(family)}
            className={[
              'flex items-center justify-between rounded-xl border px-3 py-2 text-left transition',
              isActive ? 'ring-2 ring-offset-2' : 'hover:bg-zinc-50',
            ].join(' ')}
            style={{
              // @ts-ignore
              ringColor: 'var(--ring)',
            }}
          >
            <div className="min-w-0">
              <div className="truncate text-sm font-medium capitalize">{family}</div>
              <div className="text-xs text-zinc-500">50–950</div>
            </div>
            <div className="flex shrink-0 gap-1">
              <span className="h-4 w-4 rounded" style={{ background: a }} />
              <span className="h-4 w-4 rounded" style={{ background: b }} />
              <span className="h-4 w-4 rounded" style={{ background: c }} />
            </div>
          </button>
        );
      })}
    </div>
  );
}

function PreviewCard() {
  return (
    <div className="rounded-2xl border bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div
            className="flex h-9 w-9 items-center justify-center rounded-xl text-sm font-bold"
            style={{ background: 'var(--brand)', color: 'var(--brand-foreground)' }}
          >
            DX
          </div>

          <div className="leading-tight">
            <div className="text-sm font-semibold text-zinc-900">DEXONE</div>
            <div className="text-xs text-zinc-500">Theme Preview</div>
          </div>
        </div>

        <span
          className="rounded-full px-3 py-1 text-xs font-semibold"
          style={{ background: 'var(--brand)', color: 'var(--brand-foreground)' }}
        >
          Brand badge
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <button
          className="rounded-xl px-4 py-2 text-sm font-semibold shadow-sm transition"
          style={{
            background: 'var(--primary)',
            color: 'var(--primary-foreground)',
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = 'var(--primary-hover)';
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = 'var(--primary)';
          }}
          type="button"
        >
          Primary Action
        </button>

        <button
          className="rounded-xl border px-4 py-2 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-50"
          type="button"
        >
          Secondary
        </button>

        <label className="sm:col-span-2">
          <div className="mb-1 text-xs font-medium text-zinc-600">Input (focus ring)</div>
          <input
            className="w-full rounded-xl border px-3 py-2 text-sm outline-none transition"
            placeholder="Click me and see the ring…"
            onFocus={(e) => {
              e.currentTarget.style.boxShadow = '0 0 0 3px var(--ring)';
              e.currentTarget.style.borderColor = 'var(--ring)';
            }}
            onBlur={(e) => {
              e.currentTarget.style.boxShadow = 'none';
              e.currentTarget.style.borderColor = 'rgba(0,0,0,0.15)';
            }}
          />
        </label>

        <div className="sm:col-span-2 flex items-center gap-2">
          <span
            className="rounded-lg px-2 py-1 text-xs font-semibold"
            style={{ background: 'var(--primary)', color: 'var(--primary-foreground)' }}
          >
            Primary chip
          </span>
          <span className="text-xs text-zinc-500">Primary + Brand separadas, más limpio.</span>
        </div>
      </div>
    </div>
  );
}

export default function ThemePicker({ clientId, storageKeyPrefix }: Props) {
  const storageKey = useMemo(
    () => safeKey(clientId, storageKeyPrefix ?? 'theme'),
    [clientId, storageKeyPrefix]
  );

  const [selection, setSelection] = useState<ThemeSelection>(DEFAULT_THEME);

  // Load theme
  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (!raw) {
        applyTheme(DEFAULT_THEME);
        return;
      }
      const parsed = JSON.parse(raw) as ThemeSelection;
      setSelection(parsed);
      applyTheme(parsed);
    } catch {
      applyTheme(DEFAULT_THEME);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageKey]);

  // Apply + persist
  useEffect(() => {
    applyTheme(selection);
    try {
      localStorage.setItem(storageKey, JSON.stringify(selection));
    } catch {
      // ignore storage errors
    }
  }, [selection, storageKey]);

  const setBrandFamily = (family: ColorFamily) =>
    setSelection((s) => ({ ...s, brand: { ...s.brand, family } }));

  const setBrandShade = (shade: Shade) =>
    setSelection((s) => ({ ...s, brand: { ...s.brand, shade } }));

  const setPrimaryFamily = (family: ColorFamily) =>
    setSelection((s) => ({ ...s, primary: { ...s.primary, family } }));

  const setPrimaryShade = (shade: Shade) =>
    setSelection((s) => ({ ...s, primary: { ...s.primary, shade } }));

  const onReset = () => {
    setSelection(DEFAULT_THEME);
    try {
      localStorage.removeItem(storageKey);
    } catch {
      // ignore
    }
    applyTheme(DEFAULT_THEME);
  };

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {/* LEFT: Controls */}
      <div className="rounded-2xl border bg-white p-4 shadow-sm">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <div className="text-base font-semibold text-zinc-900">Theme Picker</div>
            <div className="text-sm text-zinc-500">
              Selecciona paleta y shade para <b>Brand</b> y <b>Primary</b>.
            </div>
          </div>

          <button
            type="button"
            onClick={onReset}
            className="rounded-xl border px-3 py-2 text-sm font-semibold text-zinc-900 hover:bg-zinc-50"
          >
            Reset
          </button>
        </div>

        {/* BRAND */}
        <div className="mb-6">
          <div className="mb-2 flex items-center justify-between">
            <div className="text-sm font-semibold text-zinc-900">Brand</div>
            <div className="text-xs text-zinc-500">
              {selection.brand.family}-{selection.brand.shade} ({getHex(selection.brand.family, selection.brand.shade)})
            </div>
          </div>

          <FamilyGrid value={selection.brand.family} onChange={setBrandFamily} />

          <div className="mt-3">
            <div className="mb-2 text-xs font-medium text-zinc-600">Shades</div>
            <SwatchRow
              family={selection.brand.family}
              selectedShade={selection.brand.shade}
              onPickShade={setBrandShade}
            />
          </div>
        </div>

        {/* PRIMARY */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <div className="text-sm font-semibold text-zinc-900">Primary</div>
            <div className="text-xs text-zinc-500">
              {selection.primary.family}-{selection.primary.shade} ({getHex(selection.primary.family, selection.primary.shade)})
            </div>
          </div>

          <FamilyGrid value={selection.primary.family} onChange={setPrimaryFamily} />

          <div className="mt-3">
            <div className="mb-2 text-xs font-medium text-zinc-600">Shades</div>
            <SwatchRow
              family={selection.primary.family}
              selectedShade={selection.primary.shade}
              onPickShade={setPrimaryShade}
            />
          </div>
        </div>
      </div>

      {/* RIGHT: Preview */}
      <div className="flex flex-col gap-4">
        <PreviewCard />

        <div className="rounded-2xl border bg-white p-4 text-sm text-zinc-600 shadow-sm">
          <div className="mb-2 font-semibold text-zinc-900">Tips rápidos</div>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              <b>Primary</b> ideal en <b>600</b> (hover 700) para botones.
            </li>
            <li>
              <b>Brand</b> suele verse elegante en <b>700–800</b> si lo usas en header/sidebar.
            </li>
            <li>
              Si el UI “se siente sin contraste”, separa Brand (identidad) y Primary (acciones).
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}