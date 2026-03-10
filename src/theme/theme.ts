import type { COLOR_FAMILIES, SHADES } from './colors';

export type Shade = (typeof SHADES)[number];
export type ColorFamily = (typeof COLOR_FAMILIES)[number];

export type FamilyPalette = Record<Shade, string>;

export interface ThemeSelection {
  brand: { family: ColorFamily; shade: Shade };
  primary: { family: ColorFamily; shade: Shade };
}

export const DEFAULT_THEME: ThemeSelection = {
  brand: { family: 'slate', shade: '800' },
  primary: { family: 'blue', shade: '600' },
};