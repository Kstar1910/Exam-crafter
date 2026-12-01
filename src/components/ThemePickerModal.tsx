import React, { useState, useRef, useEffect } from 'react';
import { Palette, Check, X, Sparkles, Sliders, RefreshCw, Eye } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { COLOR_THEMES, ColorTheme } from '../types/theme';

export const ThemePickerModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const {
    currentTheme,
    themeId,
    setThemeId,
    paperAccentStyle,
    setPaperAccentStyle,
    customHex,
    setCustomHex,
    applyCustomColor,
    resetTheme,
  } = useTheme();

  const popoverRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (popoverRef.current && !popoverRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen]);

  return (
    <div className="relative no-print" ref={popoverRef}>
      {/* Theme Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center gap-2 px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 shadow-2xs transition-all cursor-pointer"
        title="Customize App & Paper Colors"
      >
        <span
          className="w-3.5 h-3.5 rounded-full ring-2 ring-white shadow-xs shrink-0"
          style={{ backgroundColor: currentTheme.primary }}
        />
        <Palette className="w-4 h-4 text-slate-500" />
        <span className="hidden sm:inline">Theme</span>
        <span className="text-[11px] font-normal text-slate-400 hidden md:inline">
          ({currentTheme.name})
        </span>
      </button>

      {/* Popover Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl border border-slate-200 shadow-2xl p-4 sm:p-5 z-50 animate-in fade-in zoom-in-95 duration-150">
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center text-white"
                style={{ backgroundColor: currentTheme.primary }}
              >
                <Palette className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">Color Palette & Styling</h3>
                <p className="text-[11px] text-slate-500">Customize app branding & printed paper look</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Color Themes Grid */}
          <div className="py-3">
            <label className="text-xs font-bold text-slate-700 block mb-2 uppercase tracking-wider">
              Curated Academic Themes
            </label>
            <div className="grid grid-cols-2 gap-2 max-h-56 overflow-y-auto pr-1">
              {COLOR_THEMES.map((theme) => {
                const isSelected = themeId === theme.id;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => setThemeId(theme.id)}
                    className={`flex items-center gap-2.5 p-2 rounded-xl text-left border transition-all cursor-pointer ${
                      isSelected
                        ? 'border-slate-900 bg-slate-50 ring-2'
                        : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50/70'
                    }`}
                    style={{
                      borderColor: isSelected ? theme.primary : undefined,
                    }}
                  >
                    <span
                      className="w-5 h-5 rounded-full shrink-0 flex items-center justify-center text-white shadow-2xs"
                      style={{ backgroundColor: theme.primary }}
                    >
                      {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-semibold text-slate-900 truncate">
                        {theme.name}
                      </div>
                      <div className="text-[10px] text-slate-500 truncate">
                        {theme.tag}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Custom School Hex Color */}
          <div className="pt-3 border-t border-slate-100">
            <label className="text-xs font-bold text-slate-700 block mb-1.5 uppercase tracking-wider">
              Exact School Brand Color (Hex)
            </label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={customHex}
                onChange={(e) => {
                  setCustomHex(e.target.value);
                  applyCustomColor(e.target.value);
                }}
                className="w-9 h-9 rounded-lg border border-slate-200 cursor-pointer p-0.5 bg-white"
                title="Pick custom color"
              />
              <input
                type="text"
                value={customHex}
                onChange={(e) => {
                  const val = e.target.value;
                  setCustomHex(val);
                  if (/^#([0-9A-F]{3}){1,2}$/i.test(val)) {
                    applyCustomColor(val);
                  }
                }}
                placeholder="#4f46e5"
                className="flex-1 px-3 py-1.5 text-xs font-mono bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:bg-white"
              />
              <button
                type="button"
                onClick={() => applyCustomColor(customHex)}
                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-white transition-opacity"
                style={{ backgroundColor: currentTheme.primary }}
              >
                Apply
              </button>
            </div>
          </div>

          {/* Paper Presentation Style */}
          <div className="pt-3 mt-3 border-t border-slate-100">
            <label className="text-xs font-bold text-slate-700 block mb-1.5 uppercase tracking-wider">
              Exam Paper Header Style
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { id: 'classic', label: 'Classic B&W', desc: 'Standard exam' },
                { id: 'accent-border', label: 'Color Line', desc: 'Themed borders' },
                { id: 'tinted-header', label: 'Tinted Box', desc: 'School header' },
              ].map((style) => (
                <button
                  key={style.id}
                  type="button"
                  onClick={() => setPaperAccentStyle(style.id as any)}
                  className={`p-2 rounded-xl text-center border text-xs transition-all cursor-pointer ${
                    paperAccentStyle === style.id
                      ? 'border-slate-900 bg-slate-100/90 font-bold text-slate-950 shadow-2xs'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <div className="truncate">{style.label}</div>
                  <div className="text-[10px] font-normal text-slate-400 truncate">
                    {style.desc}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Reset Action */}
          <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between">
            <button
              type="button"
              onClick={resetTheme}
              className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800 font-medium"
            >
              <RefreshCw className="w-3 h-3" />
              Reset to Default (Royal Indigo)
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="px-3 py-1 rounded-lg text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
