export type ThemeColorId =
  | 'indigo'
  | 'crimson'
  | 'emerald'
  | 'navy'
  | 'violet'
  | 'teal'
  | 'amber'
  | 'slate';

export interface ColorTheme {
  id: ThemeColorId;
  name: string;
  tag: string;
  primary: string; // e.g. #4f46e5
  primaryHover: string;
  primaryLight: string;
  primaryText: string;
  primaryBorder: string;
  ring: string;
  swatch: string; // Tailwind class or hex for preview
}

export const COLOR_THEMES: ColorTheme[] = [
  {
    id: 'indigo',
    name: 'Royal Indigo',
    tag: 'Classic Academic',
    primary: '#4f46e5',
    primaryHover: '#4338ca',
    primaryLight: '#eef2ff',
    primaryText: '#3730a3',
    primaryBorder: '#c7d2fe',
    ring: 'rgba(79, 70, 229, 0.25)',
    swatch: 'bg-indigo-600',
  },
  {
    id: 'crimson',
    name: 'Oxford Crimson',
    tag: 'Ivy League & Heritage',
    primary: '#be123c',
    primaryHover: '#9f1239',
    primaryLight: '#fff1f2',
    primaryText: '#881337',
    primaryBorder: '#fecdd3',
    ring: 'rgba(190, 18, 60, 0.25)',
    swatch: 'bg-rose-700',
  },
  {
    id: 'emerald',
    name: 'Cambridge Emerald',
    tag: 'Verdant & Science',
    primary: '#059669',
    primaryHover: '#047857',
    primaryLight: '#ecfdf5',
    primaryText: '#065f46',
    primaryBorder: '#a7f3d0',
    ring: 'rgba(5, 150, 105, 0.25)',
    swatch: 'bg-emerald-600',
  },
  {
    id: 'navy',
    name: 'Sapphire Navy',
    tag: 'Collegiate & Prestigious',
    primary: '#1d4ed8',
    primaryHover: '#1e40af',
    primaryLight: '#eff6ff',
    primaryText: '#1e3a8a',
    primaryBorder: '#bfdbfe',
    ring: 'rgba(29, 78, 216, 0.25)',
    swatch: 'bg-blue-700',
  },
  {
    id: 'violet',
    name: 'Regal Violet',
    tag: 'Arts & Humanities',
    primary: '#7c3aed',
    primaryHover: '#6d28d9',
    primaryLight: '#f5f3ff',
    primaryText: '#5b21b6',
    primaryBorder: '#ddd6fe',
    ring: 'rgba(124, 58, 237, 0.25)',
    swatch: 'bg-violet-600',
  },
  {
    id: 'teal',
    name: 'Teal Academy',
    tag: 'Modern STEM',
    primary: '#0d9488',
    primaryHover: '#0f766e',
    primaryLight: '#f0fdfa',
    primaryText: '#115e59',
    primaryBorder: '#99f6e4',
    ring: 'rgba(13, 148, 136, 0.25)',
    swatch: 'bg-teal-600',
  },
  {
    id: 'amber',
    name: 'Warm Ochre',
    tag: 'Scholarship & Warmth',
    primary: '#d97706',
    primaryHover: '#b45309',
    primaryLight: '#fffbeb',
    primaryText: '#92400e',
    primaryBorder: '#fde68a',
    ring: 'rgba(217, 119, 6, 0.25)',
    swatch: 'bg-amber-600',
  },
  {
    id: 'slate',
    name: 'Monochrome Slate',
    tag: 'Minimalist & Formal',
    primary: '#334155',
    primaryHover: '#1e293b',
    primaryLight: '#f1f5f9',
    primaryText: '#0f172a',
    primaryBorder: '#cbd5e1',
    ring: 'rgba(51, 65, 85, 0.25)',
    swatch: 'bg-slate-700',
  },
];

export interface AppThemeSettings {
  themeId: ThemeColorId;
  customHex?: string;
  paperAccentStyle: 'classic' | 'accent-border' | 'tinted-header';
}
