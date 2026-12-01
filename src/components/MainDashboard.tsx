import React from 'react';
import { useAuth } from '../context/AuthContext';
import { LibraryPaperItem } from '../types/auth';
import { PaperType } from '../types';
import {
  GraduationCap,
  Sparkles,
  BookOpen,
  Clock,
  Lock,
  ArrowRight,
  FileText,
  Printer,
  Download,
  Calendar,
  Layers,
  ChevronRight,
  CheckCircle,
  FolderOpen,
  Award,
} from 'lucide-react';

interface MainDashboardProps {
  recentDrafts: LibraryPaperItem[];
  onOpenStudio: (paperType?: PaperType, draftItem?: LibraryPaperItem) => void;
  onOpenLibrary: () => void;
  onPrintDraft: (draft: LibraryPaperItem) => void;
  onDownloadDraftPdf: (draft: LibraryPaperItem) => void;
  onPreviewDraft: (draft: LibraryPaperItem) => void;
}

export const MainDashboard: React.FC<MainDashboardProps> = ({
  recentDrafts,
  onOpenStudio,
  onOpenLibrary,
  onPrintDraft,
  onDownloadDraftPdf,
  onPreviewDraft,
}) => {
  const { user } = useAuth();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-200">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0a192f] via-[#112d4e] to-[#1e3a5f] text-white p-6 sm:p-8 shadow-xl border border-sky-900/40">
        <div className="absolute right-0 top-0 bottom-0 opacity-10 pointer-events-none flex items-center pr-8">
          <GraduationCap className="w-80 h-80 text-white" />
        </div>

        <div className="relative z-10 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-sky-500/20 text-sky-300 border border-sky-400/30 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Academic Session 2026–27
            </span>
            <span className="text-xs text-slate-300 font-medium">
              CBSE Affiliated • Urmi School, Sama
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white">
            Welcome back, {user?.name || 'Faculty Member'}! 👋
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
            Create syllabus-aligned CBSE examination papers, classroom worksheets, and 20-mark tutorials with automated answer keys in minutes.
          </p>

          {/* Quick Launch Buttons */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenStudio('Tutorial')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs sm:text-sm font-semibold transition-all shadow-md cursor-pointer hover:scale-[1.02]"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Create Tutorial (20M)</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenStudio('Worksheet')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold transition-all border border-white/20 cursor-pointer hover:scale-[1.02]"
            >
              <FileText className="w-4 h-4 text-sky-300" />
              <span>Create Worksheet</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenStudio('Question Paper')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold transition-all border border-white/20 cursor-pointer hover:scale-[1.02]"
            >
              <Layers className="w-4 h-4 text-emerald-300" />
              <span>Formal Exam Paper</span>
            </button>
          </div>
        </div>
      </div>

      {/* Grade Selection Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-sky-600" />
              <span>Grade Selection Grid</span>
            </h2>
            <p className="text-xs text-slate-500">
              Select the academic stage to launch the tailored assessment creator.
            </p>
          </div>
          <span className="text-xs font-semibold text-slate-500 bg-slate-200/70 px-2.5 py-1 rounded-lg">
            3 Grade Bands
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Grade 1 to 5 (Active) */}
          <div
            onClick={() => onOpenStudio()}
            className="group relative bg-white rounded-3xl p-6 border-2 border-sky-500/40 hover:border-sky-600 shadow-md hover:shadow-xl transition-all duration-200 cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  ACTIVE & READY
                </span>
                <span className="text-xs font-bold text-sky-700 bg-sky-50 px-2.5 py-0.5 rounded-full border border-sky-200">
                  CBSE Primary
                </span>
              </div>

              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white flex items-center justify-center shadow-md mb-4 group-hover:scale-105 transition-transform">
                <GraduationCap className="w-6 h-6" />
              </div>

              <h3 className="text-xl font-bold text-slate-900 group-hover:text-sky-700 transition-colors">
                Grade 1st to 5th
              </h3>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                Full syllabus alignment with NCERT & Collins Canary. Includes all 26 question types, tutorials, worksheets, and examination papers.
              </p>

              {/* Grade Chips */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5'].map((g) => (
                  <span
                    key={g}
                    className="text-[11px] font-semibold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md"
                  >
                    {g}
                  </span>
                ))}
              </div>

              {/* Supported Subjects */}
              <div className="mt-3 text-[11px] text-slate-500">
                <strong className="text-slate-700">Subjects:</strong> English, Maths, Hindi, Gujarati, EVS, Science, Social Studies
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-sky-700 group-hover:text-sky-800">
              <span>Launch Assessment Studio</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 2: Grade 6 to 8 (Disabled - Coming Soon) */}
          <div className="relative bg-slate-50/80 rounded-3xl p-6 border border-slate-200 opacity-80 cursor-not-allowed flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-300">
                  <Lock className="w-3.5 h-3.5" />
                  COMING SOON
                </span>
                <span className="text-xs font-medium text-slate-400">CBSE Middle</span>
              </div>

              <div className="w-12 h-12 rounded-2xl bg-slate-200 text-slate-400 flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6" />
              </div>

              <h3 className="text-xl font-bold text-slate-600">
                Grade 6th to 8th
              </h3>
              <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                Middle Stage curriculum integration with advanced science labs, social sciences, and language blueprints is currently in active preparation.
              </p>

              {/* Grade Chips */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {['Grade 6', 'Grade 7', 'Grade 8'].map((g) => (
                  <span
                    key={g}
                    className="text-[11px] font-medium text-slate-400 bg-slate-200/60 px-2 py-0.5 rounded-md"
                  >
                    {g}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between text-xs font-medium text-slate-400">
              <span>Available in Next Term</span>
              <Lock className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Card 3: Grade 9 to 12 (Disabled - Coming Soon) */}
          <div className="relative bg-slate-50/80 rounded-3xl p-6 border border-slate-200 opacity-80 cursor-not-allowed flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-300">
                  <Lock className="w-3.5 h-3.5" />
                  COMING SOON
                </span>
                <span className="text-xs font-medium text-slate-400">CBSE Board</span>
              </div>

              <div className="w-12 h-12 rounded-2xl bg-slate-200 text-slate-400 flex items-center justify-center mb-4">
                <Award className="w-6 h-6" />
              </div>

              <h3 className="text-xl font-bold text-slate-600">
                Grade 9th to 12th
              </h3>
              <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                Secondary & Senior Secondary CBSE Board pattern paper sets, case-study questions, and marking rubrics scheduled for future update.
              </p>

              {/* Grade Chips */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {['Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'].map((g) => (
                  <span
                    key={g}
                    className="text-[11px] font-medium text-slate-400 bg-slate-200/60 px-2 py-0.5 rounded-md"
                  >
                    {g}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between text-xs font-medium text-slate-400">
              <span>Board Exam Blueprint</span>
              <Lock className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
      </section>

      {/* Recent Drafts / Quick Resume Section */}
      <section className="space-y-4 pt-2">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
              <Clock className="w-5 h-5 text-sky-600" />
              <span>Recent Drafts & Quick Resume</span>
            </h2>
            <p className="text-xs text-slate-500">
              Pick up where you left off or print and export recently generated papers.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenLibrary}
            className="text-xs font-bold text-sky-700 hover:text-sky-900 flex items-center gap-1 cursor-pointer"
          >
            <span>View All in Library</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {recentDrafts.map((draft) => {
            const isTutorial = draft.paperType === 'Tutorial';
            const isWorksheet = draft.paperType === 'Worksheet';

            return (
              <div
                key={draft.id}
                className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                        isTutorial
                          ? 'bg-amber-50 text-amber-700 border-amber-200'
                          : isWorksheet
                          ? 'bg-sky-50 text-sky-700 border-sky-200'
                          : 'bg-indigo-50 text-indigo-700 border-indigo-200'
                      }`}
                    >
                      {draft.paperType}
                    </span>
                    <span className="text-[11px] text-slate-400 font-medium">
                      {draft.date}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-sky-700 transition-colors line-clamp-2">
                    {draft.title}
                  </h3>

                  <div className="mt-2 flex items-center gap-2 text-xs text-slate-600 font-medium">
                    <span className="font-semibold text-slate-800">{draft.grade}</span>
                    <span>•</span>
                    <span>{draft.subject}</span>
                    <span>•</span>
                    <span className="text-sky-700 font-bold">{draft.totalMarks} Marks</span>
                  </div>

                  {draft.topics && draft.topics.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1">
                      {draft.topics.slice(0, 2).map((top, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md truncate max-w-[180px]"
                        >
                          {top}
                        </span>
                      ))}
                      {draft.topics.length > 2 && (
                        <span className="text-[10px] text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded-md">
                          +{draft.topics.length - 2}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Draft Actions */}
                <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onOpenStudio(draft.paperType, draft)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 hover:text-sky-700 hover:underline cursor-pointer"
                  >
                    <span>Resume / Edit</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onPreviewDraft(draft)}
                      title="Preview paper & answer key"
                      className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onPrintDraft(draft)}
                      title="Print assessment"
                      className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDownloadDraftPdf(draft)}
                      title="Download PDF"
                      className="p-1.5 rounded-lg text-sky-600 hover:text-sky-800 hover:bg-sky-50 transition-colors cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
