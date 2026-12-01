import React, { useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { PaperType } from '../types';
import {
  X,
  User,
  Sparkles,
  FileText,
  Layers,
  BookOpen,
  LayoutDashboard,
  LogOut,
  ChevronRight,
  Shield,
  School,
  Award,
} from 'lucide-react';

interface SideNavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProfile: () => void;
  onSelectGenerator: (type: PaperType) => void;
  onSelectLibrary: () => void;
  onSelectDashboard: () => void;
  currentView?: string;
  currentPaperType?: string;
}

export const SideNavDrawer: React.FC<SideNavDrawerProps> = ({
  isOpen,
  onClose,
  onSelectProfile,
  onSelectGenerator,
  onSelectLibrary,
  onSelectDashboard,
  currentView,
  currentPaperType,
}) => {
  const { user, logout } = useAuth();

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
        onClick={onClose}
      />

      {/* Slide-out Panel */}
      <aside className="fixed inset-y-0 left-0 max-w-xs w-full bg-[#0a192f] text-white shadow-2xl flex flex-col justify-between z-10 animate-in slide-in-from-left duration-250 ease-out border-r border-sky-900/40">
        <div>
          {/* Drawer Header with School Crest & Close Button */}
          <div className="p-5 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center p-1 shrink-0 ring-2 ring-sky-400/40">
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
              <div>
                <h2 className="text-xs font-bold tracking-wider uppercase text-white">
                  URMI SCHOOL, SAMA
                </h2>
                <p className="text-[10px] text-sky-300 font-medium">Assessment Studio</p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              title="Close navigation drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Teacher Profile Mini Header */}
          <div
            onClick={() => {
              onClose();
              onSelectProfile();
            }}
            className="p-4 mx-3 my-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 cursor-pointer transition-colors group flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-400 to-indigo-600 flex items-center justify-center font-bold text-white text-sm shadow-sm ring-2 ring-white/20">
                {user?.name ? user.name.slice(0, 2).toUpperCase() : 'US'}
              </div>
              <div className="overflow-hidden">
                <div className="text-xs font-bold text-white group-hover:text-sky-300 transition-colors truncate">
                  {user?.name || 'Kalpesh Kumar'}
                </div>
                <div className="text-[10px] text-slate-400 truncate">
                  {user?.role || 'Primary Teacher'}
                </div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
          </div>

          {/* Section Label */}
          <div className="px-5 pt-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Navigation Menu
          </div>

          {/* REQUIRED DRAWER ITEMS (In strict order) */}
          <nav className="px-3 space-y-1">
            {/* 1. 👤 Teacher Profile */}
            <button
              type="button"
              onClick={() => {
                onClose();
                onSelectProfile();
              }}
              className="w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-xs font-semibold text-slate-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center group-hover:bg-sky-500 group-hover:text-white transition-colors">
                  <User className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <div className="font-semibold text-white">Teacher Profile</div>
                  <div className="text-[10px] text-slate-400 font-normal">
                    User details, school affiliation, settings
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-white" />
            </button>

            {/* 2. 📝 Tutorial (Direct shortcut) */}
            <button
              type="button"
              onClick={() => {
                onClose();
                onSelectGenerator('Tutorial');
              }}
              className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-xs font-semibold transition-colors cursor-pointer group ${
                currentView === 'studio' && currentPaperType === 'Tutorial'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-400/30'
                  : 'text-slate-200 hover:text-white hover:bg-white/10'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center group-hover:bg-amber-500 group-hover:text-slate-900 transition-colors">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <div className="font-semibold text-white flex items-center gap-1.5">
                    <span>Tutorial</span>
                    <span className="text-[9px] font-bold uppercase tracking-wider bg-amber-400/20 text-amber-300 px-1.5 py-0.2 rounded">
                      20M
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-400 font-normal">
                    Launch Tutorial paper generator
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-white" />
            </button>

            {/* 3. 📄 Worksheet (Direct shortcut) */}
            <button
              type="button"
              onClick={() => {
                onClose();
                onSelectGenerator('Worksheet');
              }}
              className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-xs font-semibold transition-colors cursor-pointer group ${
                currentView === 'studio' && currentPaperType === 'Worksheet'
                  ? 'bg-sky-500/20 text-sky-300 border border-sky-400/30'
                  : 'text-slate-200 hover:text-white hover:bg-white/10'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center group-hover:bg-sky-500 group-hover:text-white transition-colors">
                  <FileText className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <div className="font-semibold text-white">Worksheet</div>
                  <div className="text-[10px] text-slate-400 font-normal">
                    Launch Worksheet paper generator
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-white" />
            </button>

            {/* 4. 📑 Question Paper (Direct shortcut) */}
            <button
              type="button"
              onClick={() => {
                onClose();
                onSelectGenerator('Question Paper');
              }}
              className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-xs font-semibold transition-colors cursor-pointer group ${
                currentView === 'studio' && currentPaperType === 'Question Paper'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                  : 'text-slate-200 hover:text-white hover:bg-white/10'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                  <Layers className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <div className="font-semibold text-white">Question Paper</div>
                  <div className="text-[10px] text-slate-400 font-normal">
                    Launch formal Exam Paper generator
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-white" />
            </button>

            {/* 5. 📚 Library (Repository of all past papers) */}
            <button
              type="button"
              onClick={() => {
                onClose();
                onSelectLibrary();
              }}
              className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-xs font-semibold transition-colors cursor-pointer group ${
                currentView === 'library'
                  ? 'bg-purple-500/20 text-purple-300 border border-purple-400/30'
                  : 'text-slate-200 hover:text-white hover:bg-white/10'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center group-hover:bg-purple-500 group-hover:text-white transition-colors">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <div className="font-semibold text-white">Library</div>
                  <div className="text-[10px] text-slate-400 font-normal">
                    Repository of all past papers
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-white" />
            </button>
          </nav>

          {/* Quick Dashboard Link */}
          <div className="px-3 pt-3 mt-3 border-t border-white/10">
            <button
              type="button"
              onClick={() => {
                onClose();
                onSelectDashboard();
              }}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                currentView === 'dashboard'
                  ? 'bg-white/15 text-white font-bold'
                  : 'text-slate-300 hover:text-white hover:bg-white/10'
              }`}
            >
              <LayoutDashboard className="w-4 h-4 text-sky-400" />
              <span>Main Dashboard</span>
            </button>
          </div>
        </div>

        {/* Drawer Footer: School Affiliation & Logout */}
        <div className="p-4 border-t border-white/10 space-y-3">
          <div className="flex items-center gap-2 text-[11px] text-slate-400 px-1">
            <Shield className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>CBSE Affiliation No. 430043</span>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              logout();
            }}
            className="w-full py-2.5 px-3 rounded-xl bg-white/10 hover:bg-rose-500/20 hover:text-rose-300 text-slate-300 text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer border border-white/5 hover:border-rose-500/30"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out Teacher Account</span>
          </button>
        </div>
      </aside>
    </div>
  );
};
