import { colors, SHADES } from './colors';
import type { ColorFamily, Shade, ThemeSelection } from './theme';

export function getHex(family: ColorFamily, shade: Shade): string {
  const palette = (colors as any)[family] as Record<string, string> | undefined;
  const hex = palette?.[shade];
  if (!hex) throw new Error(`Color not found: ${family}-${shade}`);
  return hex;
}

function clampShadeForHover(shade: Shade): Shade {
  // Hover “UI friendly”: si ya es muy oscuro, lo dejamos en 900
  // Si no, lo subimos a 700
  const n = Number(shade);
  if (Number.isNaN(n)) return '700';
  if (n >= 900) return '900';
  return '700';
}

function relativeLuminance(hex: string) {
  const c = hex.replace('#', '');
  const r = parseInt(c.slice(0, 2), 16) / 255;
  const g = parseInt(c.slice(2, 4), 16) / 255;
  const b = parseInt(c.slice(4, 6), 16) / 255;

  const a = [r, g, b].map((v) =>
    v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)
  );

  return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2];
}

export function pickForeground(hex: string): '#000' | '#fff' {
  // Umbral práctico (sirve bien para botones y chips)
  return relativeLuminance(hex) > 0.5 ? '#000' : '#fff';
}

export function applyTheme(selection: ThemeSelection, scope?: HTMLElement | Document) {
  const target = scope ?? document;
  const root = target instanceof Document ? target.documentElement : target;

  const brand = getHex(selection.brand.family, selection.brand.shade);
  const primary = getHex(selection.primary.family, selection.primary.shade);

  const primaryHover = getHex(selection.primary.family, clampShadeForHover(selection.primary.shade));
  const ring = getHex(selection.primary.family, '400');

  root.style.setProperty('--brand', brand);
  root.style.setProperty('--brand-foreground', pickForeground(brand));

  root.style.setProperty('--primary', primary);
  root.style.setProperty('--primary-foreground', pickForeground(primary));
  root.style.setProperty('--primary-hover', primaryHover);

  root.style.setProperty('--ring', ring);

  // Opcional PRO: exportar escala completa (por si quieres backgrounds/borders)
  // (Muy útil si luego quieres usar --primary-100, etc.)
  for (const s of SHADES) {
    root.style.setProperty(`--brand-${s}`, getHex(selection.brand.family, s));
    root.style.setProperty(`--primary-${s}`, getHex(selection.primary.family, s));
  }
}