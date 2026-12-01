import React, { useState, useMemo } from 'react';
import {
  CheckCircle2,
  Check,
  ChevronDown,
  ChevronRight,
  Upload,
  PenTool,
  Sparkles,
  Plus,
  RefreshCw,
  FileText,
  Clock,
  Award,
  AlertCircle,
  X,
  Calendar,
  Building,
  GraduationCap,
  Layers,
  Filter,
  Trash2,
  Lock,
  Search,
  SlidersHorizontal,
  BookOpen,
  CheckCheck,
  Image as ImageIcon,
  RotateCcw,
} from 'lucide-react';
import { ExamConfig, SectionConfig, QuestionCategory } from '../types';
import {
  PRIMARY_GRADES,
  PRIMARY_SUBJECTS,
  ALL_26_MASTER_QUESTION_TYPES,
  createInitial26MasterSections,
  getAvailableSubjectsForGrade,
  getTopicsForGradeAndSubject,
} from '../data/presets';
import { useTheme } from '../context/ThemeContext';

interface ExamConfigFormProps {
  config: ExamConfig;
  onChange: (updated: Partial<ExamConfig>) => void;
  onGenerate: () => void;
  isGenerating: boolean;
}

export const ExamConfigForm: React.FC<ExamConfigFormProps> = ({
  config,
  onChange,
  onGenerate,
  isGenerating,
}) => {
  const { currentTheme } = useTheme();

  // Accordion active step state (1 to 5). Only one step expanded at a time.
  const [activeStep, setActiveStep] = useState<number>(1);

  // Sub-accordions & Modals
  const [isSem1Open, setIsSem1Open] = useState(true);
  const [isSem2Open, setIsSem2Open] = useState(true);
  const [isGrammarModalOpen, setIsGrammarModalOpen] = useState(false);
  const [isSourceModalOpen, setIsSourceModalOpen] = useState(false);
  const [newTopicInput, setNewTopicInput] = useState('');

  // Step 5 Question Breakdown State:
  // Two tabs: 'selected' (only active) vs 'browse' (all 26 options)
  const [questionTab, setQuestionTab] = useState<'selected' | 'browse'>('selected');
  const [questionSearch, setQuestionSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'objective' | 'short' | 'long' | 'visual'>('all');

  // Custom question type modal
  const [isAddingCustomType, setIsAddingCustomType] = useState(false);
  const [customQuestionName, setCustomQuestionName] = useState('');
  const [customQuestionMarks, setCustomQuestionMarks] = useState(2);
  const [customQuestionCount, setCustomQuestionCount] = useState(2);

  // Cascading available subjects for selected grade (Grades 1-5):
  const availableSubjects = useMemo(() => {
    return getAvailableSubjectsForGrade(config.grade);
  }, [config.grade]);

  // Language subject toggle: Grammar & writing is shown for English, Hindi, Gujarati
  const isLanguageSubject = useMemo(() => {
    return ['English', 'Hindi', 'Gujarati'].includes(config.subject);
  }, [config.subject]);

  // Cascading chapters for current grade & subject
  const currentSubjectTopics = useMemo(() => {
    return getTopicsForGradeAndSubject(config.grade, config.subject);
  }, [config.grade, config.subject]);

  // Group chapters into Semester 1 and Semester 2
  const halfIndex = Math.ceil(currentSubjectTopics.length / 2);
  const semester1Topics = useMemo(
    () => currentSubjectTopics.slice(0, halfIndex),
    [currentSubjectTopics, halfIndex]
  );
  const semester2Topics = useMemo(
    () => currentSubjectTopics.slice(halfIndex),
    [currentSubjectTopics, halfIndex]
  );

  const sem1SelectedCount = useMemo(
    () => semester1Topics.filter((t) => config.selectedTopics.includes(t)).length,
    [semester1Topics, config.selectedTopics]
  );
  const sem2SelectedCount = useMemo(
    () => semester2Topics.filter((t) => config.selectedTopics.includes(t)).length,
    [semester2Topics, config.selectedTopics]
  );

  // Bulk topic selection handlers
  const handleSelectAllTopics = () => {
    const customTopics = config.selectedTopics.filter((t) => !currentSubjectTopics.includes(t));
    onChange({ selectedTopics: [...currentSubjectTopics, ...customTopics] });
  };

  const handleDeselectAllTopics = () => {
    onChange({ selectedTopics: [] });
  };

  const handleSelectSemesterTopics = (semTopics: string[]) => {
    const next = Array.from(new Set([...config.selectedTopics, ...semTopics]));
    onChange({ selectedTopics: next });
  };

  const handleClearSemesterTopics = (semTopics: string[]) => {
    const next = config.selectedTopics.filter((t) => !semTopics.includes(t));
    onChange({ selectedTopics: next });
  };

  // Ensure sections array exists and has all 26 master types
  const fullSectionsList: SectionConfig[] = useMemo(() => {
    const existingMap = new Map<string, SectionConfig>();
    (config.sections || []).forEach((sec) => {
      existingMap.set(sec.id, sec);
    });

    const list: SectionConfig[] = [];
    ALL_26_MASTER_QUESTION_TYPES.forEach((master) => {
      if (existingMap.has(master.id)) {
        const existing = existingMap.get(master.id)!;
        list.push({
          id: master.id,
          name: existing.name || master.name,
          type: master.type,
          marksPerQuestion: existing.marksPerQuestion || master.defaultMarks || 1,
          count: existing.count !== undefined ? existing.count : (master.defaultCount || 1),
          description: master.description,
          hasImagePlaceholder: existing.hasImagePlaceholder !== undefined ? existing.hasImagePlaceholder : Boolean(master.isVisual),
          enabled: existing.enabled !== undefined ? existing.enabled : false,
        });
      } else {
        list.push({
          id: master.id,
          name: master.name,
          type: master.type,
          marksPerQuestion: master.defaultMarks || 1,
          count: master.defaultCount || 1,
          description: master.description,
          hasImagePlaceholder: Boolean(master.isVisual),
          enabled: false,
        });
      }
    });

    // Custom sections added by user
    (config.sections || []).forEach((sec) => {
      if (!ALL_26_MASTER_QUESTION_TYPES.some((m) => m.id === sec.id)) {
        list.push(sec);
      }
    });

    return list;
  }, [config.sections]);

  // Calculate live configured marks
  const configuredMarks = useMemo(() => {
    return fullSectionsList
      .filter((s) => s.enabled)
      .reduce((sum, s) => sum + s.count * s.marksPerQuestion, 0);
  }, [fullSectionsList]);

  const activeSectionsCount = useMemo(() => {
    return fullSectionsList.filter((s) => s.enabled).length;
  }, [fullSectionsList]);

  // Section toggle and update handlers
  const handleToggleSection = (sectionId: string) => {
    const nextSections = fullSectionsList.map((sec) => {
      if (sec.id === sectionId) {
        const nextEnabled = !sec.enabled;
        return {
          ...sec,
          enabled: nextEnabled,
          count: nextEnabled && (!sec.count || sec.count <= 0) ? 1 : sec.count,
        };
      }
      return sec;
    });
    onChange({ sections: nextSections });
  };

  const handleUpdateSection = (sectionId: string, updates: Partial<SectionConfig>) => {
    const nextSections = fullSectionsList.map((sec) => {
      if (sec.id === sectionId) {
        return { ...sec, ...updates };
      }
      return sec;
    });
    onChange({ sections: nextSections });
  };

  // Step 5: Global Reset Blueprint (to default for current paper type)
  const handleResetBlueprint = () => {
    const initial = createInitial26MasterSections(config.paperType || 'Tutorial');
    onChange({ sections: initial });
  };

  // Step 5: Clear All Question Types
  const handleClearAllSections = () => {
    const cleared = fullSectionsList.map((sec) => ({
      ...sec,
      enabled: false,
      count: 0,
    }));
    onChange({ sections: cleared });
  };

  // Filtered list for Tab 2 (Browse All Types)
  const browseFilteredSections = useMemo(() => {
    return fullSectionsList.filter((sec) => {
      if (categoryFilter === 'objective') {
        const isObj = ['mcq', 'true_false', 'fill_blank', 'match', 'odd_one_out', 'correct_statement', 'context_clues', 'complete_pattern'].includes(sec.type);
        if (!isObj) return false;
      } else if (categoryFilter === 'short') {
        const isShort = ['short', 'define_term', 'give_two_examples', 'unscramble', 'give_reasons', 'differentiate'].includes(sec.type);
        if (!isShort) return false;
      } else if (categoryFilter === 'long') {
        const isLong = ['long', 'creative_writing', 'case_based', 'word_problems', 'data_interpretation'].includes(sec.type);
        if (!isLong) return false;
      } else if (categoryFilter === 'visual') {
        const isVis = ['identify_picture', 'label_diagram', 'draw_color', 'map_work', 'grid_puzzle'].includes(sec.type) || Boolean(sec.hasImagePlaceholder);
        if (!isVis) return false;
      }

      if (questionSearch.trim()) {
        const q = questionSearch.toLowerCase();
        const matchName = sec.name.toLowerCase().includes(q);
        const matchType = sec.type.toLowerCase().includes(q);
        const matchDesc = (sec.description || '').toLowerCase().includes(q);
        if (!matchName && !matchType && !matchDesc) return false;
      }

      return true;
    });
  }, [fullSectionsList, categoryFilter, questionSearch]);

  const selectedSections = useMemo(() => {
    return fullSectionsList.filter((s) => s.enabled);
  }, [fullSectionsList]);

  return (
    <div className="space-y-4">
      {/* ========================================================================= */}
      {/* STEP 1: SELECT GRADE (STREAMLINED)                                        */}
      {/* ========================================================================= */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs transition-all">
        <button
          type="button"
          onClick={() => setActiveStep(activeStep === 1 ? 0 : 1)}
          className="w-full p-4 flex items-center justify-between text-left hover:bg-slate-50 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-colors ${
                config.grade
                  ? 'bg-emerald-100 text-emerald-800 ring-2 ring-emerald-400'
                  : 'bg-sky-100 text-sky-800'
              }`}
            >
              {config.grade ? <Check className="w-4 h-4" /> : '1'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Step 1
                </span>
                <span className="text-xs font-bold text-slate-900">Select Grade</span>
              </div>
              <p className="text-xs text-slate-500">
                Primary Section CBSE Curriculum (Grades 1 to 5)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {config.grade && activeStep !== 1 && (
              <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                {config.grade}
              </span>
            )}
            <ChevronDown
              className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                activeStep === 1 ? 'rotate-180' : ''
              }`}
            />
          </div>
        </button>

        {activeStep === 1 && (
          <div className="p-4 pt-0 border-t border-slate-100 space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-3">
              {PRIMARY_GRADES.map((grade) => {
                const isSelected = config.grade === grade;
                return (
                  <button
                    key={grade}
                    type="button"
                    onClick={() => {
                      onChange({ grade });
                      // Auto-advance to Step 2
                      setActiveStep(2);
                    }}
                    className={`p-3 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-1.5 ${
                      isSelected
                        ? 'border-sky-600 bg-sky-50/80 text-sky-950 ring-2 ring-sky-400/50 shadow-xs'
                        : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm ${
                        isSelected ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {grade.replace('Grade ', '')}
                    </div>
                    <span className="text-xs font-bold">{grade}</span>
                    <span className="text-[10px] text-slate-500">Primary</span>
                  </button>
                );
              })}
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setActiveStep(2)}
                className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <span>Next: Select Subject</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* STEP 2: SELECT SUBJECT                                                    */}
      {/* ========================================================================= */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs transition-all">
        <button
          type="button"
          onClick={() => setActiveStep(activeStep === 2 ? 0 : 2)}
          className="w-full p-4 flex items-center justify-between text-left hover:bg-slate-50 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-colors ${
                config.subject
                  ? 'bg-emerald-100 text-emerald-800 ring-2 ring-emerald-400'
                  : 'bg-sky-100 text-sky-800'
              }`}
            >
              {config.subject ? <Check className="w-4 h-4" /> : '2'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Step 2
                </span>
                <span className="text-xs font-bold text-slate-900">Select Subject</span>
              </div>
              <p className="text-xs text-slate-500">
                Cascaded curriculum subjects for {config.grade}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {config.subject && activeStep !== 2 && (
              <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                {config.subject}
              </span>
            )}
            <ChevronDown
              className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                activeStep === 2 ? 'rotate-180' : ''
              }`}
            />
          </div>
        </button>

        {activeStep === 2 && (
          <div className="p-4 pt-0 border-t border-slate-100 space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-3">
              {availableSubjects.map((sub) => {
                const isSelected = config.subject === sub;
                return (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => {
                      onChange({ subject: sub, selectedTopics: [] });
                      // Auto-advance to Step 3
                      setActiveStep(3);
                    }}
                    className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                      isSelected
                        ? 'border-sky-600 bg-sky-50 text-sky-950 ring-2 ring-sky-400/50 shadow-xs'
                        : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-bold">{sub}</div>
                      <div className="text-[10px] text-slate-500">
                        {['English', 'Hindi', 'Gujarati'].includes(sub)
                          ? 'Language & Literature'
                          : sub === 'Mathematics'
                          ? 'Numeracy & Space'
                          : 'Inquiry & Nature'}
                      </div>
                    </div>
                    {isSelected && <Check className="w-4 h-4 text-sky-600 shrink-0" />}
                  </button>
                );
              })}
            </div>

            <div className="flex justify-between items-center pt-2">
              <button
                type="button"
                onClick={() => setActiveStep(1)}
                className="text-xs text-slate-500 hover:text-slate-800 font-semibold cursor-pointer"
              >
                ← Back to Grade
              </button>
              <button
                type="button"
                onClick={() => setActiveStep(3)}
                className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <span>Next: Assessment Parameters</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* STEP 3: ASSESSMENT PARAMETERS                                             */}
      {/* ========================================================================= */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs transition-all">
        <button
          type="button"
          onClick={() => setActiveStep(activeStep === 3 ? 0 : 3)}
          className="w-full p-4 flex items-center justify-between text-left hover:bg-slate-50 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-colors ${
                config.totalMarks
                  ? 'bg-emerald-100 text-emerald-800 ring-2 ring-emerald-400'
                  : 'bg-sky-100 text-sky-800'
              }`}
            >
              {config.totalMarks ? <Check className="w-4 h-4" /> : '3'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Step 3
                </span>
                <span className="text-xs font-bold text-slate-900">
                  Assessment Parameters
                </span>
              </div>
              <p className="text-xs text-slate-500">
                {config.paperType || 'Assessment'} • {config.totalMarks} Marks • {config.timeAllowed}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {activeStep !== 3 && (
              <span className="text-xs font-bold text-sky-800 bg-sky-50 px-2.5 py-0.5 rounded-full border border-sky-200">
                {config.totalMarks} Marks ({config.timeAllowed})
              </span>
            )}
            <ChevronDown
              className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                activeStep === 3 ? 'rotate-180' : ''
              }`}
            />
          </div>
        </button>

        {activeStep === 3 && (
          <div className="p-4 pt-0 border-t border-slate-100 space-y-4">
            {/* Paper Type Indicator Badge */}
            <div className="pt-3 flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-sky-600" />
                <span className="text-xs font-bold text-slate-800">
                  Active Mode: {config.paperType || 'Assessment'}
                </span>
              </div>
              <span className="text-[11px] font-semibold text-slate-500">
                Selected from Navigation / Dashboard
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Assessment Title */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Assessment Title / Exam Name
                </label>
                <input
                  type="text"
                  value={config.examName || `${config.paperType || 'Assessment'} 1`}
                  onChange={(e) => onChange({ examName: e.target.value })}
                  placeholder="e.g. Tutorial Assessment 1"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-500 bg-slate-50/50"
                />
              </div>

              {/* Assessment Date */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Assessment Date
                </label>
                <input
                  type="text"
                  value={config.date || '20/10/2026'}
                  onChange={(e) => onChange({ date: e.target.value })}
                  placeholder="DD/MM/YYYY"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-500 bg-slate-50/50"
                />
              </div>

              {/* Time Allowed */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Time Allowed
                </label>
                <input
                  type="text"
                  value={config.timeAllowed || '45 Mins'}
                  onChange={(e) => onChange({ timeAllowed: e.target.value })}
                  placeholder="e.g. 45 Mins or 1 Hour"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-500 bg-slate-50/50"
                />
              </div>

              {/* Total Marks */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-semibold text-slate-700">
                    Total Marks Target
                  </label>
                  {config.paperType === 'Tutorial' && (
                    <span className="text-[10px] text-amber-700 font-bold bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                      Tutorial Cap: Max 20 Marks
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min={5}
                    max={config.paperType === 'Tutorial' ? 20 : 100}
                    value={config.totalMarks || 20}
                    onChange={(e) =>
                      onChange({
                        totalMarks: Math.min(
                          Number(e.target.value) || 20,
                          config.paperType === 'Tutorial' ? 20 : 100
                        ),
                      })
                    }
                    className="w-24 px-3 py-2 text-xs font-bold rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-500 bg-slate-50/50"
                  />
                  {/* Preset Pills */}
                  <div className="flex gap-1">
                    {[20, 25, 40, 50].map((m) => {
                      if (config.paperType === 'Tutorial' && m > 20) return null;
                      return (
                        <button
                          key={m}
                          type="button"
                          onClick={() => onChange({ totalMarks: m })}
                          className={`px-2 py-1 text-xs rounded-lg font-semibold transition-colors cursor-pointer ${
                            config.totalMarks === m
                              ? 'bg-sky-600 text-white font-bold'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          {m}M
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Difficulty */}
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Cognitive Complexity / Difficulty
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['Easy', 'Balanced', 'Challenging'] as const).map((diff) => (
                    <button
                      key={diff}
                      type="button"
                      onClick={() => onChange({ difficulty: diff })}
                      className={`py-2 px-3 text-xs font-bold rounded-xl border transition-all cursor-pointer text-center ${
                        config.difficulty === diff
                          ? 'border-sky-600 bg-sky-50 text-sky-900 ring-2 ring-sky-400/40'
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {diff}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center pt-2">
              <button
                type="button"
                onClick={() => setActiveStep(2)}
                className="text-xs text-slate-500 hover:text-slate-800 font-semibold cursor-pointer"
              >
                ← Back to Subject
              </button>
              <button
                type="button"
                onClick={() => setActiveStep(4)}
                className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <span>Next: Topics & Inputs</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* STEP 4: TOPICS & INPUTS                                                   */}
      {/* ========================================================================= */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs transition-all">
        <button
          type="button"
          onClick={() => setActiveStep(activeStep === 4 ? 0 : 4)}
          className="w-full p-4 flex items-center justify-between text-left hover:bg-slate-50 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-colors ${
                config.selectedTopics.length > 0
                  ? 'bg-emerald-100 text-emerald-800 ring-2 ring-emerald-400'
                  : 'bg-sky-100 text-sky-800'
              }`}
            >
              {config.selectedTopics.length > 0 ? <Check className="w-4 h-4" /> : '4'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Step 4
                </span>
                <span className="text-xs font-bold text-slate-900">Topics & Inputs</span>
              </div>
              <p className="text-xs text-slate-500">
                {config.selectedTopics.length} chapters selected for {config.grade} {config.subject}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {config.selectedTopics.length > 0 && activeStep !== 4 && (
              <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                {config.selectedTopics.length} Chapters
              </span>
            )}
            <ChevronDown
              className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                activeStep === 4 ? 'rotate-180' : ''
              }`}
            />
          </div>
        </button>

        {activeStep === 4 && (
          <div className="p-4 pt-0 border-t border-slate-100 space-y-4">
            {/* Global Bulk Select & Clear Buttons */}
            <div className="pt-3 flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-xs font-bold text-slate-700">
                Syllabus Chapters ({config.selectedTopics.length} / {currentSubjectTopics.length} Selected)
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleSelectAllTopics}
                  className="px-2.5 py-1 text-xs font-bold rounded-lg bg-sky-600 hover:bg-sky-500 text-white transition-colors cursor-pointer shadow-xs flex items-center gap-1"
                >
                  <CheckCheck className="w-3.5 h-3.5" />
                  <span>Select All</span>
                </button>
                <button
                  type="button"
                  onClick={handleDeselectAllTopics}
                  className="px-2.5 py-1 text-xs font-bold rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 transition-colors cursor-pointer"
                >
                  Clear All
                </button>
              </div>
            </div>

            {/* Semester 1 Section */}
            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <button
                type="button"
                onClick={() => setIsSem1Open(!isSem1Open)}
                className="w-full p-2.5 bg-slate-100/70 hover:bg-slate-100 flex items-center justify-between text-xs font-bold text-slate-800 cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <ChevronRight
                    className={`w-3.5 h-3.5 text-slate-500 transition-transform ${
                      isSem1Open ? 'rotate-90' : ''
                    }`}
                  />
                  <span>Semester 1 Chapters ({sem1SelectedCount}/{semester1Topics.length})</span>
                </div>
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-1.5"
                >
                  <button
                    type="button"
                    onClick={() => handleSelectSemesterTopics(semester1Topics)}
                    className="text-[10px] text-sky-700 hover:underline font-semibold"
                  >
                    Select Sem 1
                  </button>
                  <span className="text-slate-300">•</span>
                  <button
                    type="button"
                    onClick={() => handleClearSemesterTopics(semester1Topics)}
                    className="text-[10px] text-slate-500 hover:underline"
                  >
                    Clear
                  </button>
                </div>
              </button>

              {isSem1Open && (
                <div className="p-3 grid grid-cols-1 sm:grid-cols-2 gap-2 bg-white">
                  {semester1Topics.map((topic) => {
                    const isChecked = config.selectedTopics.includes(topic);
                    return (
                      <label
                        key={topic}
                        className={`flex items-start gap-2 p-2 rounded-lg border text-xs cursor-pointer transition-colors ${
                          isChecked
                            ? 'bg-sky-50/60 border-sky-300 text-sky-950 font-semibold'
                            : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => {
                            if (isChecked) {
                              onChange({
                                selectedTopics: config.selectedTopics.filter((t) => t !== topic),
                              });
                            } else {
                              onChange({
                                selectedTopics: [...config.selectedTopics, topic],
                              });
                            }
                          }}
                          className="mt-0.5 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
                        />
                        <span className="flex-1 leading-tight">{topic}</span>
                      </label>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Semester 2 Section */}
            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <button
                type="button"
                onClick={() => setIsSem2Open(!isSem2Open)}
                className="w-full p-2.5 bg-slate-100/70 hover:bg-slate-100 flex items-center justify-between text-xs font-bold text-slate-800 cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <ChevronRight
                    className={`w-3.5 h-3.5 text-slate-500 transition-transform ${
                      isSem2Open ? 'rotate-90' : ''
                    }`}
                  />
                  <span>Semester 2 Chapters ({sem2SelectedCount}/{semester2Topics.length})</span>
                </div>
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-1.5"
                >
                  <button
                    type="button"
                    onClick={() => handleSelectSemesterTopics(semester2Topics)}
                    className="text-[10px] text-sky-700 hover:underline font-semibold"
                  >
                    Select Sem 2
                  </button>
                  <span className="text-slate-300">•</span>
                  <button
                    type="button"
                    onClick={() => handleClearSemesterTopics(semester2Topics)}
                    className="text-[10px] text-slate-500 hover:underline"
                  >
                    Clear
                  </button>
                </div>
              </button>

              {isSem2Open && (
                <div className="p-3 grid grid-cols-1 sm:grid-cols-2 gap-2 bg-white">
                  {semester2Topics.map((topic) => {
                    const isChecked = config.selectedTopics.includes(topic);
                    return (
                      <label
                        key={topic}
                        className={`flex items-start gap-2 p-2 rounded-lg border text-xs cursor-pointer transition-colors ${
                          isChecked
                            ? 'bg-sky-50/60 border-sky-300 text-sky-950 font-semibold'
                            : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => {
                            if (isChecked) {
                              onChange({
                                selectedTopics: config.selectedTopics.filter((t) => t !== topic),
                              });
                            } else {
                              onChange({
                                selectedTopics: [...config.selectedTopics, topic],
                              });
                            }
                          }}
                          className="mt-0.5 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
                        />
                        <span className="flex-1 leading-tight">{topic}</span>
                      </label>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Custom Topic Input */}
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <label className="block text-xs font-semibold text-slate-700">
                Add Custom Topic / Chapter:
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newTopicInput}
                  onChange={(e) => setNewTopicInput(e.target.value)}
                  placeholder="e.g. Activity: Leaf Shapes & Measurement"
                  className="flex-1 px-3 py-1.5 text-xs rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && newTopicInput.trim()) {
                      e.preventDefault();
                      onChange({
                        selectedTopics: [...config.selectedTopics, newTopicInput.trim()],
                      });
                      setNewTopicInput('');
                    }
                  }}
                />
                <button
                  type="button"
                  onClick={() => {
                    if (newTopicInput.trim()) {
                      onChange({
                        selectedTopics: [...config.selectedTopics, newTopicInput.trim()],
                      });
                      setNewTopicInput('');
                    }
                  }}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold rounded-xl cursor-pointer"
                >
                  Add
                </button>
              </div>
            </div>

            {/* Language Specific: Grammar & Writing */}
            {isLanguageSubject && (
              <div className="p-3 rounded-xl bg-purple-50/50 border border-purple-200 space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-purple-900 flex items-center gap-1.5">
                    <PenTool className="w-3.5 h-3.5 text-purple-600" />
                    <span>Language Topics (Grammar & Creative Writing)</span>
                  </label>
                </div>
                <textarea
                  rows={2}
                  value={config.grammarWritingTopics || ''}
                  onChange={(e) => onChange({ grammarWritingTopics: e.target.value })}
                  placeholder="e.g. Naming words (Nouns), Opposite words, Punctuation. Creative: 3 lines on My School."
                  className="w-full px-3 py-2 text-xs rounded-xl border border-purple-200 bg-white focus:outline-none focus:ring-2 focus:ring-purple-500 text-slate-800"
                />
              </div>
            )}

            <div className="flex justify-between items-center pt-2">
              <button
                type="button"
                onClick={() => setActiveStep(3)}
                className="text-xs text-slate-500 hover:text-slate-800 font-semibold cursor-pointer"
              >
                ← Back to Parameters
              </button>
              <button
                type="button"
                onClick={() => setActiveStep(5)}
                className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <span>Next: Question Breakdown</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* STEP 5: QUESTION BREAKDOWN (UI OVERHAUL - STICKY BAR & COMPACT ROWS)      */}
      {/* ========================================================================= */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs transition-all">
        <button
          type="button"
          onClick={() => setActiveStep(activeStep === 5 ? 0 : 5)}
          className="w-full p-4 flex items-center justify-between text-left hover:bg-slate-50 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-colors ${
                configuredMarks === config.totalMarks
                  ? 'bg-emerald-100 text-emerald-800 ring-2 ring-emerald-400'
                  : 'bg-sky-100 text-sky-800'
              }`}
            >
              {configuredMarks === config.totalMarks ? <Check className="w-4 h-4" /> : '5'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Step 5
                </span>
                <span className="text-xs font-bold text-slate-900">
                  Question Breakdown & Types
                </span>
              </div>
              <p className="text-xs text-slate-500">
                {activeSectionsCount} active types • {configuredMarks} / {config.totalMarks} Marks
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${
                configuredMarks === config.totalMarks
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                  : configuredMarks < config.totalMarks
                  ? 'bg-amber-50 text-amber-800 border-amber-300'
                  : 'bg-rose-50 text-rose-800 border-rose-300'
              }`}
            >
              {configuredMarks} / {config.totalMarks} Marks
            </span>
            <ChevronDown
              className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                activeStep === 5 ? 'rotate-180' : ''
              }`}
            />
          </div>
        </button>

        {activeStep === 5 && (
          <div className="p-4 pt-0 border-t border-slate-100 space-y-3">
            {/* 1. STICKY TOP BAR WITH LIVE MARK TRACKER & GLOBAL ACTION BUTTONS */}
            <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border border-slate-200 rounded-xl p-3 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 my-2">
              {/* Left: Live Mark Tracker */}
              <div className="flex items-center gap-3">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Blueprint Marks Tracker
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-sm font-extrabold text-slate-900">
                      Configured: {configuredMarks} / {config.totalMarks} Marks Target
                    </span>
                  </div>
                </div>

                {configuredMarks === config.totalMarks ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-full border border-emerald-300">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Target Reached</span>
                  </span>
                ) : configuredMarks < config.totalMarks ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-800 bg-amber-100 px-2.5 py-1 rounded-full border border-amber-300">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>Need +{config.totalMarks - configuredMarks} M</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-800 bg-rose-100 px-2.5 py-1 rounded-full border border-rose-300">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>Over by +{configuredMarks - config.totalMarks} M</span>
                  </span>
                )}
              </div>

              {/* Right: Global Action Buttons ([Reset Blueprint], [Clear All]) */}
              <div className="flex items-center gap-2 self-end sm:self-auto">
                <button
                  type="button"
                  onClick={handleResetBlueprint}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
                  title="Reset to default recommended questions for this paper type"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
                  <span>Reset Blueprint</span>
                </button>

                <button
                  type="button"
                  onClick={handleClearAllSections}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 transition-colors cursor-pointer"
                  title="Deselect all questions"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear All</span>
                </button>
              </div>
            </div>

            {/* 2. TWO-TAB TOGGLE: [Selected Questions] | [Browse All Types] */}
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setQuestionTab('selected')}
                  className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                    questionTab === 'selected'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <span>Selected Questions</span>
                  <span className="text-[10px] font-mono px-1.5 py-0.2 rounded-full bg-slate-200 text-slate-800">
                    {selectedSections.length}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setQuestionTab('browse')}
                  className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                    questionTab === 'browse'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <span>Browse All Types</span>
                  <span className="text-[10px] font-mono px-1.5 py-0.2 rounded-full bg-slate-200 text-slate-800">
                    26
                  </span>
                </button>
              </div>

              {/* Add Custom Type Button */}
              <button
                type="button"
                onClick={() => setIsAddingCustomType(true)}
                className="text-xs font-bold text-sky-700 hover:text-sky-900 flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Add Custom Question</span>
              </button>
            </div>

            {/* Modal for adding custom question type */}
            {isAddingCustomType && (
              <div className="p-3.5 rounded-xl bg-sky-50 border border-sky-200 space-y-3 animate-in fade-in">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-sky-900">Create Custom Question Type</span>
                  <button
                    type="button"
                    onClick={() => setIsAddingCustomType(false)}
                    className="text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <input
                    type="text"
                    value={customQuestionName}
                    onChange={(e) => setCustomQuestionName(e.target.value)}
                    placeholder="Question Type Name (e.g. Map Labeling)"
                    className="sm:col-span-1 px-2.5 py-1.5 text-xs rounded-lg border border-slate-300 bg-white"
                  />
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-600">Marks:</span>
                    <input
                      type="number"
                      min={1}
                      max={10}
                      value={customQuestionMarks}
                      onChange={(e) => setCustomQuestionMarks(Number(e.target.value) || 1)}
                      className="w-16 px-2 py-1 text-xs rounded-lg border border-slate-300 bg-white"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-600">Count:</span>
                    <input
                      type="number"
                      min={1}
                      max={20}
                      value={customQuestionCount}
                      onChange={(e) => setCustomQuestionCount(Number(e.target.value) || 1)}
                      className="w-16 px-2 py-1 text-xs rounded-lg border border-slate-300 bg-white"
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsAddingCustomType(false)}
                    className="px-3 py-1 text-xs text-slate-600 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!customQuestionName.trim()) return;
                      const newCustom: SectionConfig = {
                        id: `cust-${Date.now()}`,
                        name: customQuestionName.trim(),
                        type: 'custom',
                        count: customQuestionCount,
                        marksPerQuestion: customQuestionMarks,
                        enabled: true,
                      };
                      onChange({ sections: [...fullSectionsList, newCustom] });
                      setIsAddingCustomType(false);
                      setCustomQuestionName('');
                    }}
                    className="px-3 py-1 text-xs font-bold rounded-lg bg-sky-600 text-white cursor-pointer"
                  >
                    Add Type
                  </button>
                </div>
              </div>
            )}

            {/* TAB 2 CONTROLS: SEARCH & CATEGORY FILTERS */}
            {questionTab === 'browse' && (
              <div className="space-y-2 pt-1">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2">
                  <div className="relative flex-1">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      value={questionSearch}
                      onChange={(e) => setQuestionSearch(e.target.value)}
                      placeholder="Search question types (e.g. MCQ, Pattern, Passage)..."
                      className="w-full pl-8 pr-3 py-1.5 text-xs rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                  </div>

                  <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0">
                    {[
                      { id: 'all', label: 'All' },
                      { id: 'objective', label: 'Objective' },
                      { id: 'short', label: 'Short' },
                      { id: 'long', label: 'Long' },
                      { id: 'visual', label: 'Visual' },
                    ].map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setCategoryFilter(cat.id as any)}
                        className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                          categoryFilter === cat.id
                            ? 'bg-slate-900 text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 3. COMPACT ROW LAYOUT:
                [Checkbox] | Question Type Title | Marks Dropdown | [ - Quantity + ] | Subtotal Marks | [📷 Add/Edit Image] */}
            <div className="space-y-1.5 pt-1">
              {(questionTab === 'selected' ? selectedSections : browseFilteredSections).length === 0 ? (
                <div className="p-8 text-center bg-slate-50 rounded-2xl border border-slate-200">
                  <FileText className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                  <p className="text-xs font-bold text-slate-700">
                    {questionTab === 'selected'
                      ? 'No questions enabled yet in this blueprint'
                      : 'No question types found matching search'}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    {questionTab === 'selected'
                      ? 'Switch to "Browse All Types" to add from the 26 master question types, or click Reset Blueprint.'
                      : 'Try adjusting your search query or category filter.'}
                  </p>
                  {questionTab === 'selected' && (
                    <button
                      type="button"
                      onClick={() => setQuestionTab('browse')}
                      className="mt-3 px-3 py-1.5 text-xs font-bold rounded-xl bg-sky-600 text-white cursor-pointer"
                    >
                      Browse All 26 Types
                    </button>
                  )}
                </div>
              ) : (
                (questionTab === 'selected' ? selectedSections : browseFilteredSections).map((sec) => {
                  const subtotal = (sec.count || 0) * (sec.marksPerQuestion || 1);
                  const isVisual =
                    ['identify_picture', 'label_diagram', 'draw_color', 'map_work', 'grid_puzzle'].includes(sec.type) ||
                    Boolean(sec.hasImagePlaceholder);

                  const masterInfo = ALL_26_MASTER_QUESTION_TYPES.find(
                    (m) => m.id === sec.id || m.type === sec.type || m.name.toLowerCase() === sec.name.toLowerCase()
                  );
                  const briefDescription = sec.description || masterInfo?.description || '';

                  return (
                    <div
                      key={sec.id}
                      className={`flex items-center justify-between gap-2.5 p-2.5 sm:px-3 rounded-xl border transition-all ${
                        sec.enabled
                          ? 'bg-white border-slate-300 shadow-2xs hover:border-slate-400'
                          : 'bg-slate-50/60 border-slate-200 opacity-75 hover:opacity-100'
                      }`}
                    >
                      {/* [Checkbox] */}
                      <input
                        type="checkbox"
                        checked={Boolean(sec.enabled)}
                        onChange={() => handleToggleSection(sec.id)}
                        className="w-4 h-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500 cursor-pointer shrink-0"
                      />

                      {/* Question Title & Brief Description */}
                      <div className="flex-1 min-w-0 pr-2">
                        <span
                          onClick={() => handleToggleSection(sec.id)}
                          className={`text-xs font-bold block cursor-pointer transition-colors ${
                            sec.enabled ? 'text-slate-900 hover:text-sky-700' : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          {sec.name}
                        </span>
                        {briefDescription && (
                          <p
                            onClick={() => handleToggleSection(sec.id)}
                            className={`text-[11px] leading-snug mt-0.5 cursor-pointer line-clamp-2 ${
                              sec.enabled ? 'text-slate-600' : 'text-slate-400'
                            }`}
                          >
                            {briefDescription}
                          </p>
                        )}
                      </div>

                      {/* Controls Group: Marks Dropdown | [- Count +] | Subtotal Marks | [📷 Add/Edit Image] */}
                      <div className="flex items-center gap-2 shrink-0">
                        {/* Marks Dropdown */}
                        <div className="flex items-center gap-1">
                          <select
                            value={sec.marksPerQuestion || 1}
                            disabled={!sec.enabled}
                            onChange={(e) =>
                              handleUpdateSection(sec.id, {
                                marksPerQuestion: Number(e.target.value) || 1,
                              })
                            }
                            className="text-xs font-semibold px-2 py-1 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-1 focus:ring-sky-500 disabled:opacity-40 cursor-pointer"
                            title="Marks per question"
                          >
                            {[1, 2, 3, 4, 5, 6].map((m) => (
                              <option key={m} value={m}>
                                {m}M each
                              </option>
                            ))}
                          </select>
                        </div>

                        {/* [- Count +] */}
                        <div className="flex items-center border border-slate-300 rounded-lg overflow-hidden bg-white">
                          <button
                            type="button"
                            disabled={!sec.enabled || (sec.count || 0) <= 1}
                            onClick={() =>
                              handleUpdateSection(sec.id, {
                                count: Math.max(1, (sec.count || 1) - 1),
                              })
                            }
                            className="px-2 py-1 text-xs text-slate-600 hover:bg-slate-100 disabled:opacity-30 cursor-pointer font-bold"
                          >
                            -
                          </button>
                          <span className="w-8 text-center text-xs font-bold text-slate-800">
                            {sec.count || 0}
                          </span>
                          <button
                            type="button"
                            disabled={!sec.enabled}
                            onClick={() =>
                              handleUpdateSection(sec.id, {
                                count: (sec.count || 0) + 1,
                              })
                            }
                            className="px-2 py-1 text-xs text-slate-600 hover:bg-slate-100 disabled:opacity-30 cursor-pointer font-bold"
                          >
                            +
                          </button>
                        </div>

                        {/* Subtotal Marks */}
                        <div className="w-14 text-right">
                          <span
                            className={`text-xs font-extrabold ${
                              sec.enabled ? 'text-sky-700' : 'text-slate-400'
                            }`}
                          >
                            {sec.enabled ? `${subtotal}M` : '0M'}
                          </span>
                        </div>

                        {/* [📷 Add/Edit Image] */}
                        <button
                          type="button"
                          onClick={() => {
                            if (!sec.enabled) handleToggleSection(sec.id);
                            handleUpdateSection(sec.id, {
                              hasImagePlaceholder: !sec.hasImagePlaceholder,
                            });
                          }}
                          className={`px-2 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 ${
                            sec.hasImagePlaceholder
                              ? 'bg-amber-100 text-amber-900 border-amber-300 font-bold'
                              : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200'
                          }`}
                          title={
                            sec.hasImagePlaceholder
                              ? 'Visual image attached (Click to remove)'
                              : 'Add visual image/diagram container'
                          }
                        >
                          <ImageIcon className="w-3.5 h-3.5 text-amber-600" />
                          <span className="text-[11px]">
                            {sec.hasImagePlaceholder ? 'Edit Image' : 'Add Image'}
                          </span>
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Bottom Generate Button */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setActiveStep(4)}
                className="text-xs text-slate-500 hover:text-slate-800 font-semibold cursor-pointer"
              >
                ← Back to Topics
              </button>

              <button
                type="button"
                onClick={onGenerate}
                disabled={isGenerating || config.selectedTopics.length === 0}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 text-white font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer disabled:opacity-50"
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Generating Blueprint...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    <span>Generate Assessment Blueprint</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
