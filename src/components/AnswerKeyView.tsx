import React, { useState } from 'react';
import { AnswerKeyData } from '../types';
import {
  CheckCircle2,
  Copy,
  Printer,
  FileCheck,
  KeyRound,
  Award,
  BookOpen,
  Download,
  Loader2,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { downloadElementAsPdf, printElement } from '../utils/printUtils';

interface AnswerKeyViewProps {
  answerKey: AnswerKeyData;
  onPrint: () => void;
  onCopy: () => void;
  isCopied: boolean;
}

export const AnswerKeyView: React.FC<AnswerKeyViewProps> = ({
  answerKey,
  onPrint,
  onCopy,
  isCopied,
}) => {
  const { currentTheme } = useTheme();
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);
  const [pdfStatus, setPdfStatus] = useState<string | null>(null);

  const cleanGrade = answerKey.summary.grade.replace(/\s*[A-Z]$/, '');
  const isTutorial = answerKey.summary.paperType === 'Tutorial';

  const handleDownloadPdf = async () => {
    setIsDownloadingPdf(true);
    setPdfStatus('Preparing Answer Key PDF...');
    const filename = `${answerKey.summary.schoolName || 'Urmi_School'}_${answerKey.summary.subject || 'Subject'}_${cleanGrade || 'Grade'}_Answer_Key.pdf`
      .replace(/[^a-zA-Z0-9._-]/g, '_');
    try {
      await downloadElementAsPdf('printable-answer-key', filename, (msg) => setPdfStatus(msg));
    } catch (err) {
      console.error('Download error:', err);
      setPdfStatus('Export error, opening print dialog...');
      printElement('printable-answer-key');
    } finally {
      setTimeout(() => {
        setIsDownloadingPdf(false);
        setPdfStatus(null);
      }, 2500);
    }
  };

  const handlePrintClick = () => {
    printElement(
      'printable-answer-key',
      `${answerKey.summary.schoolName || 'Urmi School'} - ${answerKey.summary.subject} (${cleanGrade}) Answer Key`
    );
    if (onPrint) onPrint();
  };

  return (
    <div className="space-y-4">
      {/* Action Toolbar on Screen */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs">
        <div className="flex items-center gap-2">
          <div className="p-1 rounded-md bg-emerald-100 text-emerald-800">
            <KeyRound className="w-3.5 h-3.5" />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
            CBSE Answer Key & Marking Scheme
          </span>
          <span className="text-xs text-slate-400">•</span>
          <span className="text-xs font-semibold text-slate-600">
            {answerKey.answers.length} Questions Mapped ({answerKey.summary.totalMarks} Marks)
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onCopy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 transition-colors cursor-pointer"
          >
            {isCopied ? (
              <>
                <FileCheck className="w-3.5 h-3.5 text-emerald-600" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-slate-600" />
                Copy Answer Key
              </>
            )}
          </button>

          {/* Download PDF Button */}
          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={isDownloadingPdf}
            title="Download Answer Key as high-quality PDF directly to your computer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors cursor-pointer disabled:opacity-60"
          >
            {isDownloadingPdf ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-600" />
                <span>Saving PDF...</span>
              </>
            ) : (
              <>
                <Download className="w-3.5 h-3.5 text-emerald-600" />
                <span>Download PDF</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handlePrintClick}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white shadow-xs transition-colors cursor-pointer"
            style={{ backgroundColor: currentTheme.primary }}
          >
            <Printer className="w-3.5 h-3.5 text-white/80" />
            Print Answer Key
          </button>
        </div>
      </div>

      {/* PDF Export Progress Banner */}
      {pdfStatus && (
        <div className="no-print p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center justify-between animate-in fade-in duration-200">
          <div className="flex items-center gap-2">
            <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-600" />
            <span className="font-medium">{pdfStatus}</span>
          </div>
          <span className="text-[11px] text-emerald-600">A4 • 300 DPI</span>
        </div>
      )}

      {/* Answer Key Document */}
      <div
        id="printable-answer-key"
        className="paper-container bg-white text-slate-900 border border-slate-300 rounded-xl shadow-md sm:p-10 p-5 max-w-4xl mx-auto min-h-[900px] leading-relaxed select-text font-sans"
      >
        {/* Centered Header */}
        <div className="text-center pb-3 border-b-2 border-slate-900 mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-300 mb-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            CONFIDENTIAL • EVALUATOR'S MARKING SCHEME
          </div>

          <h1 className="text-xl sm:text-2xl font-bold uppercase tracking-wider text-slate-950 font-serif">
            {answerKey.summary.schoolName || 'URMI SCHOOL, SAMA'}
          </h1>
          <h3 className="text-sm sm:text-base font-bold uppercase tracking-wider text-slate-700 font-sans mt-0.5">
            {answerKey.summary.board || 'CBSE'}
          </h3>

          <div className="text-xs sm:text-sm font-bold uppercase tracking-wide text-slate-900 mt-2">
            {isTutorial ? `TUTORIAL NO. ${answerKey.summary.tutorialNumber || '1'} — ` : `${answerKey.summary.paperType?.toUpperCase()} — `}
            ANSWER KEY & MARKING SCHEME
          </div>

          <div className="mt-2 pt-2 border-t border-dashed border-slate-300 text-xs sm:text-sm font-medium text-slate-700 flex flex-wrap justify-center gap-4">
            <span>
              <strong>Subject:</strong> {answerKey.summary.subject}
            </span>
            <span>•</span>
            <span>
              <strong>Class:</strong> {cleanGrade}
            </span>
            <span>•</span>
            <span>
              <strong>Date:</strong> {answerKey.summary.date || '20/10/2026'}
            </span>
            <span>•</span>
            <span>
              <strong>Total Marks:</strong> {answerKey.summary.totalMarks} Marks
            </span>
          </div>
        </div>

        {/* Answers List */}
        <div className="space-y-6">
          {answerKey.answers.map((ans, idx) => (
            <div
              key={idx}
              className="question-block border border-slate-200 rounded-xl p-4 sm:p-5 bg-slate-50/50 hover:bg-slate-50/90 transition-colors"
            >
              {/* Question Header */}
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <span
                    className="w-7 h-7 rounded-lg text-white text-xs font-bold flex items-center justify-center shadow-2xs"
                    style={{ backgroundColor: currentTheme.primary }}
                  >
                    Q{ans.questionNumber}
                  </span>
                  <div>
                    <span className="text-xs font-bold text-slate-800 uppercase tracking-wide">
                      {ans.sectionName}
                    </span>
                    {ans.questionSnippet && (
                      <span className="text-xs text-slate-500 ml-2 italic">
                        ({ans.questionSnippet})
                      </span>
                    )}
                  </div>
                </div>

                <div className="text-right">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-bold bg-white border border-slate-200 text-slate-900 shadow-2xs">
                    <Award className="w-3 h-3 text-amber-500" />
                    {ans.marks} {ans.marks === 1 ? 'Mark' : 'Marks'}
                  </span>
                </div>
              </div>

              {/* Correct Option for MCQs */}
              {ans.correctOption && (
                <div className="mb-3">
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                    Correct Option:
                  </span>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs sm:text-sm font-bold">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{ans.correctOption}</span>
                  </div>
                </div>
              )}

              {/* Model Answer */}
              <div className="mb-3">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                  Expected Model Answer:
                </span>
                <div className="p-3 bg-white rounded-lg border border-slate-200 text-xs sm:text-sm text-slate-900 whitespace-pre-wrap leading-relaxed">
                  {ans.modelAnswer}
                </div>
              </div>

              {/* Marking Scheme Breakdown */}
              {ans.markingScheme && ans.markingScheme.length > 0 && (
                <div className="mb-3">
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                    Marking Scheme & Marks Distribution:
                  </span>
                  <ul className="list-disc pl-5 space-y-1 text-xs text-slate-700 bg-white p-2.5 rounded-lg border border-slate-200">
                    {ans.markingScheme.map((item, mIdx) => (
                      <li key={mIdx}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Evaluation Rubric */}
              {ans.rubric && (
                <div className="mb-3">
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                    Evaluation Rubric (For Subjective / Creative items):
                  </span>
                  <div className="p-2.5 bg-sky-50 border border-sky-200 rounded-lg text-xs text-sky-950 italic">
                    {ans.rubric}
                  </div>
                </div>
              )}

              {/* Keywords */}
              {ans.keywords && ans.keywords.length > 0 && (
                <div>
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                    Essential Evaluation Keywords:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {ans.keywords.map((kw, kIdx) => (
                      <span
                        key={kIdx}
                        className="px-2 py-0.5 bg-slate-200/80 text-slate-700 rounded text-xs font-medium"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Paper End Mark */}
        <div className="mt-10 pt-4 text-center border-t border-slate-300 text-xs font-sans text-slate-500">
          *** END OF ANSWER KEY & RUBRIC ***
        </div>
      </div>
    </div>
  );
};
