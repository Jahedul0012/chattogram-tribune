export const THEME_PRESETS = [
  {
    id: 'jannah-classic',
    name: 'Jannah Editorial',
    badge: 'Recommended',
    description:
      'Signature magazine-newsroom aesthetic with a dark slate utility bar, bold serif masthead, 5-card hero mosaic, and alternating showcase blocks.',
    preview: {
      topBar: '#0F172A',
      headerBg: '#FFFFFF',
      navBg: '#111827',
      pageBg: '#F8FAFC',
      cardBg: '#FFFFFF',
    },
  },
  {
    id: 'jannah-dark-header',
    name: 'Jannah Metro Dark',
    badge: 'High Contrast',
    description:
      'Deep obsidian masthead and navigation bar paired with crisp elevated story cards and dramatic dark editorial showcases.',
    preview: {
      topBar: '#020617',
      headerBg: '#0B0F19',
      navBg: '#111827',
      pageBg: '#F1F5F9',
      cardBg: '#FFFFFF',
    },
  },
  {
    id: 'tribune-broadsheet',
    name: 'Classic Broadsheet',
    badge: 'Print Heritage',
    description:
      'Timeless warm newsprint paper surface, hairline column rules, and authoritative broadsheet typography.',
    preview: {
      topBar: '#1C1917',
      headerBg: '#FAF9F6',
      navBg: '#FAF9F6',
      pageBg: '#FAF9F6',
      cardBg: '#FFFFFF',
    },
  },
  {
    id: 'dhaka-modern',
    name: 'Modern Newsroom',
    badge: 'Minimalist',
    description:
      'Airy high-speed digital portal layout with soft neutral surfaces, clean typography, and rounded media cards.',
    preview: {
      topBar: '#18181B',
      headerBg: '#FFFFFF',
      navBg: '#FFFFFF',
      pageBg: '#FFFFFF',
      cardBg: '#FAFAFA',
    },
  },
];

export const ACCENT_PRESETS = [
  { name: 'Tribune Crimson', hex: '#E11D2E', dark: '#BE1221' },
  { name: 'Jannah Royal Blue', hex: '#0284C7', dark: '#0369A1' },
  { name: 'Bay Emerald', hex: '#0F766E', dark: '#115E59' },
  { name: 'Editorial Indigo', hex: '#4338CA', dark: '#3730A3' },
  { name: 'Metro Amber', hex: '#B45309', dark: '#92400E' },
  { name: 'Charcoal Ink', hex: '#18181B', dark: '#09090B' },
];

export const HERO_STYLES = [
  {
    id: 'jannah-mosaic',
    name: 'Jannah 5-Card Mosaic',
    description: 'Asymmetric dark-overlay hero grid with lead spotlight + 4 visual feature tiles.',
  },
  {
    id: 'editorial-3col',
    name: 'Editorial 3-Column',
    description: 'Classic broadsheet front page with left feature, centre lead, and live sidebar.',
  },
  {
    id: 'magazine-spotlight',
    name: 'Magazine Spotlight',
    description: 'Cinematic wide lead banner paired with stacked visual quick-reads.',
  },
];

export const CARD_STYLES = [
  { id: 'elevated', name: 'Elevated Cards', description: 'Crisp borders with subtle depth and hover lift.' },
  { id: 'flat', name: 'Editorial Hairline', description: 'Sharp newspaper-style borders with zero shadow.' },
  { id: 'rounded', name: 'Soft Rounded', description: 'Modern rounded corners for photos and story cards.' },
];

function darkenHex(hex) {
  const match = /^#?([0-9a-f]{6})$/i.exec(String(hex || '').trim());
  if (!match) return '#BE1221';
  const num = parseInt(match[1], 16);
  const r = Math.max(0, ((num >> 16) & 255) - 28);
  const g = Math.max(0, ((num >> 8) & 255) - 28);
  const b = Math.max(0, (num & 255) - 28);
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase()}`;
}

export function resolveThemeConfig(settings = {}) {
  const presetIds = new Set(THEME_PRESETS.map((p) => p.id));
  const preset = presetIds.has(settings.themePreset) ? settings.themePreset : 'jannah-classic';
  const accent = /^#[0-9a-f]{6}$/i.test(String(settings.accentColor || '').trim())
    ? settings.accentColor.trim()
    : '#E11D2E';
  const presetMatch = ACCENT_PRESETS.find((a) => a.hex.toLowerCase() === accent.toLowerCase());
  const accentDark = presetMatch ? presetMatch.dark : darkenHex(accent);

  const heroStyle = HERO_STYLES.some((h) => h.id === settings.heroStyle)
    ? settings.heroStyle
    : 'jannah-mosaic';
  const cardStyle = CARD_STYLES.some((c) => c.id === settings.cardStyle)
    ? settings.cardStyle
    : 'elevated';
  const darkModeDefault = ['light', 'dark', 'system'].includes(settings.darkModeDefault)
    ? settings.darkModeDefault
    : 'light';

  return {
    preset,
    accent,
    accentDark,
    heroStyle,
    cardStyle,
    darkModeDefault,
    showTicker: settings.showTicker !== false,
    showPortWidget: settings.showPortWidget !== false,
    showSampleBadge: Boolean(settings.showSampleBadge),
  };
}
