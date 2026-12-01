import React, { useState } from 'react';
import { ExamPaperData, QuestionItem } from '../types';
import {
  Edit3,
  Check,
  Printer,
  Copy,
  FileCheck,
  Code,
  Eye,
  Image as ImageIcon,
  Upload,
  Trash2,
  Download,
  Loader2,
  FileText,
  SlidersHorizontal,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { formatPaperToPlainText } from '../utils/formatters';
import { downloadElementAsPdf, printElement } from '../utils/printUtils';
import { downloadPaperAsDocx } from '../utils/docxUtils';

interface QuestionPaperViewProps {
  paper: ExamPaperData;
  onUpdatePaper: (updated: ExamPaperData) => void;
  onPrint: () => void;
  onCopy: () => void;
  isCopied: boolean;
}

// Format Section Title helper: Centered, uppercase with [X MARKS]
const getFormattedSectionTitle = (name: string, totalMarks: number, sIdx?: number): string => {
  let clean = (name || '').replace(/\s*[-—–]\s*\[?\d+\s*(?:MARKS?|M)\]?/gi, '').trim();
  clean = clean.replace(/\[\d+\s*(?:MARKS?|M)\]/gi, '').trim();
  if (sIdx !== undefined && !/^SECTION\s+[A-Z]/i.test(clean)) {
    const letter = String.fromCharCode(65 + (sIdx % 26));
    clean = `SECTION ${letter}: ${clean}`;
  }
  return `${clean.toUpperCase()} – [${totalMarks} MARKS]`;
};

// Helper to separate prompt statement from word clues, strip raw image placeholders & blank lines
const parseQuestionContent = (question: QuestionItem) => {
  let promptText = question.text || '';

  // Strip raw [IMAGE_PLACEHOLDER] or legacy tags from prompt sentence text
  promptText = promptText.replace(/\[IMAGE_PLACEHOLDER\]/gi, '').trim();
  promptText = promptText.replace(/\[📷\s*TEACHER:[^\]]+\]/gi, '').trim();
  promptText = promptText.replace(/\[TEACHER:[^\]]+\]/gi, '').trim();

  // Extract word clues if present in text but not in question.wordClues
  let clues = question.wordClues || '';
  if (!clues) {
    const clueMatch = promptText.match(/(?:Clue\s*words?|Help\s*words?|Help\s*box|Clues?|Keywords?):\s*([^\n]+)/i);
    if (clueMatch) {
      clues = clueMatch[1].trim();
      promptText = promptText.replace(/(?:Clue\s*words?|Help\s*words?|Help\s*box|Clues?|Keywords?):\s*[^\n]+/i, '').trim();
    }
  }

  // Strip trailing blank lines
  promptText = promptText.replace(/(\n\s*_{3,})+$/g, '').trim();

  return { promptText, clues };
};

export const QuestionPaperView: React.FC<QuestionPaperViewProps> = ({
  paper,
  onUpdatePaper,
  onPrint,
  onCopy,
  isCopied,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [viewMode, setViewMode] = useState<'paper' | 'markdown'>('paper');
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);
  const [isDownloadingWord, setIsDownloadingWord] = useState(false);
  const [actionStatus, setActionStatus] = useState<string | null>(null);
  const { currentTheme } = useTheme();

  // Selected image for active overlay toolbar toggle
  const [activeImageToolbar, setActiveImageToolbar] = useState<string | null>(null);

  const cleanGrade = paper.header.grade.replace(/\s*[A-Z]$/, '');
  const isTutorial = paper.header.paperType === 'Tutorial';

  const formatDateToDDMMYYYY = (val?: string): string => {
    if (!val) {
      const d = new Date();
      const day = String(d.getDate()).padStart(2, '0');
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const year = d.getFullYear();
      return `${day}/${month}/${year}`;
    }
    if (/^\d{2}[\/\-]\d{2}[\/\-]\d{4}$/.test(val)) {
      return val.replace(/-/g, '/');
    }
    if (/^\d{4}-\d{2}-\d{2}/.test(val)) {
      const [y, m, d] = val.split('T')[0].split('-');
      return `${d}/${m}/${y}`;
    }
    return val;
  };

  const dynamicPaperTitle = (
    paper.header.examName && paper.header.examName.trim()
      ? paper.header.examName
      : isTutorial
      ? `TUTORIAL ASSESSMENT ${paper.header.tutorialNumber || '1'}`
      : paper.header.paperType === 'Worksheet'
      ? `WORKSHEET ${paper.header.tutorialNumber || '1'}`
      : paper.header.paperType || 'QUESTION PAPER'
  ).toUpperCase();

  const handleDownloadPdf = async () => {
    setIsDownloadingPdf(true);
    setActionStatus('Preparing high-resolution A4 PDF (Times New Roman 13pt)...');
    const filename = `${paper.header.schoolName || 'Urmi_School'}_${paper.header.subject || 'Subject'}_${cleanGrade || 'Grade'}_${paper.header.paperType || 'Paper'}.pdf`
      .replace(/[^a-zA-Z0-9._-]/g, '_');
    try {
      await downloadElementAsPdf('printable-exam-paper', filename, (msg) => setActionStatus(msg));
    } catch (err) {
      console.error('Download error:', err);
      setActionStatus('Export error, opening print dialog...');
      printElement('printable-exam-paper');
    } finally {
      setTimeout(() => {
        setIsDownloadingPdf(false);
        setActionStatus(null);
      }, 2500);
    }
  };

  const handleDownloadWord = async () => {
    setIsDownloadingWord(true);
    setActionStatus('Generating Microsoft Word (.docx) assessment file in Times New Roman 13pt (1.15 line spacing)...');
    const filename = `${paper.header.schoolName || 'Urmi_School'}_${paper.header.subject || 'Subject'}_${cleanGrade || 'Grade'}_${paper.header.paperType || 'Paper'}.docx`
      .replace(/[^a-zA-Z0-9._-]/g, '_');
    try {
      await downloadPaperAsDocx(paper, filename, (msg) => setActionStatus(msg));
    } catch (err) {
      console.error('Word export error:', err);
      setActionStatus('Word export failed.');
    } finally {
      setTimeout(() => {
        setIsDownloadingWord(false);
        setActionStatus(null);
      }, 2500);
    }
  };

  const handlePrintClick = () => {
    printElement(
      'printable-exam-paper',
      `${paper.header.schoolName} - ${paper.header.subject} (${cleanGrade})`
    );
    if (onPrint) onPrint();
  };

  const handleHeaderChange = (field: keyof ExamPaperData['header'], value: any) => {
    onUpdatePaper({
      ...paper,
      header: {
        ...paper.header,
        [field]: value,
      },
    });
  };

  const handleSectionHeadingChange = (sectionId: string, name: string) => {
    const nextSections = paper.sections.map((sec) =>
      sec.id === sectionId ? { ...sec, name } : sec
    );
    onUpdatePaper({ ...paper, sections: nextSections });
  };

  const handleSectionInstructionChange = (sectionId: string, instructions: string) => {
    const nextSections = paper.sections.map((sec) =>
      sec.id === sectionId ? { ...sec, instructions } : sec
    );
    onUpdatePaper({ ...paper, sections: nextSections });
  };

  const handleQuestionChange = (
    sectionId: string,
    questionId: string,
    field: keyof QuestionItem,
    value: any
  ) => {
    const nextSections = paper.sections.map((sec) => {
      if (sec.id !== sectionId) return sec;
      const nextQuestions = sec.questions.map((q) => {
        if (q.id !== questionId) return q;
        return { ...q, [field]: value };
      });
      return { ...sec, questions: nextQuestions };
    });
    onUpdatePaper({ ...paper, sections: nextSections });
  };

  const handleOptionChange = (
    sectionId: string,
    questionId: string,
    optIdx: number,
    val: string
  ) => {
    const nextSections = paper.sections.map((sec) => {
      if (sec.id !== sectionId) return sec;
      const nextQuestions = sec.questions.map((q) => {
        if (q.id !== questionId || !q.options) return q;
        const newOpts = [...q.options];
        newOpts[optIdx] = val;
        return { ...q, options: newOpts };
      });
      return { ...sec, questions: nextQuestions };
    });
    onUpdatePaper({ ...paper, sections: nextSections });
  };

  const handleImageUpload = (
    sectionId: string,
    questionId: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        handleQuestionChange(sectionId, questionId, 'customUploadedImage', reader.result);
        handleQuestionChange(sectionId, questionId, 'hasImagePlaceholder', true);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = (sectionId: string, questionId: string) => {
    const nextSections = paper.sections.map((sec) => {
      if (sec.id !== sectionId) return sec;
      const nextQuestions = sec.questions.map((q) => {
        if (q.id !== questionId) return q;
        const copy = { ...q };
        delete copy.customUploadedImage;
        copy.hasImagePlaceholder = true; // retains placeholder so teacher can upload another
        return copy;
      });
      return { ...sec, questions: nextQuestions };
    });
    onUpdatePaper({ ...paper, sections: nextSections });
    setActiveImageToolbar(null);
  };

  const handleResizeImage = (
    sectionId: string,
    questionId: string,
    width: 'small' | 'medium' | 'large' | 'full'
  ) => {
    handleQuestionChange(sectionId, questionId, 'imageWidth', width);
  };

  const markdownContent = formatPaperToPlainText(paper);

  return (
    <div className="space-y-4">
      {/* Top Action Toolbar */}
      <div className="no-print bg-white p-3.5 rounded-2xl border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-3">
        {/* Left: View Mode Pills */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => setViewMode('paper')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              viewMode === 'paper'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Eye className="w-3.5 h-3.5 text-sky-600" />
            <span>Standard View</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('markdown')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              viewMode === 'markdown'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Code className="w-3.5 h-3.5 text-indigo-600" />
            <span>Markdown</span>
          </button>
        </div>

        {/* Right: Export & Editing Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          {viewMode === 'paper' && (
            <button
              type="button"
              onClick={() => setIsEditing(!isEditing)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                isEditing
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-300 font-bold'
                  : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-300'
              }`}
            >
              {isEditing ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Done Editing</span>
                </>
              ) : (
                <>
                  <Edit3 className="w-3.5 h-3.5 text-slate-600" />
                  <span>Edit Text</span>
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={onCopy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 transition-colors cursor-pointer"
          >
            {isCopied ? (
              <>
                <FileCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-slate-600" />
                <span>Copy</span>
              </>
            )}
          </button>

          {/* Download Word File (.docx) Button */}
          <button
            type="button"
            onClick={handleDownloadWord}
            disabled={isDownloadingWord}
            title="Download assessment paper as Microsoft Word (.docx) file with Calibri 11pt, 1.15 line spacing"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-blue-900 bg-blue-50 hover:bg-blue-100 border border-blue-300 transition-colors cursor-pointer disabled:opacity-60 shadow-xs"
          >
            {isDownloadingWord ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-700" />
                <span>Saving .docx...</span>
              </>
            ) : (
              <>
                <FileText className="w-3.5 h-3.5 text-blue-700" />
                <span>Download Word (.docx)</span>
              </>
            )}
          </button>

          {/* Download PDF Button */}
          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={isDownloadingPdf}
            title="Download assessment paper as high-quality PDF"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-sky-800 bg-sky-50 hover:bg-sky-100 border border-sky-300 transition-colors cursor-pointer disabled:opacity-60"
          >
            {isDownloadingPdf ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin text-sky-600" />
                <span>Saving PDF...</span>
              </>
            ) : (
              <>
                <Download className="w-3.5 h-3.5 text-sky-600" />
                <span>PDF</span>
              </>
            )}
          </button>

          {/* Print Button */}
          <button
            type="button"
            onClick={handlePrintClick}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 shadow-xs transition-colors cursor-pointer"
            title="Open browser print dialog"
          >
            <Printer className="w-3.5 h-3.5 text-white/90" />
            <span>Print Paper</span>
          </button>
        </div>
      </div>

      {/* Progress / Status Banner */}
      {actionStatus && (
        <div className="no-print p-2.5 rounded-lg bg-sky-50 border border-sky-200 text-sky-900 text-xs flex items-center justify-between animate-in fade-in duration-200">
          <div className="flex items-center gap-2">
            <Loader2 className="w-3.5 h-3.5 animate-spin text-sky-600" />
            <span className="font-medium">{actionStatus}</span>
          </div>
          <span className="text-[11px] text-sky-700 font-semibold">
            Calibri 11pt • Line spacing 1.15 • After: 8-10pt
          </span>
        </div>
      )}

      {viewMode === 'markdown' ? (
        /* Markdown View */
        <div className="bg-slate-900 text-slate-100 rounded-2xl p-5 border border-slate-800 font-mono text-xs leading-relaxed max-w-4xl mx-auto overflow-x-auto shadow-md">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800 text-slate-400">
            <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[11px]">
              <Code className="w-3.5 h-3.5 text-indigo-400" />
              CBSE Assessment Markdown
            </span>
            <span className="text-[11px] text-slate-400">Centered headings & 2-column table</span>
          </div>
          <pre className="whitespace-pre-wrap select-all font-mono leading-relaxed text-slate-200">
            {markdownContent}
          </pre>
        </div>
      ) : (
        /* ========================================================================= */
        /* ACTUAL PRINTABLE ASSESSMENT PAPER (Times New Roman 13pt, 1.15 lines, 8pt after) */
        /* ========================================================================= */
        <div
          id="printable-exam-paper"
          className="paper-container bg-white text-black border border-slate-300 rounded-xl shadow-md max-w-4xl mx-auto min-h-[1000px] select-text text-left"
          style={{
            fontFamily: "'Times New Roman', Times, serif",
            fontSize: '13pt',
            lineHeight: '1.15',
            color: '#000000',
            padding: '1in',
          }}
        >
          {/* HEADER LAYOUT:
              1. Top Header Row: Top Left BRG Group Logo, Top Center URMI SCHOOL SAMA Logo.
              2. No standalone titles outside the grid.
              3. 3-Row Condensed Metadata Grid Layout:
                 Row 1: [Left] Class: Grade X | [Center, Bold] CBSE 2026-27 | [Right] Subject: [Subject Name]
                 Row 2: [Left] Max Marks: XX | [Center, Bold] [Dynamic Paper Type, e.g., TUTORIAL ASSESSMENT 1] | [Right] Date: DD/MM/YYYY
                 Row 3: [Left] Student Name: _________________ | [Right] Roll No: _______ */}
          <div className="header-block pb-1" style={{ marginBottom: '8pt' }}>
            {/* 1. Header Logos Row */}
            <div className="header-logos-row relative flex items-center justify-between mb-2 min-h-[50px]">
              {/* Top Left Alignment: BRG Group Logo */}
              <div className="w-1/4 flex justify-start items-center">
                <img
                  src="/assets/images/brg_group_logo.png"
                  alt="BRG GROUP"
                  className="h-12 w-auto object-contain block"
                />
              </div>

              {/* Top Center Alignment: URMI SCHOOL SAMA Text Logo */}
              <div className="w-1/2 flex justify-center items-center text-center">
                <img
                  src="/assets/images/urmi_school_sama_logo.png"
                  alt="URMI SCHOOL SAMA"
                  className="h-8 w-auto object-contain mx-auto block"
                />
              </div>

              {/* Top Right: Balanced empty column for optical center */}
              <div className="w-1/4" />
            </div>

            {/* 2. Metadata Grid Layout (Invisible Borderless Grid & Single-Line Center) */}
            <div
              className="metadata-grid text-black w-full"
              style={{
                fontSize: '13pt',
                lineHeight: '1.15',
                border: 'none',
                padding: '2pt 0',
              }}
            >
              {/* Row 1: [Left 25%] Class: Grade X | [Center 50%, Bold] CBSE 2026-27 | [Right 25%] Subject: [Subject Name] */}
              <div className="flex items-center w-full" style={{ marginBottom: '4pt' }}>
                <div className="w-[25%] text-left font-bold truncate">
                  Class: {cleanGrade}
                </div>
                <div className="w-[50%] text-center font-bold whitespace-nowrap">
                  CBSE 2026-27
                </div>
                <div className="w-[25%] text-right font-bold truncate">
                  Subject: {paper.header.subject}
                </div>
              </div>

              {/* Row 2: [Left 25%] Max Marks: XX | [Center 50%, Bold] [Dynamic Paper Type] | [Right 25%] Date: DD/MM/YYYY */}
              <div className="flex items-center w-full" style={{ marginBottom: '4pt' }}>
                <div className="w-[25%] text-left font-bold truncate">
                  Max Marks: {paper.header.totalMarks}
                </div>
                <div className="w-[50%] text-center font-bold uppercase whitespace-nowrap overflow-hidden text-ellipsis">
                  {dynamicPaperTitle}
                </div>
                <div className="w-[25%] text-right font-bold truncate">
                  Date: {formatDateToDDMMYYYY(paper.header.date)}
                </div>
              </div>

              {/* Row 3: [Left] Student Name: _________________ | [Right] Roll No: _______ */}
              <div className="flex justify-between items-center w-full" style={{ marginTop: '2pt' }}>
                <div className="text-left">
                  Student Name: <span className="font-mono">_________________</span>
                </div>
                <div className="text-right">
                  Roll No: <span className="font-mono">_______</span>
                </div>
              </div>
            </div>

            {/* 5. Header Divider Line: Single, solid black horizontal line (1pt thickness) spanning full width */}
            <div
              className="header-divider-line w-full border-b border-black"
              style={{
                borderBottomWidth: '1pt',
                borderBottomStyle: 'solid',
                borderBottomColor: '#000000',
                marginTop: '8pt',
                marginBottom: '10pt',
              }}
            />
          </div>

          {/* General Instructions (if present) */}
          {paper.header.generalInstructions && paper.header.generalInstructions.length > 0 && (
            <div
              className="general-instructions text-black"
              style={{
                fontSize: '13pt',
                lineHeight: '1.15',
                marginBottom: '8pt',
              }}
            >
              <strong>General Instructions:</strong>
              <ul className="list-disc pl-6 space-y-0.5 mt-1">
                {paper.header.generalInstructions.map((ins, i) => (
                  <li key={i}>{ins}</li>
                ))}
              </ul>
            </div>
          )}

          {/* SECTIONS & QUESTIONS */}
          <div className="sections-container">
            {paper.sections.map((section, sIdx) => (
              <div key={section.id || sIdx} className="section-block" style={{ marginBottom: '12pt' }}>
                {/* Section Header: Centered, Bold */}
                <div
                  className="section-title text-center font-bold text-black uppercase"
                  style={{
                    fontSize: '13pt',
                    lineHeight: '1.15',
                    margin: '10pt 0 4pt 0',
                  }}
                >
                  {isEditing ? (
                    <input
                      type="text"
                      value={section.name}
                      onChange={(e) => handleSectionHeadingChange(section.id, e.target.value)}
                      className="w-full text-center font-bold border border-amber-300 rounded bg-amber-50"
                      style={{ fontSize: '13pt' }}
                    />
                  ) : (
                    getFormattedSectionTitle(section.name, section.totalMarks, sIdx)
                  )}
                </div>

                {/* Section Directive / Instructions */}
                {section.instructions && (
                  <div
                    className="section-instruction italic text-black"
                    style={{
                      fontSize: '13pt',
                      lineHeight: '1.15',
                      marginBottom: '6pt',
                    }}
                  >
                    {isEditing ? (
                      <input
                        type="text"
                        value={section.instructions}
                        onChange={(e) => handleSectionInstructionChange(section.id, e.target.value)}
                        className="w-full italic border border-amber-300 rounded bg-amber-50"
                        style={{ fontSize: '13pt' }}
                      />
                    ) : (
                      section.instructions
                    )}
                  </div>
                )}

                {/* Questions List */}
                <div className="questions-list">
                  {section.questions.map((question, qIdx) => {
                    const { promptText, clues } = parseQuestionContent(question);
                    const isVisualQuestion =
                      Boolean(question.hasImagePlaceholder) ||
                      Boolean(question.customUploadedImage) ||
                      (question.text || '').includes('[IMAGE_PLACEHOLDER]') ||
                      ['identify_picture', 'label_diagram', 'draw_color', 'map_work'].includes(
                        question.type as string
                      );

                    const imgWidthClass =
                      question.imageWidth === 'small'
                        ? 'max-w-[180px]'
                        : question.imageWidth === 'medium'
                        ? 'max-w-[300px]'
                        : question.imageWidth === 'large'
                        ? 'max-w-[460px]'
                        : 'w-full max-w-full';

                    return (
                      <div
                        key={question.id || qIdx}
                        className="question-item text-black"
                        style={{
                          fontSize: '13pt',
                          lineHeight: '1.15',
                          marginTop: '0',
                          marginBottom: '8pt', // Paragraph spacing: 0pt before, 8 points after
                        }}
                      >
                        {/* 1. QUESTION PROMPT TEXT (Sequential Q1, Q2, Q3 with Marks [1] on far right) */}
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1 text-left">
                            <span className="font-bold">Q{question.questionNumber}. </span>
                            {isEditing ? (
                              <textarea
                                rows={2}
                                value={question.text}
                                onChange={(e) =>
                                  handleQuestionChange(section.id, question.id, 'text', e.target.value)
                                }
                                className="w-full border border-amber-300 rounded p-1 bg-amber-50"
                                style={{ fontSize: '13pt' }}
                              />
                            ) : (
                              <span>{promptText} </span>
                            )}
                          </div>
                          {/* Marks on far right: [1] */}
                          <div className="font-bold whitespace-nowrap text-right pl-3 shrink-0">
                            [{question.marks}]
                          </div>
                        </div>

                        {/* 2. VISUAL PLACEHOLDER & INLINE IMAGE HANDLING:
                            When visual question is requested, insert exact text "[IMAGE_PLACEHOLDER]" directly below question text */}
                        {isVisualQuestion && (
                          <div className="inline-image-container my-2 text-center">
                            {question.customUploadedImage ? (
                              <div
                                className="relative group/img inline-block mx-auto"
                                onMouseEnter={() => setActiveImageToolbar(question.id)}
                                onMouseLeave={() => setActiveImageToolbar(null)}
                                onClick={() =>
                                  setActiveImageToolbar(
                                    activeImageToolbar === question.id ? null : question.id
                                  )
                                }
                              >
                                <img
                                  src={question.customUploadedImage}
                                  alt={`Visual for Question ${question.questionNumber}`}
                                  className={`border border-black object-contain mx-auto block ${imgWidthClass}`}
                                  style={{ maxHeight: '240px' }}
                                />

                                {/* IMAGE OVERLAY TOOLBAR:
                                    Options: [Replace Image], [Crop / Resize], [Delete] */}
                                <div
                                  className={`no-print absolute top-1.5 right-1.5 flex items-center gap-1 bg-slate-900/90 text-white p-1 rounded-lg shadow-lg transition-opacity z-20 ${
                                    activeImageToolbar === question.id
                                      ? 'opacity-100'
                                      : 'opacity-0 group-hover/img:opacity-100'
                                  }`}
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  {/* Replace Image */}
                                  <label
                                    className="p-1 hover:bg-white/20 rounded cursor-pointer text-[11px] font-sans flex items-center gap-1"
                                    title="Replace Image with another file"
                                  >
                                    <Upload className="w-3 h-3" />
                                    <span>Replace</span>
                                    <input
                                      type="file"
                                      accept="image/*"
                                      onChange={(e) =>
                                        handleImageUpload(section.id, question.id, e)
                                      }
                                      className="hidden"
                                    />
                                  </label>

                                  {/* Crop / Resize */}
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const sizes: ('small' | 'medium' | 'large' | 'full')[] = [
                                        'small',
                                        'medium',
                                        'large',
                                        'full',
                                      ];
                                      const curIdx = sizes.indexOf(question.imageWidth || 'medium');
                                      const nextSize = sizes[(curIdx + 1) % sizes.length];
                                      handleResizeImage(section.id, question.id, nextSize);
                                    }}
                                    className="p-1 hover:bg-white/20 rounded text-[11px] font-sans flex items-center gap-1 cursor-pointer"
                                    title={`Resize image (Current: ${
                                      question.imageWidth || 'medium'
                                    })`}
                                  >
                                    <SlidersHorizontal className="w-3 h-3" />
                                    <span className="capitalize">
                                      {question.imageWidth || 'Medium'}
                                    </span>
                                  </button>

                                  {/* Delete */}
                                  <button
                                    type="button"
                                    onClick={() => handleRemoveImage(section.id, question.id)}
                                    className="p-1 hover:bg-rose-600 rounded text-[11px] font-sans text-rose-300 hover:text-white cursor-pointer"
                                    title="Delete Image from question"
                                  >
                                    <Trash2 className="w-3 h-3" />
                                  </button>
                                </div>
                              </div>
                            ) : (
                              /* Visual Placeholder Container: Displays [IMAGE_PLACEHOLDER] text directly below question */
                              <div className="p-3 border border-dashed border-slate-400 rounded-lg bg-slate-50/70 text-center my-1.5 max-w-sm mx-auto">
                                <div className="font-mono font-bold text-xs text-slate-800 tracking-wider">
                                  [IMAGE_PLACEHOLDER]
                                </div>
                                <div className="text-[10px] text-slate-500 font-sans mt-0.5">
                                  Stimulus illustration container for Q{question.questionNumber}
                                </div>
                                <div className="no-print mt-2">
                                  <label className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-sans font-bold rounded bg-sky-600 hover:bg-sky-500 text-white cursor-pointer shadow-xs transition-colors">
                                    <Upload className="w-3.5 h-3.5" />
                                    <span>Attach Question Image</span>
                                    <input
                                      type="file"
                                      accept="image/*"
                                      onChange={(e) => handleImageUpload(section.id, question.id, e)}
                                      className="hidden"
                                    />
                                  </label>
                                </div>
                              </div>
                            )}
                          </div>
                        )}

                        {/* 3. MULTIPLE CHOICE OPTIONS: 4 clear options (A, B, C, D) formatted on separate lines */}
                        {question.options && question.options.length > 0 && (
                          <div className="options-container space-y-1 pl-6 my-1 text-left">
                            {question.options.map((opt, oIdx) => (
                              <div
                                key={oIdx}
                                className="option-item text-black"
                                style={{
                                  fontSize: '13pt',
                                  lineHeight: '1.15',
                                }}
                              >
                                {isEditing ? (
                                  <input
                                    type="text"
                                    value={opt}
                                    onChange={(e) =>
                                      handleOptionChange(section.id, question.id, oIdx, e.target.value)
                                    }
                                    className="w-full border border-amber-300 rounded px-1 bg-amber-50"
                                    style={{ fontSize: '13pt' }}
                                  />
                                ) : (
                                  <span>{opt}</span>
                                )}
                              </div>
                            ))}
                          </div>
                        )}

                        {/* 4. BLANK WRITING SPACE for Short/Long Answer */}
                        {(question.type === 'short' ||
                          question.type === 'give_reasons' ||
                          question.type === 'long') && (
                          <div className="pl-6 text-black my-1 font-mono" style={{ fontSize: '13pt', lineHeight: '1.15' }}>
                            Ans: ____________________________________________________________________
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* FOOTER: Center the text "- ALL THE BEST -" at the very end */}
          <div
            className="footer-closing text-center font-bold text-black mt-8 pt-4 border-t border-black select-none"
            style={{
              fontSize: '13pt',
              lineHeight: '1.15',
            }}
          >
            - ALL THE BEST -
          </div>
        </div>
      )}
    </div>
  );
};
