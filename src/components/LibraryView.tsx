import React, { useState, useMemo } from 'react';
import { LibraryPaperItem } from '../types/auth';
import { PaperType } from '../types';
import {
  BookOpen,
  Filter,
  Search,
  Sparkles,
  FileText,
  Layers,
  ArrowRight,
  Printer,
  Download,
  Calendar,
  ChevronRight,
  ArrowLeft,
  SlidersHorizontal,
  CheckCircle,
  Eye,
  PlusCircle,
  RotateCcw,
} from 'lucide-react';

interface LibraryViewProps {
  items: LibraryPaperItem[];
  onOpenInStudio: (item: LibraryPaperItem) => void;
  onPreviewItem: (item: LibraryPaperItem) => void;
  onPrintItem: (item: LibraryPaperItem) => void;
  onDownloadItemPdf: (item: LibraryPaperItem) => void;
  onBackToDashboard: () => void;
  onNewAssessment: (type?: PaperType) => void;
}

type MainFilterTab = 'All' | 'Tutorials' | 'Worksheets' | 'Question Papers';

export const LibraryView: React.FC<LibraryViewProps> = ({
  items,
  onOpenInStudio,
  onPreviewItem,
  onPrintItem,
  onDownloadItemPdf,
  onBackToDashboard,
  onNewAssessment,
}) => {
  // 1. 3 Main Filter Tabs across the top (Tutorials | Worksheets | Question Papers | All)
  const [activeTab, setActiveTab] = useState<MainFilterTab>('Tutorials');

  // 2. Secondary Dropdown Filters for Grade (1-5) and Subject
  const [selectedGrade, setSelectedGrade] = useState<string>('All');
  const [selectedSubject, setSelectedSubject] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const gradeOptions = ['All', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5'];
  const subjectOptions = [
    'All',
    'English',
    'Mathematics',
    'Hindi',
    'Gujarati',
    'EVS',
    'Science',
    'Social Studies',
  ];

  // Filtered Items logic
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      // 1. Main Tab Filter
      if (activeTab === 'Tutorials' && item.paperType !== 'Tutorial') return false;
      if (activeTab === 'Worksheets' && item.paperType !== 'Worksheet') return false;
      if (activeTab === 'Question Papers' && item.paperType !== 'Question Paper') return false;

      // 2. Secondary Grade Dropdown Filter
      if (selectedGrade !== 'All' && item.grade !== selectedGrade) return false;

      // 3. Secondary Subject Dropdown Filter
      if (selectedSubject !== 'All' && item.subject.toLowerCase() !== selectedSubject.toLowerCase())
        return false;

      // 4. Search Query Filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchTitle = item.title.toLowerCase().includes(query);
        const matchSubject = item.subject.toLowerCase().includes(query);
        const matchGrade = item.grade.toLowerCase().includes(query);
        const matchTopics = item.topics.some((t) => t.toLowerCase().includes(query));
        if (!matchTitle && !matchSubject && !matchGrade && !matchTopics) return false;
      }

      return true;
    });
  }, [items, activeTab, selectedGrade, selectedSubject, searchQuery]);

  // Tab Counts
  const counts = useMemo(() => {
    return {
      all: items.length,
      tutorials: items.filter((i) => i.paperType === 'Tutorial').length,
      worksheets: items.filter((i) => i.paperType === 'Worksheet').length,
      questionPapers: items.filter((i) => i.paperType === 'Question Paper').length,
    };
  }, [items]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-in fade-in duration-200">
      {/* Top Breadcrumb & Action Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <button
            type="button"
            onClick={onBackToDashboard}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-sky-700 transition-colors mb-2 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Dashboard</span>
          </button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center shadow-xs">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                Assessment Repository & Library
              </h1>
              <p className="text-xs text-slate-500">
                Urmi School, Sama • CBSE Primary Section (Grades 1 to 5)
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onNewAssessment('Tutorial')}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>New Assessment</span>
          </button>
        </div>
      </div>

      {/* 1. THREE MAIN FILTER TABS ACROSS THE TOP */}
      <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-xs">
        <div className="text-xs font-bold uppercase tracking-wider text-slate-400 px-3 pt-1 pb-2">
          Assessment Category
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {/* Tutorials Tab */}
          <button
            type="button"
            onClick={() => setActiveTab('Tutorials')}
            className={`py-3 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2.5 transition-all cursor-pointer ${
              activeTab === 'Tutorials'
                ? 'bg-amber-500 text-slate-950 shadow-md ring-2 ring-amber-400/40'
                : 'bg-slate-50 hover:bg-slate-100 text-slate-700'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-900" />
            <span>Tutorials</span>
            <span
              className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                activeTab === 'Tutorials'
                  ? 'bg-slate-900 text-amber-300 font-bold'
                  : 'bg-slate-200 text-slate-700'
              }`}
            >
              {counts.tutorials}
            </span>
          </button>

          {/* Worksheets Tab */}
          <button
            type="button"
            onClick={() => setActiveTab('Worksheets')}
            className={`py-3 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2.5 transition-all cursor-pointer ${
              activeTab === 'Worksheets'
                ? 'bg-sky-600 text-white shadow-md ring-2 ring-sky-400/40'
                : 'bg-slate-50 hover:bg-slate-100 text-slate-700'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Worksheets</span>
            <span
              className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                activeTab === 'Worksheets'
                  ? 'bg-sky-900 text-sky-200 font-bold'
                  : 'bg-slate-200 text-slate-700'
              }`}
            >
              {counts.worksheets}
            </span>
          </button>

          {/* Question Papers Tab */}
          <button
            type="button"
            onClick={() => setActiveTab('Question Papers')}
            className={`py-3 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2.5 transition-all cursor-pointer ${
              activeTab === 'Question Papers'
                ? 'bg-emerald-600 text-white shadow-md ring-2 ring-emerald-400/40'
                : 'bg-slate-50 hover:bg-slate-100 text-slate-700'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Question Papers</span>
            <span
              className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                activeTab === 'Question Papers'
                  ? 'bg-emerald-900 text-emerald-200 font-bold'
                  : 'bg-slate-200 text-slate-700'
              }`}
            >
              {counts.questionPapers}
            </span>
          </button>

          {/* All Tab */}
          <button
            type="button"
            onClick={() => setActiveTab('All')}
            className={`py-3 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2.5 transition-all cursor-pointer ${
              activeTab === 'All'
                ? 'bg-slate-900 text-white shadow-md ring-2 ring-slate-400/40'
                : 'bg-slate-50 hover:bg-slate-100 text-slate-700'
            }`}
          >
            <BookOpen className="w-4 h-4 text-sky-400" />
            <span>All Past Papers</span>
            <span
              className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                activeTab === 'All'
                  ? 'bg-slate-800 text-slate-200 font-bold'
                  : 'bg-slate-200 text-slate-700'
              }`}
            >
              {counts.all}
            </span>
          </button>
        </div>
      </div>

      {/* 2. SECONDARY DROPDOWN FILTERS & SEARCH BAR */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3 flex-1">
          {/* Secondary Filter: Grade Dropdown (1-5) */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">
              Grade (1–5):
            </span>
            <select
              value={selectedGrade}
              onChange={(e) => setSelectedGrade(e.target.value)}
              className="px-3 py-2 text-xs font-semibold rounded-xl border border-slate-300 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-800 cursor-pointer"
            >
              <option value="All">All Grades (1 to 5)</option>
              {gradeOptions.slice(1).map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          {/* Secondary Filter: Subject Dropdown */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">Subject:</span>
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="px-3 py-2 text-xs font-semibold rounded-xl border border-slate-300 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-800 cursor-pointer"
            >
              <option value="All">All Subjects</option>
              {subjectOptions.slice(1).map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {/* Reset Filters */}
          {(selectedGrade !== 'All' || selectedSubject !== 'All' || searchQuery) && (
            <button
              type="button"
              onClick={() => {
                setSelectedGrade('All');
                setSelectedSubject('All');
                setSearchQuery('');
              }}
              className="text-xs text-rose-600 hover:text-rose-800 font-semibold flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Clear Filters</span>
            </button>
          )}
        </div>

        {/* Search Bar */}
        <div className="relative min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search title, topics, chapters..."
            className="w-full pl-9 pr-3.5 py-2 text-xs rounded-xl border border-slate-300 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-800"
          />
        </div>
      </div>

      {/* Results Count & Current Filter Summary */}
      <div className="flex items-center justify-between text-xs text-slate-500 px-1">
        <span>
          Showing <strong>{filteredItems.length}</strong> of {items.length} assessments in Library
        </span>
        <div className="flex items-center gap-1.5 font-medium">
          <span className="text-slate-400">Filter:</span>
          <span className="bg-slate-200/70 text-slate-700 px-2 py-0.5 rounded-md font-semibold">
            {activeTab}
          </span>
          {selectedGrade !== 'All' && (
            <span className="bg-sky-100 text-sky-800 px-2 py-0.5 rounded-md font-semibold">
              {selectedGrade}
            </span>
          )}
          {selectedSubject !== 'All' && (
            <span className="bg-purple-100 text-purple-800 px-2 py-0.5 rounded-md font-semibold">
              {selectedSubject}
            </span>
          )}
        </div>
      </div>

      {/* Grid of Past Assessments */}
      {filteredItems.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-xs">
          <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
            <Filter className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-800">No assessments found</h3>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            No papers match your current filters for {activeTab} in {selectedGrade} ({selectedSubject}).
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveTab('All');
              setSelectedGrade('All');
              setSelectedSubject('All');
              setSearchQuery('');
            }}
            className="mt-4 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold cursor-pointer"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.map((item) => {
            const isTutorial = item.paperType === 'Tutorial';
            const isWorksheet = item.paperType === 'Worksheet';

            return (
              <div
                key={item.id}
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
                          : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      }`}
                    >
                      {item.paperType}
                    </span>
                    <span className="text-[11px] text-slate-400 font-medium">{item.date}</span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-sky-700 transition-colors line-clamp-2">
                    {item.title}
                  </h3>

                  <div className="mt-2.5 flex items-center gap-2 text-xs text-slate-600">
                    <span className="font-semibold text-slate-800">{item.grade}</span>
                    <span>•</span>
                    <span className="font-medium text-slate-700">{item.subject}</span>
                    <span>•</span>
                    <span className="text-sky-700 font-bold">{item.totalMarks} Marks</span>
                  </div>

                  {/* Topics Covered */}
                  {item.topics && item.topics.length > 0 && (
                    <div className="mt-3.5 space-y-1">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        Topics Covered:
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {item.topics.slice(0, 3).map((topic, i) => (
                          <span
                            key={i}
                            className="text-[10px] text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md truncate max-w-[200px]"
                          >
                            {topic}
                          </span>
                        ))}
                        {item.topics.length > 3 && (
                          <span className="text-[10px] text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded-md">
                            +{item.topics.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Card Footer Actions */}
                <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onOpenInStudio(item)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 hover:text-sky-700 hover:underline cursor-pointer"
                  >
                    <span>Open in Studio</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onPreviewItem(item)}
                      title="Quick Preview"
                      className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onPrintItem(item)}
                      title="Print assessment paper"
                      className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDownloadItemPdf(item)}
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
      )}
    </div>
  );
};
