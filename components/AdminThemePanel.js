'use client';

import { Check, LayoutTemplate, Palette, Save, Sparkles } from 'lucide-react';
import { ACCENT_PRESETS, CARD_STYLES, HERO_STYLES, THEME_PRESETS } from '@/lib/themes';

export default function AdminThemePanel({ settings, setSettings, onSave, saving }) {
  const currentPreset = settings.themePreset || 'jannah-classic';
  const currentAccent = settings.accentColor || '#E11D2E';
  const currentHero = settings.heroStyle || 'jannah-mosaic';
  const currentCard = settings.cardStyle || 'elevated';
  const currentDarkDefault = settings.darkModeDefault || 'light';

  return (
    <form onSubmit={onSave} className="space-y-6 max-w-5xl">
      {/* 1. Theme Preset Selection */}
      <section className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] rounded-md p-5 sm:p-6">
        <div className="flex items-center gap-2 mb-1">
          <Sparkles className="w-5 h-5 text-[var(--accent)]" />
          <h2 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
            Theme Preset
          </h2>
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-400 mb-5">
          Choose the overall visual architecture for your newsroom header, navigation, and surfaces.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {THEME_PRESETS.map((preset) => {
            const selected = currentPreset === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => setSettings({ ...settings, themePreset: preset.id })}
                className={`text-left rounded-md border-2 p-4 transition-all ${
                  selected
                    ? 'border-[var(--accent)] bg-slate-50 dark:bg-slate-900/70 shadow-sm'
                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                {/* Miniature visual preview */}
                <div
                  className="mb-3 rounded overflow-hidden border border-slate-200 dark:border-slate-700 h-20 flex flex-col"
                  style={{ backgroundColor: preset.preview.pageBg }}
                >
                  <div className="h-2.5 w-full" style={{ backgroundColor: preset.preview.topBar }} />
                  <div
                    className="h-5 w-full flex items-center justify-center border-b border-black/10"
                    style={{ backgroundColor: preset.preview.headerBg }}
                  >
                    <span
                      className="w-16 h-1.5 rounded-full"
                      style={{
                        backgroundColor:
                          preset.preview.headerBg === '#0B0F19' ? '#FFFFFF' : '#111827',
                      }}
                    />
                  </div>
                  <div className="h-2.5 w-full" style={{ backgroundColor: preset.preview.navBg }} />
                  <div className="flex-1 p-1.5 grid grid-cols-3 gap-1.5">
                    <div
                      className="col-span-2 rounded-sm"
                      style={{ backgroundColor: currentAccent, opacity: 0.85 }}
                    />
                    <div
                      className="rounded-sm border border-black/10"
                      style={{ backgroundColor: preset.preview.cardBg }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-serif font-bold text-base text-slate-900 dark:text-white">
                    {preset.name}
                  </span>
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                      selected
                        ? 'bg-[var(--accent)] text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {selected ? 'Active' : preset.badge}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {preset.description}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. Brand Accent Color & Default Color Mode */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] rounded-md p-5 sm:p-6">
          <div className="flex items-center gap-2 mb-1">
            <Palette className="w-5 h-5 text-[var(--accent)]" />
            <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
              Brand Accent Color
            </h3>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">
            Applies to the masthead highlight, category badges, section bars, buttons, and breaking ticker.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mb-4">
            {ACCENT_PRESETS.map((swatch) => {
              const active = currentAccent.toLowerCase() === swatch.hex.toLowerCase();
              return (
                <button
                  key={swatch.hex}
                  type="button"
                  onClick={() => setSettings({ ...settings, accentColor: swatch.hex })}
                  className={`flex items-center gap-2 px-3 py-2 rounded border text-xs font-semibold transition-all ${
                    active
                      ? 'border-slate-900 dark:border-white bg-slate-50 dark:bg-slate-800'
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-300'
                  }`}
                >
                  <span
                    className="w-4 h-4 rounded-full shrink-0 flex items-center justify-center text-white"
                    style={{ backgroundColor: swatch.hex }}
                  >
                    {active && <Check className="w-2.5 h-2.5" />}
                  </span>
                  <span className="truncate text-slate-800 dark:text-slate-200">{swatch.name}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              Custom Hex:
            </label>
            <input
              type="color"
              value={/^#[0-9a-f]{6}$/i.test(currentAccent) ? currentAccent : '#E11D2E'}
              onChange={(e) => setSettings({ ...settings, accentColor: e.target.value })}
              className="w-9 h-9 rounded border border-slate-300 dark:border-slate-700 cursor-pointer bg-transparent"
            />
            <input
              type="text"
              value={currentAccent}
              onChange={(e) => setSettings({ ...settings, accentColor: e.target.value })}
              placeholder="#E11D2E"
              className="w-28 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-2.5 py-1.5 text-xs font-mono"
            />
          </div>
        </section>

        <section className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] rounded-md p-5 sm:p-6 space-y-5">
          <div>
            <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white mb-1">
              Default Reader Color Mode
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 mb-3">
              Visitors can still toggle Light/Dark mode anytime from the top bar.
            </p>
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { id: 'light', label: 'Light' },
                { id: 'dark', label: 'Dark' },
                { id: 'system', label: 'System Auto' },
              ].map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setSettings({ ...settings, darkModeDefault: mode.id })}
                  className={`py-2 px-3 rounded border text-xs font-bold uppercase tracking-wider transition-colors ${
                    currentDarkDefault === mode.id
                      ? 'bg-[var(--accent)] text-white border-[var(--accent)]'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              Homepage Module Toggles
            </h4>
            {[
              { key: 'showTicker', label: 'Show Breaking News Ticker bar' },
              { key: 'showPortWidget', label: 'Show "Port City at a Glance" live desk widget' },
              { key: 'showSampleBadge', label: 'Show "Design preview · Sample stories" notice' },
            ].map((item) => (
              <label
                key={item.key}
                className="flex items-center justify-between gap-3 py-1.5 text-sm text-slate-800 dark:text-slate-200 cursor-pointer"
              >
                <span>{item.label}</span>
                <input
                  type="checkbox"
                  checked={item.key === 'showSampleBadge' ? Boolean(settings[item.key]) : settings[item.key] !== false}
                  onChange={(e) => setSettings({ ...settings, [item.key]: e.target.checked })}
                  className="w-4 h-4 accent-[var(--accent)]"
                />
              </label>
            ))}
          </div>
        </section>
      </div>

      {/* 3. Hero Layout & Card Style */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] rounded-md p-5 sm:p-6">
          <div className="flex items-center gap-2 mb-3">
            <LayoutTemplate className="w-5 h-5 text-[var(--accent)]" />
            <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
              Homepage Hero Layout
            </h3>
          </div>
          <div className="space-y-2.5">
            {HERO_STYLES.map((hero) => {
              const active = currentHero === hero.id;
              return (
                <button
                  key={hero.id}
                  type="button"
                  onClick={() => setSettings({ ...settings, heroStyle: hero.id })}
                  className={`w-full text-left p-3 rounded border transition-colors ${
                    active
                      ? 'border-[var(--accent)] bg-slate-50 dark:bg-slate-900/70'
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-sm text-slate-900 dark:text-white">
                      {hero.name}
                    </span>
                    {active && (
                      <span className="text-[10px] font-bold uppercase text-[var(--accent)]">
                        Selected
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                    {hero.description}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        <section className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] rounded-md p-5 sm:p-6">
          <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white mb-3">
            Card Surface Style
          </h3>
          <div className="space-y-2.5">
            {CARD_STYLES.map((card) => {
              const active = currentCard === card.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setSettings({ ...settings, cardStyle: card.id })}
                  className={`w-full text-left p-3 rounded border transition-colors ${
                    active
                      ? 'border-[var(--accent)] bg-slate-50 dark:bg-slate-900/70'
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-sm text-slate-900 dark:text-white">
                      {card.name}
                    </span>
                    {active && (
                      <span className="text-[10px] font-bold uppercase text-[var(--accent)]">
                        Selected
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                    {card.description}
                  </p>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* 4. Site Watermark (জলছাপ) */}
      <section className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] rounded-md p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
              Site Watermark (জলছাপ)
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Control where your watermark image appears and how subtle or bold it looks.
            </p>
          </div>
          {(settings.watermarkUrl || '/watermark.jpg') && (
            <img
              src={settings.watermarkUrl || '/watermark.jpg'}
              alt="Watermark preview"
              className="w-12 h-12 rounded-full object-cover border border-slate-300 dark:border-slate-700 shrink-0"
            />
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {[
            { id: 'both', label: 'Background + Photos' },
            { id: 'background', label: 'Background Only' },
            { id: 'images', label: 'Photos Only' },
            { id: 'off', label: 'Off' },
          ].map((mode) => {
            const active = (settings.watermarkMode || 'both') === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => setSettings({ ...settings, watermarkMode: mode.id })}
                className={`py-2 px-3 rounded border text-xs font-bold transition-colors ${
                  active
                    ? 'bg-[var(--accent)] text-white border-[var(--accent)]'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                }`}
              >
                {mode.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
              Background Opacity: {Math.round(Number(settings.watermarkOpacity ?? 0.08) * 100)}%
            </label>
            <input
              type="range"
              min="0.03"
              max="0.25"
              step="0.01"
              value={Number(settings.watermarkOpacity ?? 0.08)}
              onChange={(e) =>
                setSettings({ ...settings, watermarkOpacity: Number(e.target.value) })
              }
              className="w-full accent-[var(--accent)]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
              Watermark Image URL
            </label>
            <input
              type="text"
              value={settings.watermarkUrl ?? '/watermark.jpg'}
              onChange={(e) => setSettings({ ...settings, watermarkUrl: e.target.value })}
              placeholder="/watermark.jpg"
              className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded px-3 py-2 text-xs"
            />
          </div>
        </div>
      </section>

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 bg-[var(--accent)] hover:bg-[var(--accent-dark)] disabled:opacity-60 text-white text-xs font-bold uppercase tracking-wider px-6 py-3 rounded transition-colors shadow-sm"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? 'Applying Theme...' : 'Save & Apply Theme'}</span>
        </button>
      </div>
    </form>
  );
}
