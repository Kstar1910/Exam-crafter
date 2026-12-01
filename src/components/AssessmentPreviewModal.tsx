import React, { useState } from 'react';
import { LibraryPaperItem } from '../types/auth';
import {
  X,
  Printer,
  Download,
  BookOpen,
  ArrowRight,
  Sparkles,
  FileText,
  KeyRound,
  CheckCircle2,
  Loader2,
} from 'lucide-react';
import { printElement, downloadElementAsPdf } from '../utils/printUtils';
import { downloadPaperAsDocx } from '../utils/docxUtils';

interface AssessmentPreviewModalProps {
  item: LibraryPaperItem | null;
  onClose: () => void;
  onOpenInStudio: (item: LibraryPaperItem) => void;
  onShowToast: (msg: string) => void;
}

export const AssessmentPreviewModal: React.FC<AssessmentPreviewModalProps> = ({
  item,
  onClose,
  onOpenInStudio,
  onShowToast,
}) => {
  const [activeTab, setActiveTab] = useState<'paper' | 'answers'>('paper');
  const [isDownloadingWord, setIsDownloadingWord] = useState(false);

  if (!item) return null;

  const { paper, answerKey } = item.payload;

  const handlePrint = () => {
    onShowToast(`Preparing print document for ${item.title}...`);
    printElement('library-preview-content', `${item.title} - ${item.grade}`);
  };

  const handleDownloadPdf = async () => {
    onShowToast('Generating high-resolution A4 PDF...');
    const filename = `${item.title.replace(/[^a-zA-Z0-9]/g, '_')}_${item.grade}.pdf`;
    await downloadElementAsPdf('library-preview-content', filename, (msg) => onShowToast(msg));
  };

  const handleDownloadWord = async () => {
    setIsDownloadingWord(true);
    onShowToast('Generating Microsoft Word (.docx) assessment document...');
    const filename = `${item.title.replace(/[^a-zA-Z0-9]/g, '_')}_${item.grade}.docx`;
    await downloadPaperAsDocx(paper, filename, (msg) => onShowToast(msg));
    setIsDownloadingWord(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="flex min-h-full items-center justify-center p-3 sm:p-6">
        <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200 animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
          {/* Header */}
          <div className="bg-[#0a192f] text-white p-4 sm:p-5 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <span
                className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                  item.paperType === 'Tutorial'
                    ? 'bg-amber-500/20 text-amber-300 border-amber-400/30'
                    : item.paperType === 'Worksheet'
                    ? 'bg-sky-500/20 text-sky-300 border-sky-400/30'
                    : 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30'
                }`}
              >
                {item.paperType}
              </span>
              <div>
                <h2 className="text-sm sm:text-base font-bold text-white line-clamp-1">
                  {item.title}
                </h2>
                <p className="text-[11px] text-slate-300">
                  {item.grade} • {item.subject} • {item.totalMarks} Marks • {item.date}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleDownloadWord}
                disabled={isDownloadingWord}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold cursor-pointer shadow-xs"
                title="Download Word (.docx)"
              >
                {isDownloadingWord ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <FileText className="w-3.5 h-3.5" />
                )}
                <span>Word (.docx)</span>
              </button>

              <button
                type="button"
                onClick={handlePrint}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold cursor-pointer"
                title="Print assessment"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadPdf}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold cursor-pointer shadow-xs"
                title="Download A4 PDF"
              >
                <Download className="w-3.5 h-3.5" />
                <span>PDF</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenInStudio(item);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold cursor-pointer shadow-xs"
              >
                <span>Edit in Studio</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer ml-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Sub Navigation: Paper vs Answer Key */}
          <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-6 py-2 shrink-0">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setActiveTab('paper')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === 'paper'
                    ? 'bg-white text-sky-800 shadow-xs border border-slate-200'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Question Paper</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('answers')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === 'answers'
                    ? 'bg-white text-sky-800 shadow-xs border border-slate-200'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <KeyRound className="w-3.5 h-3.5" />
                <span>Answer Key & Rubric</span>
              </button>
            </div>

            <div className="text-[11px] text-slate-500 font-medium">
              Urmi School Sama Assessment Archive • Times New Roman 13pt
            </div>
          </div>

          {/* Document Content View */}
          <div className="p-6 overflow-y-auto flex-1 bg-slate-100">
            <div
              id="library-preview-content"
              className="bg-white p-8 rounded-xl shadow-sm border border-slate-300 max-w-3xl mx-auto text-black"
              style={{
                fontFamily: "'Times New Roman', Times, serif",
                fontSize: '13pt',
                lineHeight: '1.0',
                color: '#000000',
              }}
            >
              {/* Exam Header */}
              <div className="text-center pb-2 mb-2">
                {/* Official Logo */}
                <div className="text-center mb-1">
                  <img
                    src="/assets/images/urmi_header_logo.png"
                    alt="URMI SCHOOL SAMA"
                    className="mx-auto block h-auto max-h-16 object-contain"
                    style={{ maxHeight: '55px' }}
                  />
                </div>

                {/* "CBSE" bold 13pt centered */}
                <div className="text-center font-bold text-black text-[13pt] my-1">
                  CBSE
                </div>

                {/* Title */}
                <div className="text-center font-bold text-black text-[13pt] uppercase mb-2">
                  {paper.header.examName || `${paper.header.paperType.toUpperCase()} ASSESSMENT`}
                </div>

                {/* Metadata Box */}
                <div className="border border-black p-2 my-2 text-black text-[13pt]">
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-left">
                    <div>
                      <strong>Student Name:</strong>{' '}
                      <span className="font-mono">___________________________</span>
                    </div>
                    <div className="text-right">
                      <strong>Roll No:</strong> <span className="font-mono">_________</span> &nbsp;&nbsp;{' '}
                      <strong>Sec:</strong> <span className="font-mono">_____</span>
                    </div>
                    <div>
                      <strong>Class:</strong> {paper.header.grade} &nbsp;&nbsp;&nbsp;&nbsp;{' '}
                      <strong>Subject:</strong> {paper.header.subject}
                    </div>
                    <div className="text-right">
                      <strong>Date:</strong> {paper.header.date || '20/10/2026'} &nbsp;&nbsp;&nbsp;&nbsp;{' '}
                      <strong>Time:</strong> {paper.header.timeAllowed} &nbsp;&nbsp;&nbsp;&nbsp;{' '}
                      <strong>Max Marks:</strong> {paper.header.totalMarks}
                    </div>
                  </div>
                </div>

                {paper.header.generalInstructions && paper.header.generalInstructions.length > 0 && (
                  <div className="text-left text-black my-2">
                    <strong>General Instructions:</strong>
                    <ul className="list-disc pl-6 space-y-0.5 mt-1">
                      {paper.header.generalInstructions.map((ins, i) => (
                        <li key={i}>{ins}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {activeTab === 'paper' ? (
                <div className="space-y-4">
                  {paper.sections.map((section, sIdx) => (
                    <div key={section.id || sIdx} className="space-y-2">
                      <div className="text-center font-bold text-black uppercase mt-3">
                        {section.name} [{section.totalMarks} Marks]
                      </div>
                      {section.instructions && (
                        <p className="italic text-black mb-1">{section.instructions}</p>
                      )}

                      <div className="space-y-2.5">
                        {section.questions.map((q, qIdx) => (
                          <div key={q.id || qIdx} className="space-y-1">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <span className="font-bold">Q{q.questionNumber || qIdx + 1}. </span>
                                <span>{q.text} </span>
                                <span className="font-bold">[{q.marks}M]</span>
                              </div>
                            </div>

                            {/* Inline Image directly below prompt */}
                            {q.customUploadedImage && (
                              <div className="my-1 text-center">
                                <img
                                  src={q.customUploadedImage}
                                  alt=""
                                  className="border border-black object-contain mx-auto max-h-48"
                                />
                              </div>
                            )}

                            {q.options && (
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 pl-5">
                                {q.options.map((opt, oIdx) => (
                                  <div key={oIdx}>{opt}</div>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}

                  {/* Centered "- ALL THE BEST -" Footer */}
                  <div className="text-center font-bold text-black mt-8 pt-4 border-t border-black select-none text-[13pt]">
                    - ALL THE BEST -
                  </div>
                </div>
              ) : (
                <div className="space-y-3 font-sans">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500 pb-1 border-b">
                    Model Answers & Marking Scheme
                  </div>

                  {answerKey.answers.map((ans, aIdx) => (
                    <div
                      key={aIdx}
                      className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-sans space-y-1"
                    >
                      <div className="flex items-center justify-between font-bold text-slate-900">
                        <span>
                          Q{ans.questionNumber} ({ans.sectionName})
                        </span>
                        <span className="text-sky-700">[{ans.marks} Marks]</span>
                      </div>
                      <div className="text-slate-600 italic text-[11px]">{ans.questionSnippet}</div>
                      <div className="font-semibold text-emerald-800 bg-emerald-50 p-2 rounded-lg border border-emerald-200">
                        Answer: {ans.modelAnswer}
                      </div>
                      {ans.markingScheme && ans.markingScheme.length > 0 && (
                        <div className="text-[11px] text-slate-500">
                          <span className="font-bold">Rubric:</span> {ans.markingScheme.join('; ')}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
