import React, { useState, useRef, useEffect } from 'react';
import {
  Menu,
  Bell,
  Printer,
  RotateCcw,
  Linkedin,
  Download,
  ChevronDown,
  LayoutDashboard,
  BookOpen,
  SlidersHorizontal,
  User,
  LogOut,
  FileText,
} from 'lucide-react';
import { ThemePickerModal } from './ThemePickerModal';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

interface HeaderProps {
  onOpenNav: () => void;
  onOpenDashboard?: () => void;
  onOpenLibrary?: () => void;
  onOpenProfile?: () => void;
  currentView?: 'dashboard' | 'studio' | 'library';
  onPrint?: () => void;
  onDownloadPdf?: () => void;
  onDownloadWord?: () => void;
  onResetToDefault?: () => void;
  activeTab?: 'paper' | 'answerKey';
  setActiveTab?: (tab: 'paper' | 'answerKey') => void;
  isGenerating?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenNav,
  onOpenDashboard,
  onOpenLibrary,
  onOpenProfile,
  currentView = 'studio',
  onPrint,
  onDownloadPdf,
  onDownloadWord,
  onResetToDefault,
  activeTab = 'paper',
  isGenerating = false,
}) => {
  const { currentTheme } = useTheme();
  const { user, logout } = useAuth();
  const [showPrintMenu, setShowPrintMenu] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowPrintMenu(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setShowUserDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="app-header no-print bg-[#0a192f] text-white sticky top-0 z-40 shadow-md border-b border-sky-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left: 3-line Hamburger Menu Icon (☰) & Quick Nav Links */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenNav}
              className="p-2 rounded-xl text-slate-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer flex items-center gap-2 group ring-1 ring-white/10"
              title="Open Navigation Drawer (☰)"
            >
              <Menu className="w-5 h-5 text-sky-400 group-hover:scale-105 transition-transform" />
              <span className="text-xs font-semibold hidden sm:inline">Menu</span>
            </button>

            {/* Quick View Links */}
            <div className="hidden lg:flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10">
              {onOpenDashboard && (
                <button
                  type="button"
                  onClick={onOpenDashboard}
                  className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
                    currentView === 'dashboard'
                      ? 'bg-sky-600 text-white shadow-xs'
                      : 'text-slate-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  <span>Dashboard</span>
                </button>
              )}

              <button
                type="button"
                onClick={onOpenDashboard ? () => {} : undefined}
                className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
                  currentView === 'studio'
                    ? 'bg-sky-600 text-white shadow-xs'
                    : 'text-slate-300 hover:text-white hover:bg-white/10'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Studio</span>
              </button>

              {onOpenLibrary && (
                <button
                  type="button"
                  onClick={onOpenLibrary}
                  className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
                    currentView === 'library'
                      ? 'bg-sky-600 text-white shadow-xs'
                      : 'text-slate-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Library</span>
                </button>
              )}
            </div>
          </div>

          {/* Center: Circular Crest & URMI SCHOOL, SAMA (Clickable to Dashboard) */}
          <div
            onClick={onOpenDashboard}
            className="flex items-center gap-2.5 sm:gap-3 cursor-pointer group"
            title="Return to Dashboard"
          >
            <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-xs p-1 shrink-0 ring-2 ring-sky-400/40 group-hover:ring-sky-300 transition-all">
              {/* Urmi School Emblem SVG */}
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <circle cx="50" cy="50" r="46" fill="#0d2b45" />
                <circle cx="50" cy="50" r="42" fill="#ffffff" />
                <circle cx="50" cy="50" r="38" fill="#1b4965" />
                <path
                  d="M50 20 L60 42 L82 42 L64 56 L71 78 L50 64 L29 78 L36 56 L18 42 L40 42 Z"
                  fill="#ffd166"
                />
                <circle cx="50" cy="50" r="14" fill="#ffffff" />
                <path d="M50 38 L55 50 L45 50 Z" fill="#0d2b45" />
              </svg>
            </div>
            <div className="text-left">
              <h1 className="text-sm sm:text-base font-bold tracking-wider text-white uppercase font-sans group-hover:text-sky-300 transition-colors">
                URMI SCHOOL, SAMA
              </h1>
              <span className="text-[10px] text-sky-300/80 font-medium hidden sm:block">
                Assessment Studio • CBSE Primary
              </span>
            </div>
          </div>

          {/* Right: Actions, Theme, Print, Notifications, User */}
          <div className="flex items-center gap-2 sm:gap-3">
            <ThemePickerModal />

            {/* Reset to sample in Studio view */}
            {currentView === 'studio' && onResetToDefault && (
              <button
                type="button"
                onClick={onResetToDefault}
                title="Reset to Grade 2 English Tutorial sample"
                className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:text-white bg-white/10 hover:bg-white/20 rounded-lg transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            )}

            {/* Split / Dropdown Print & PDF Button (if in Studio) */}
            {currentView === 'studio' && onPrint && (
              <div className="relative inline-flex items-center shadow-xs rounded-lg" ref={menuRef}>
                <button
                  type="button"
                  onClick={onPrint}
                  disabled={isGenerating}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-sky-600 hover:bg-sky-500 disabled:opacity-50 rounded-l-lg transition-colors cursor-pointer"
                  title="Print assessment paper or answer key"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Print / PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowPrintMenu(!showPrintMenu)}
                  disabled={isGenerating}
                  className="px-1.5 py-1.5 text-xs text-white bg-sky-700 hover:bg-sky-600 border-l border-sky-500/50 rounded-r-lg transition-colors cursor-pointer"
                  title="More print & export options"
                >
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>

                {/* Dropdown Menu */}
                {showPrintMenu && (
                  <div className="absolute right-0 top-full mt-1.5 w-52 bg-white rounded-xl shadow-xl border border-slate-200 py-1.5 z-50 animate-in fade-in zoom-in-95 duration-150 text-slate-800 text-xs">
                    <div className="px-3 py-1 font-bold text-[10px] uppercase tracking-wider text-slate-400">
                      Export & Print ({activeTab === 'paper' ? 'Paper' : 'Answer Key'})
                    </div>
                    {onDownloadWord && (
                      <button
                        type="button"
                        onClick={() => {
                          setShowPrintMenu(false);
                          onDownloadWord();
                        }}
                        className="w-full text-left px-3 py-2 hover:bg-blue-50 text-slate-700 hover:text-blue-900 flex items-center gap-2 font-medium cursor-pointer"
                      >
                        <FileText className="w-4 h-4 text-blue-700 shrink-0" />
                        <div>
                          <div className="font-semibold text-blue-900">Download Word (.docx)</div>
                          <div className="text-[10px] text-slate-500">Times New Roman 13pt single spaced</div>
                        </div>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setShowPrintMenu(false);
                        if (onDownloadPdf) onDownloadPdf();
                      }}
                      className="w-full text-left px-3 py-2 hover:bg-sky-50 text-slate-700 hover:text-sky-800 flex items-center gap-2 font-medium cursor-pointer"
                    >
                      <Download className="w-4 h-4 text-sky-600 shrink-0" />
                      <div>
                        <div className="font-semibold">Download PDF (.pdf)</div>
                        <div className="text-[10px] text-slate-500">Save clean A4 file to computer</div>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowPrintMenu(false);
                        onPrint();
                      }}
                      className="w-full text-left px-3 py-2 hover:bg-slate-50 text-slate-700 hover:text-slate-900 flex items-center gap-2 font-medium cursor-pointer"
                    >
                      <Printer className="w-4 h-4 text-slate-600 shrink-0" />
                      <div>
                        <div className="font-semibold">Print Paper</div>
                        <div className="text-[10px] text-slate-500">Open system print dialog</div>
                      </div>
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Notification Bell with Badge */}
            <div className="relative p-1.5 text-slate-300 hover:text-white cursor-pointer rounded-lg hover:bg-white/10 transition-colors">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-[#0a192f]" />
            </div>

            {/* Teacher Profile Avatar & Dropdown */}
            <div className="relative" ref={userMenuRef}>
              <button
                type="button"
                onClick={() => setShowUserDropdown(!showUserDropdown)}
                className="flex items-center gap-2 p-1 rounded-full hover:bg-white/10 transition-colors cursor-pointer group"
                title="Teacher Profile & Settings"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-sky-400 to-indigo-600 border-2 border-white/70 flex items-center justify-center text-white text-xs font-bold shadow-xs">
                  {user?.name ? user.name.slice(0, 2).toUpperCase() : 'KK'}
                </div>
                <ChevronDown className="w-3 h-3 text-slate-400 group-hover:text-white hidden sm:block" />
              </button>

              {/* User Dropdown */}
              {showUserDropdown && (
                <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-200 py-2 z-50 animate-in fade-in zoom-in-95 duration-150 text-slate-800 text-xs">
                  <div className="px-4 py-2 border-b border-slate-100">
                    <div className="font-bold text-slate-900">{user?.name || 'Kalpesh Kumar'}</div>
                    <div className="text-[11px] text-slate-500 truncate">
                      {user?.email || 'kumarkalpesh223@gmail.com'}
                    </div>
                    <div className="mt-1 text-[10px] font-semibold text-sky-700 bg-sky-50 px-2 py-0.5 rounded-full inline-block border border-sky-100">
                      {user?.school || 'URMI SCHOOL, SAMA'}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setShowUserDropdown(false);
                      if (onOpenProfile) onOpenProfile();
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-slate-50 flex items-center gap-2.5 font-semibold text-slate-700 cursor-pointer"
                  >
                    <User className="w-4 h-4 text-sky-600" />
                    <span>Teacher Profile & Settings</span>
                  </button>

                  {onOpenDashboard && (
                    <button
                      type="button"
                      onClick={() => {
                        setShowUserDropdown(false);
                        onOpenDashboard();
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-slate-50 flex items-center gap-2.5 font-semibold text-slate-700 cursor-pointer"
                    >
                      <LayoutDashboard className="w-4 h-4 text-indigo-600" />
                      <span>Main Dashboard</span>
                    </button>
                  )}

                  {onOpenLibrary && (
                    <button
                      type="button"
                      onClick={() => {
                        setShowUserDropdown(false);
                        onOpenLibrary();
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-slate-50 flex items-center gap-2.5 font-semibold text-slate-700 cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4 text-purple-600" />
                      <span>Assessment Library</span>
                    </button>
                  )}

                  <div className="my-1 border-t border-slate-100" />

                  <button
                    type="button"
                    onClick={() => {
                      setShowUserDropdown(false);
                      logout();
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-rose-50 text-rose-600 flex items-center gap-2.5 font-semibold cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
