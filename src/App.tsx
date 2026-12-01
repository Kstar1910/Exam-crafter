/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header';
import { ExamConfigForm } from './components/ExamConfigForm';
import { QuestionPaperView } from './components/QuestionPaperView';
import { AnswerKeyView } from './components/AnswerKeyView';
import { LoginScreen } from './components/LoginScreen';
import { MainDashboard } from './components/MainDashboard';
import { SideNavDrawer } from './components/SideNavDrawer';
import { LibraryView } from './components/LibraryView';
import { TeacherProfileModal } from './components/TeacherProfileModal';
import { AssessmentPreviewModal } from './components/AssessmentPreviewModal';
import { ExamConfig, GeneratedExamPayload, PaperType, SectionConfig } from './types';
import { INITIAL_EXAM_PAYLOAD } from './data/defaultExam';
import {
  DEFAULT_INSTRUCTIONS,
  MASTER_CBSE_QUESTION_TYPES,
  createInitial26MasterSections,
} from './data/presets';
import {
  getStoredLibraryItems,
  getRecentDrafts,
  savePaperToLibrary,
} from './data/mockLibrary';
import { LibraryPaperItem } from './types/auth';
import { formatPaperToPlainText, formatAnswerKeyToPlainText } from './utils/formatters';
import { printElement, downloadElementAsPdf } from './utils/printUtils';
import { downloadPaperAsDocx } from './utils/docxUtils';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import {
  FileText,
  KeyRound,
  AlertCircle,
  CheckCircle2,
  SlidersHorizontal,
  Sparkles,
  Info,
  BookmarkPlus,
  LayoutDashboard,
  ArrowLeft,
} from 'lucide-react';

function ExamCrafterApp() {
  const { currentTheme } = useTheme();
  const { user, isAuthenticated } = useAuth();

  // Active top-level view: 'dashboard' | 'studio' | 'library'
  const [currentView, setCurrentView] = useState<'dashboard' | 'studio' | 'library'>('dashboard');

  // Modals & Navigation state
  const [isNavDrawerOpen, setIsNavDrawerOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [previewItem, setPreviewItem] = useState<LibraryPaperItem | null>(null);

  // Library & Drafts state
  const [libraryItems, setLibraryItems] = useState<LibraryPaperItem[]>(() => getStoredLibraryItems());
  const recentDrafts = getRecentDrafts();

  // Initial sections containing all 26 Master CBSE question types (4 Tutorial core types pre-enabled for 20 Marks)
  const initialSections: SectionConfig[] = createInitial26MasterSections('Tutorial');

  const [config, setConfig] = useState<ExamConfig>({
    schoolName: 'URMI SCHOOL, SAMA',
    board: 'CBSE',
    gradeBand: 'Grade 1st to 5th',
    paperType: 'Tutorial',
    subject: 'English',
    grade: 'Grade 2',
    date: '20/10/2026',
    tutorialNumber: '1',
    examName: 'Tutorial Assessment 1',
    timeAllowed: '45 Mins',
    totalMarks: 20,
    selectedTopics: ['Common and Proper Nouns', 'Pronouns'],
    customTopicsText: '',
    grammarWritingTopics: 'Naming words (Nouns), Opposite words, Punctuation. Creative: 3 lines on My School.',
    customSource: 'NCERT Mridang Grade 2: First Day at School (poem) and Haldis Adventure (giraffe Smiley with glasses).',
    difficulty: 'Balanced',
    boardFormat: 'CBSE',
    generalInstructions: [], // strictly empty for Tutorials (Rule 1)
    sections: initialSections,
  });

  const [activeTab, setActiveTab] = useState<'paper' | 'answerKey'>('paper');
  const [examData, setExamData] = useState<GeneratedExamPayload>(INITIAL_EXAM_PAYLOAD);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedTab, setCopiedTab] = useState<'paper' | 'answerKey' | null>(null);
  const [isConfigCollapsed, setIsConfigCollapsed] = useState(false);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const handleConfigChange = (updated: Partial<ExamConfig>) => {
    setConfig((prev) => ({ ...prev, ...updated }));
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    setError(null);

    try {
      const response = await fetch('/api/generate-exam', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate assessment blueprint.');
      }

      setExamData(data);
      setActiveTab('paper');

      // Auto-save generated exam to Library as a fresh draft/paper
      const newLibItem: LibraryPaperItem = {
        id: `paper-${Date.now()}`,
        title: `${config.examName || config.paperType || 'Assessment'} (${config.grade} ${config.subject})`,
        paperType: config.paperType,
        grade: config.grade,
        subject: config.subject,
        totalMarks: config.totalMarks,
        date: config.date || '20/10/2026',
        questionCount: data.paper?.sections?.reduce(
          (acc: number, s: any) => acc + (s.questions?.length || 0),
          0
        ) || 8,
        topics: config.selectedTopics,
        config: { ...config },
        payload: data,
        isDraft: false,
        lastModified: new Date().toISOString(),
      };
      const updatedLib = savePaperToLibrary(newLibItem);
      setLibraryItems(updatedLib);

      if (data.isFallback) {
        showToast('Assessment generated via CBSE Curriculum Engine (AI servers at capacity)');
      } else if (data.isPlaceholder) {
        showToast('Generated curriculum template for Grades 6–12 (Preview mode)');
      } else {
        showToast(`${config.paperType} generated & saved to Library for Urmi School!`);
      }
    } catch (err: any) {
      console.error('Generation error:', err);
      const msg = err?.message?.includes('Failed to fetch')
        ? 'Connection momentarily delayed. Please click "Generate Assessment" again.'
        : err?.message || 'Error communicating with the assessment server.';
      setError(msg);
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePrint = (tab?: 'paper' | 'answerKey') => {
    const targetTab = tab || activeTab;
    const targetId = targetTab === 'paper' ? 'printable-exam-paper' : 'printable-answer-key';
    const title = `${config.schoolName} - ${config.subject} ${config.grade} ${
      targetTab === 'paper' ? config.paperType || 'Assessment' : 'Answer Key'
    }`;
    showToast(`Preparing print document for ${config.schoolName}...`);
    printElement(targetId, title);
  };

  const handleDownloadPdf = async (tab?: 'paper' | 'answerKey') => {
    const targetTab = tab || activeTab;
    const targetId = targetTab === 'paper' ? 'printable-exam-paper' : 'printable-answer-key';
    const cleanGrade = config.grade.replace(/\s+/g, '_');
    const filename = `${config.schoolName.replace(/[^a-zA-Z0-9]/g, '_')}_${config.subject}_${cleanGrade}_${
      targetTab === 'paper' ? config.paperType || 'Paper' : 'Answer_Key'
    }.pdf`;

    showToast('Generating high-resolution A4 PDF...');
    await downloadElementAsPdf(targetId, filename, (msg) => showToast(msg));
  };

  const handleDownloadWord = async () => {
    if (!examData?.paper) return;
    const cleanGrade = config.grade.replace(/\s+/g, '_');
    const filename = `${config.schoolName.replace(/[^a-zA-Z0-9]/g, '_')}_${config.subject}_${cleanGrade}_${
      config.paperType || 'Paper'
    }.docx`;
    showToast('Generating Word file (.docx) with Times New Roman 13pt single spacing...');
    await downloadPaperAsDocx(examData.paper, filename, (msg) => showToast(msg));
  };

  const handleCopyPaper = async () => {
    if (!examData) return;
    const text = formatPaperToPlainText(examData.paper, examData.answerKey);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedTab('paper');
      showToast('Assessment & Rubric copied in clean Markdown format!');
      setTimeout(() => setCopiedTab(null), 2500);
    } catch (err) {
      console.error('Copy failed:', err);
    }
  };

  const handleCopyAnswerKey = async () => {
    if (!examData) return;
    const text = formatAnswerKeyToPlainText(examData.answerKey);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedTab('answerKey');
      showToast('Answer Key & Rubric copied to clipboard!');
      setTimeout(() => setCopiedTab(null), 2500);
    } catch (err) {
      console.error('Copy failed:', err);
    }
  };

  const handleResetToDefault = () => {
    setExamData(INITIAL_EXAM_PAYLOAD);
    setConfig({
      schoolName: 'URMI SCHOOL, SAMA',
      board: 'CBSE',
      gradeBand: 'Grade 1st to 5th',
      paperType: 'Tutorial',
      subject: 'English',
      grade: 'Grade 2',
      date: '20/10/2026',
      tutorialNumber: '1',
      examName: 'Tutorial Assessment 1',
      timeAllowed: '45 Mins',
      totalMarks: 20,
      selectedTopics: ['Common and Proper Nouns', 'Pronouns'],
      customTopicsText: '',
      grammarWritingTopics: 'Naming words (Nouns), Opposite words, Punctuation. Creative: 3 lines on My School.',
      customSource: 'NCERT Mridang Grade 2: First Day at School (poem) and Haldis Adventure (giraffe Smiley with glasses).',
      difficulty: 'Balanced',
      boardFormat: 'CBSE',
      generalInstructions: [],
      sections: initialSections,
    });
    showToast('Reset to Grade 2 English Tutorial (URMI SCHOOL, SAMA)!');
  };

  // Shortcut to launch specific paper generator (Tutorial, Worksheet, Question Paper)
  const handleLaunchGenerator = (paperType: PaperType, draftItem?: LibraryPaperItem) => {
    if (draftItem) {
      setConfig({ ...draftItem.config });
      setExamData({ ...draftItem.payload });
    } else {
      setConfig((prev) => ({
        ...prev,
        paperType,
        totalMarks: paperType === 'Tutorial' ? 20 : prev.totalMarks || 25,
        sections: createInitial26MasterSections(paperType),
      }));
    }
    setCurrentView('studio');
    showToast(`Loaded ${paperType || 'Assessment'} Studio`);
  };

  // Open item from Library in Studio
  const handleOpenFromLibrary = (item: LibraryPaperItem) => {
    setConfig({ ...item.config });
    setExamData({ ...item.payload });
    setCurrentView('studio');
    showToast(`Opened "${item.title}" in Studio`);
  };

  // Save current paper explicitly to Library
  const handleSaveCurrentToLibrary = () => {
    const itemToSave: LibraryPaperItem = {
      id: `saved-${Date.now()}`,
      title: `${config.examName || config.paperType || 'Assessment'} - ${config.grade} ${config.subject}`,
      paperType: config.paperType,
      grade: config.grade,
      subject: config.subject,
      totalMarks: config.totalMarks,
      date: config.date || '20/10/2026',
      questionCount: examData.paper?.sections?.reduce(
        (acc: number, s: any) => acc + (s.questions?.length || 0),
        0
      ) || 8,
      topics: config.selectedTopics,
      config: { ...config },
      payload: examData,
      isDraft: false,
      lastModified: new Date().toISOString(),
    };
    const updated = savePaperToLibrary(itemToSave);
    setLibraryItems(updated);
    showToast('Assessment successfully saved to Library repository!');
  };

  // If user is not authenticated, render Login/Sign-up screen
  if (!isAuthenticated) {
    return <LoginScreen onSuccess={() => setCurrentView('dashboard')} />;
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col text-slate-800 transition-colors">
      {/* Top Header */}
      <Header
        onOpenNav={() => setIsNavDrawerOpen(true)}
        onOpenDashboard={() => setCurrentView('dashboard')}
        onOpenLibrary={() => setCurrentView('library')}
        onOpenProfile={() => setIsProfileModalOpen(true)}
        currentView={currentView}
        onPrint={handlePrint}
        onDownloadPdf={handleDownloadPdf}
        onDownloadWord={handleDownloadWord}
        onResetToDefault={handleResetToDefault}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isGenerating={isGenerating}
      />

      {/* Slide-Out Side Navigation Drawer (Hamburger Menu) */}
      <SideNavDrawer
        isOpen={isNavDrawerOpen}
        onClose={() => setIsNavDrawerOpen(false)}
        onSelectProfile={() => setIsProfileModalOpen(true)}
        onSelectGenerator={(type) => handleLaunchGenerator(type)}
        onSelectLibrary={() => setCurrentView('library')}
        onSelectDashboard={() => setCurrentView('dashboard')}
        currentView={currentView}
        currentPaperType={config.paperType}
      />

      {/* Teacher Profile Modal */}
      <TeacherProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        onShowToast={showToast}
      />

      {/* Assessment Quick Preview Modal */}
      <AssessmentPreviewModal
        item={previewItem}
        onClose={() => setPreviewItem(null)}
        onOpenInStudio={handleOpenFromLibrary}
        onShowToast={showToast}
      />

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="toast-banner fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-xl flex items-center gap-2.5 text-sm font-medium border border-slate-700 animate-in fade-in slide-in-from-bottom-2 duration-200">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* VIEW 1: MAIN DASHBOARD */}
      {currentView === 'dashboard' && (
        <main className="flex-1">
          <MainDashboard
            recentDrafts={recentDrafts}
            onOpenStudio={(type, draft) => handleLaunchGenerator(type || 'Tutorial', draft)}
            onOpenLibrary={() => setCurrentView('library')}
            onPrintDraft={(draft) => {
              setPreviewItem(draft);
              showToast(`Opening print preview for ${draft.title}...`);
            }}
            onDownloadDraftPdf={(draft) => {
              setPreviewItem(draft);
              showToast(`Preparing download for ${draft.title}...`);
            }}
            onPreviewDraft={(draft) => setPreviewItem(draft)}
          />
        </main>
      )}

      {/* VIEW 2: LIBRARY REPOSITORY */}
      {currentView === 'library' && (
        <main className="flex-1">
          <LibraryView
            items={libraryItems}
            onOpenInStudio={handleOpenFromLibrary}
            onPreviewItem={(item) => setPreviewItem(item)}
            onPrintItem={(item) => setPreviewItem(item)}
            onDownloadItemPdf={(item) => setPreviewItem(item)}
            onBackToDashboard={() => setCurrentView('dashboard')}
            onNewAssessment={(type) => handleLaunchGenerator(type || 'Tutorial')}
          />
        </main>
      )}

      {/* VIEW 3: ASSESSMENT STUDIO (GENERATOR & EDITOR) */}
      {currentView === 'studio' && (
        <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 w-full">
          {/* Sub Navigation Bar inside Studio */}
          <div className="no-print flex items-center justify-between pb-4 mb-4 border-b border-slate-200">
            <button
              type="button"
              onClick={() => setCurrentView('dashboard')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-sky-700 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Dashboard</span>
            </button>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-800 border border-sky-200">
                Studio Mode: {config.paperType || 'Custom Assessment'}
              </span>

              <button
                type="button"
                onClick={handleSaveCurrentToLibrary}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 text-xs font-semibold cursor-pointer transition-colors"
                title="Bookmark and save paper to Assessment Library"
              >
                <BookmarkPlus className="w-3.5 h-3.5" />
                <span>Save to Library</span>
              </button>
            </div>
          </div>

          {/* Error Banner */}
          {error && (
            <div className="no-print mb-4 w-full">
              <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 flex items-start gap-3 shadow-xs">
                <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                <div className="flex-1 text-sm">
                  <strong className="font-semibold block mb-0.5">Generation Note:</strong>
                  <p>{error}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setError(null)}
                  className="text-xs font-semibold text-rose-700 hover:text-rose-900 underline cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            </div>
          )}

          {/* 2-Column Assessment Generator Studio */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: 5-Step Configuration Form */}
            <div
              className={`no-print transition-all duration-300 ${
                isConfigCollapsed ? 'lg:col-span-1' : 'lg:col-span-7'
              }`}
            >
              {isConfigCollapsed ? (
                <div className="bg-white rounded-2xl border border-slate-200 p-3 shadow-sm flex flex-col items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setIsConfigCollapsed(false)}
                    title="Expand Configuration Panel"
                    className="w-10 h-10 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <SlidersHorizontal className="w-5 h-5" />
                  </button>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 [writing-mode:vertical-lr] rotate-180 py-4">
                    Assessment Steps
                  </span>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between px-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Assessment Setup Blueprint
                      </span>
                      <span className="text-xs text-sky-700 font-semibold bg-sky-50 px-2 py-0.5 rounded-full border border-sky-200">
                        Urmi School, Sama
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsConfigCollapsed(true)}
                      className="hidden lg:inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800 font-medium py-1 px-2 rounded-md hover:bg-slate-200/60 transition-colors cursor-pointer"
                    >
                      <span>Collapse</span>
                    </button>
                  </div>

                  <ExamConfigForm
                    config={config}
                    onChange={handleConfigChange}
                    onGenerate={handleGenerate}
                    isGenerating={isGenerating}
                  />
                </div>
              )}
            </div>

            {/* Right Column: Live Preview Panel */}
            <div
              className={`transition-all duration-300 ${
                isConfigCollapsed ? 'lg:col-span-11' : 'lg:col-span-5'
              }`}
            >
              {/* Live Preview Header Card */}
              <div className="no-print bg-white rounded-2xl border border-slate-200 p-4 mb-4 shadow-sm">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Live Preview
                  </span>
                  <span className="text-xs font-bold text-sky-700">{config.gradeBand}</span>
                </div>
                <h4 className="text-sm font-extrabold text-slate-900 tracking-wide uppercase">
                  URMI SCHOOL, SAMA
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  {isGenerating
                    ? 'Generating assessment blueprint with Gemini 3.8 Flash...'
                    : `${config.paperType} • ${config.subject} • ${config.grade} (${config.totalMarks} Marks)`}
                </p>
              </div>

              {/* Operational Notice if 6-8 or 9-12 selected */}
              {config.gradeBand !== 'Grade 1st to 5th' && (
                <div className="no-print mb-4 p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs leading-relaxed flex items-start gap-2.5 shadow-2xs">
                  <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">Gentle Notice:</p>
                    <p>
                      Blueprint configuration for Grades 6–12 is currently in development.
                      Generating a basic curriculum template for {config.gradeBand} based on generic
                      frameworks.
                    </p>
                  </div>
                </div>
              )}

              {/* Output Tab Switcher */}
              <div className="no-print flex items-center justify-between pb-3 border-b border-slate-200 mb-5">
                <div className="flex items-center gap-1.5 bg-slate-200/80 p-1 rounded-xl">
                  <button
                    type="button"
                    onClick={() => setActiveTab('paper')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      activeTab === 'paper'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5 text-sky-600" />
                    <span>Assessment Paper</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('answerKey')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      activeTab === 'answerKey'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <KeyRound className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Answer Key & Rubric</span>
                  </button>
                </div>

                {isConfigCollapsed && (
                  <button
                    type="button"
                    onClick={() => setIsConfigCollapsed(false)}
                    className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg shadow-2xs hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500" />
                    <span>Show Config</span>
                  </button>
                )}
              </div>

              {/* Rendered Views */}
              {activeTab === 'paper' ? (
                <QuestionPaperView
                  paper={examData.paper}
                  onUpdatePaper={(updated) => setExamData({ ...examData, paper: updated })}
                  onPrint={handlePrint}
                  onCopy={handleCopyPaper}
                  isCopied={copiedTab === 'paper'}
                />
              ) : (
                <AnswerKeyView
                  answerKey={examData.answerKey}
                  onPrint={handlePrint}
                  onCopy={handleCopyAnswerKey}
                  isCopied={copiedTab === 'answerKey'}
                />
              )}
            </div>
          </div>
        </main>
      )}

      {/* Footer */}
      <footer className="no-print mt-auto py-6 border-t border-slate-200 bg-white text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>
            © 2026 Assessment Studio — Primary Assessment Coordinator for URMI SCHOOL, SAMA.
          </p>
          <p className="text-slate-400">
            CBSE Primary Framework • Times New Roman & Crimson Pro Typography
          </p>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <ExamCrafterApp />
      </ThemeProvider>
    </AuthProvider>
  );
}
